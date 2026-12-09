// Check do repositório de documentação, rodado por .claude/cctk.json.
// (a) diagramas alterados, (b) nome antigo do produto, (c) protótipo, só quando ele muda, (d) IDs de requisitos e de casos de uso,
// (e) padrão UML 2.5.1 dos diagramas (só as regras mecânicas do checklist: ST1, ST2, ST6 e CL1).
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../../', import.meta.url)));

const PLANTUML = 'http://localhost:8085/png';
const MARKER = '<!-- nome-antigo: histórico -->';
const PATTERNS = [
  /univag one/i,
  /ONE-[0-9n]/,
  /One\.(Api|slnx)/,
  /src\/backend/,
  /\b(?:[Oo]|[Dd]o|[Nn]o|[Aa]o|[Pp]elo|[Cc]om [Oo])\s+One\b/,
  /^#.*\bOne\b/,
];
// Registro histórico, ou lugar em que "One" é inglês comum.
const EXCLUDED = [
  'docs/requisitos-abnt-v1/',
  'docs/pesquisas/',
  'docs/relatorios-periodicos/',
  'docs/acompanhamento/',
  'presentation/',
  'src/prototipo/',
  'openspec/',
  '.agents/',
  '.claude/',
];

const pngOf = (source) => source.replace(/^src\/diagramas\/(.+)\.puml$/, 'docs/diagramas/$1.png');
const git = (...args) =>execFileSync('git', ['-c', 'core.safecrlf=false', ...args], { encoding: 'utf8' }).split('\0').filter(Boolean);
const changed = new Set([
  ...git('diff', '--name-only', '--no-renames', '-z', 'HEAD'),
  ...git('ls-files', '-z', '--others', '--exclude-standard'),
]);

async function checkDiagrams() {
  const touched = [...changed].filter((f) => /^src\/diagramas\/.+\.puml$/.test(f));
  const sources = touched.filter((f) => existsSync(f));
  let ok = true;
  for (const removed of touched.filter((f) => !existsSync(f) && existsSync(pngOf(f)))) {
    console.error(`${removed}: foi apagado, mas ${pngOf(removed)} continua.`);
    ok = false;
  }
  for (const source of sources) {
    let response;
    try {
      response = await fetch(PLANTUML, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        body: readFileSync(source),
        signal: AbortSignal.timeout(60_000),
      });
      await response.arrayBuffer();
    } catch (error) {
      console.error(`${source}: sem resposta do PlantUML (${error.message}). Suba o PlantUML local (porta 8085).`);
      return false;
    }
    if (response.status !== 200) {
      const error = response.headers.get('x-plantuml-diagram-error');
      const line = response.headers.get('x-plantuml-diagram-error-line');
      console.error(`${source}: HTTP ${response.status}; X-PlantUML-Diagram-Error: ${error}; linha: ${line}`);
      ok = false;
    }
    if (!changed.has(pngOf(source))) {
      console.error(`${source}: ${pngOf(source)} não foi gerado de novo.`);
      ok = false;
    }
  }
  console.log(`(a) diagramas alterados: ${sources.length}`);
  return ok;
}

function checkOldName() {
  const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard')
    .filter((f) => !EXCLUDED.some((dir) => f.startsWith(dir)) && existsSync(f));
  let found = 0;
  for (const file of files) {
    const content = readFileSync(file);
    if (content.includes(0)) continue; // binário
    content.toString('utf8').split(/\r?\n/).forEach((line, index) => {
      if (line.includes(MARKER) || !PATTERNS.some((pattern) => pattern.test(line))) return;
      console.error(`${file}:${index + 1}: ${line.trim().slice(0, 160)}`);
      found += 1;
    });
  }
  console.log(`(b) nome antigo: ${found} ocorrência(s) em ${files.length} arquivo(s)`);
  return found === 0;
}

// (d) IDs de requisitos e de casos de uso: o capítulo 02 define; o resto só cita. Os mapas de IDs antigos (Quadros 2.3 e 2.12) ficam fora.
const SPEC = 'docs/02-especificacao-do-projeto.md';
const MAP_START = '<!-- ids-antigos: início -->';
const MAP_END = '<!-- ids-antigos: fim -->';
const REMOVED = new Set(['BR-E2', 'BR-E3', 'BR-E4']);
const DEFINITION = /^(RF-\d{3}|RNF-\d{2}|BR-[A-J]\d+|F\d{1,2})$/;
const USE_CASE = /^UC-\d{3}$/;

function linesOutsideMap(file) {
  let inMap = false;
  return readFileSync(file, 'utf8').split(/\r?\n/).flatMap((line, index) => {
    if (line.includes(MAP_START)) inMap = true;
    const kept = inMap ? [] : [{ line, number: index + 1 }];
    if (line.includes(MAP_END)) inMap = false;
    return kept;
  });
}

function checkIds() {
  const defined = new Set();
  for (const { line } of linesOutsideMap(SPEC)) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').map((cell) => cell.trim());
    for (const cell of [cells[1], cells[2]]) if (DEFINITION.test(cell ?? '')) defined.add(cell);
    if (cells[1] === 'Identificador' && USE_CASE.test(cells[2] ?? '')) defined.add(cells[2]); // quadro de especificação do caso de uso
  }
  const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard')
    .filter((f) => !EXCLUDED.some((dir) => f.startsWith(dir)) && /\.(md|puml)$/.test(f) && existsSync(f));
  let found = 0;
  for (const file of files) {
    const withTransitions = file.startsWith('docs/') || file.startsWith('src/diagramas/');
    const pattern = withTransitions ? /\b(RF-\d+|RNF-\d+|BR-[A-Z]\d+|UC-\d+|F\d{1,2})\b/g : /\b(RF-\d+|RNF-\d+|BR-[A-Z]\d+|UC-\d+)\b/g;
    for (const { line, number } of linesOutsideMap(file)) {
      for (const [id] of line.matchAll(pattern)) {
        const problem = /^RF-\d{2}$/.test(id) ? 'RF de dois dígitos (numeração antiga)'
          : /^UC-\d{2}$/.test(id) ? 'UC de dois dígitos (numeração antiga)'
          : REMOVED.has(id) ? 'regra removida'
          : !defined.has(id) ? `sem definição em ${SPEC}` : null;
        if (!problem) continue;
        console.error(`${file}:${number}: ${id}: ${problem}`);
        found += 1;
      }
    }
  }
  console.log(`(d) IDs: ${found} problema(s) em ${files.length} arquivo(s); ${defined.size} IDs definidos em ${SPEC} (${[...defined].filter((id) => id.startsWith('UC-')).length} casos de uso)`);
  return found === 0;
}

// (e) padrão UML dos diagramas (checklist D2 da change docs-diagramas-uml; docs/README.md). Só as regras sem falso positivo.
// ST1: um só estado inicial por região (por bloco de chaves). ST2: a seta que sai do inicial só tem efeito (rótulo vazio ou com "/").
// ST6: estado com "--> [*]" não tem outra seta de saída. CL1: sem tipo primitivo em minúscula nem DateTime sem «dataType»,
// só nos classes*.puml alterados (o classes.puml de out/2026 ainda tem os tipos antigos).
function checkUml() {
  const dir = 'src/diagramas/';
  const states = readdirSync(dir).filter((name) => /^estados-.+\.puml$/.test(name)).map((name) => dir + name);
  const classes = [...changed].filter((file) => /^src\/diagramas\/classes[^/]*\.puml$/.test(file) && existsSync(file));
  let found = 0;
  const report = (file, line, rule, message) => {
    console.error(`${file}:${line}: ${rule}: ${message}`);
    found += 1;
  };

  for (const file of states) {
    const rows = readFileSync(file, 'utf8').split(/\r?\n/);
    const initialsByBlock = [0];
    const exits = new Map(); // estado -> { final: linha de "--> [*]", other: linha de outra seta de saída }
    let inNote = false;
    rows.forEach((row, index) => {
      const number = index + 1;
      const text = row.trim();
      if (inNote) { inNote = !/^end note\b/.test(text); return; }
      if (/^note\b/.test(text) && !text.includes(':')) { inNote = true; return; }
      if (/^\[\*\]\s*-/.test(text)) {
        initialsByBlock[initialsByBlock.length - 1] += 1;
        if (initialsByBlock[initialsByBlock.length - 1] > 1) report(file, number, 'ST1', 'mais de um estado inicial na mesma região');
        const label = (text.split(' : ')[1] ?? '').replace(/<back:[^>]*>/g, '').trim();
        if (label && !label.startsWith('/')) report(file, number, 'ST2', `a seta que sai do estado inicial só pode ter efeito ("/ efeito"), e o rótulo é "${label.slice(0, 60)}"`);
      }
      const arrow = /^(\S+)\s+-[-a-z]*>\s+(\S+)/.exec(text);
      if (arrow && arrow[1] !== '[*]') {
        const entry = exits.get(arrow[1]) ?? {};
        if (arrow[2] === '[*]') entry.final ??= number; else entry.other ??= number;
        exits.set(arrow[1], entry);
      }
      if (text.endsWith('{')) initialsByBlock.push(0);
      if (text === '}' && initialsByBlock.length > 1) initialsByBlock.pop();
    });
    for (const [state, { final, other }] of exits) {
      if (final && other) report(file, final, 'ST6', `${state} tem "--> [*]" e também outra seta de saída (linha ${other})`);
    }
  }

  for (const file of classes) {
    const rows = readFileSync(file, 'utf8').split(/\r?\n/);
    const declared = rows.some((row) => /\b(class|datatype)\s+DateTime\s*<<dataType>>|\bclass\s+DateTime\b.*<<dataType>>/i.test(row));
    rows.forEach((row, index) => {
      const primitive = /:\s*(string|bool|int|float|void)\b/.exec(row);
      if (primitive) report(file, index + 1, 'CL1', `tipo "${primitive[1]}" não é primitivo da UML (use String, Boolean, Integer, Real; operação sem retorno não leva tipo)`);
      else if (!declared && /\bDateTime\b/.test(row)) report(file, index + 1, 'CL1', 'DateTime não é primitivo da UML; declare "class DateTime <<dataType>>" neste arquivo');
    });
  }

  console.log(`(e) padrão UML: ${found} problema(s); ${states.length} diagrama(s) de estados, ${classes.length} diagrama(s) de classes alterado(s)`);
  return found === 0;
}

async function checkPrototype() {
  if (![...changed].some((f) => f.startsWith('src/prototipo/'))) {
    console.log('(c) protótipo: sem alteração, testes não rodados');
    return true;
  }
  const server = spawn(process.execPath, ['src/prototipo/tests/static-server.mjs', '4178'], {
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  try {
    const ready = await new Promise((resolve) => {
      server.stdout.once('data', () => resolve(true));
      server.once('exit', () => resolve(false));
      setTimeout(() => resolve(false), 10_000).unref();
    });
    if (!ready) {
      console.error('(c) o servidor estático não subiu na porta 4178.');
      return false;
    }
    return ['run-headless.mjs', 'smoke-app.mjs']
      .map((test) => spawnSync(process.execPath, [`src/prototipo/tests/${test}`], { stdio: 'inherit', timeout: 180_000 }).status === 0)
      .every(Boolean);
  } finally {
    server.kill();
  }
}

const failed = [];
if (!(await checkDiagrams())) failed.push('diagramas');
if (!checkOldName()) failed.push('nome antigo');
if (!(await checkPrototype())) failed.push('protótipo');
if (!checkIds()) failed.push('IDs');
if (!checkUml()) failed.push('padrão UML');

console.log(failed.length ? `CHECK FALHOU (${failed.join(', ')})` : 'CHECK OK');
process.exitCode = failed.length ? 1 : 0;
