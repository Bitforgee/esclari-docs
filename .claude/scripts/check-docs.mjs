// Check do repositório de documentação, rodado por .claude/cctk.json.
// (a) diagramas alterados, (b) nome antigo do produto, (c) protótipo, só quando ele muda.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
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

console.log(failed.length ? `CHECK FALHOU (${failed.join(', ')})` : 'CHECK OK');
process.exitCode = failed.length ? 1 : 0;
