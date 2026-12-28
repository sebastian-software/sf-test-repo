// The combined gate of one area: layout, tests and, where configured, the sampling check.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runSampling } from './sampling.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function functionFiles(directory) {
  return readdirSync(directory)
    .filter((name) => name.endsWith('.mjs') && !name.endsWith('.test.mjs'))
    .filter((name) => name !== 'index.mjs' && name !== 'invariants.mjs')
    .sort();
}

async function layoutProblems(directory) {
  const problems = [];
  const exported = Object.keys(await import(pathToFileURL(path.join(directory, 'index.mjs')).href));
  const readme = readFileSync(path.join(directory, 'README.md'), 'utf8');
  for (const file of functionFiles(directory)) {
    const module = await import(pathToFileURL(path.join(directory, file)).href);
    if (!existsSync(path.join(directory, file.replace(/\.mjs$/, '.test.mjs')))) {
      problems.push(`${file} has no test file`);
    }
    for (const name of Object.keys(module)) {
      if (!exported.includes(name)) problems.push(`index.mjs does not export ${name}`);
      if (!readme.includes(`\`${name}(`)) problems.push(`README.md does not describe ${name}`);
    }
  }
  return problems;
}

const area = process.argv[2] ?? '';
const directory = path.join(root, 'areas', area);
if (!/^[a-z]+$/.test(area) || !existsSync(path.join(directory, 'index.mjs'))) {
  console.error('usage: node tools/check.mjs <area>');
  process.exit(2);
}

const problems = await layoutProblems(directory);
for (const problem of problems) console.error(`layout: ${problem}`);
if (problems.length > 0) process.exit(1);
console.log('layout: ok');

const tests = readdirSync(directory)
  .filter((name) => name.endsWith('.test.mjs'))
  .map((name) => path.join(directory, name));
const result = spawnSync(process.execPath, ['--test', ...tests], { cwd: root, stdio: 'inherit' });
if (result.status !== 0) process.exit(1);
console.log('tests: ok');

if (existsSync(path.join(directory, 'sampling.json'))) {
  await runSampling(directory);
  console.log('sampling: ok');
}
console.log(`check ${area}: passed`);
