// Sampling check: tries the invariants of an area with random texts for a fixed time.
import { randomInt } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const ALPHABET = 'abc XYZ 0123 äöü -_.\n';
const BATCH = 50;
const HEARTBEAT_MS = 30_000;

const randomText = () =>
  Array.from({ length: randomInt(0, 40) }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

export async function runSampling(directory) {
  const { seconds } = JSON.parse(readFileSync(path.join(directory, 'sampling.json'), 'utf8'));
  const { invariants } = await import(pathToFileURL(path.join(directory, 'invariants.mjs')).href);
  const start = Date.now();
  let heartbeat = start;
  let samples = 0;
  console.log(`sampling: ${seconds} seconds`);
  while (Date.now() - start < seconds * 1000) {
    for (let index = 0; index < BATCH; index += 1) {
      for (const [name, holds] of Object.entries(invariants)) {
        const input = [randomText(), randomText(), randomInt(0, 60)];
        if (!holds(...input)) throw new Error(`${name} fails for ${JSON.stringify(input)}`);
        samples += 1;
      }
    }
    if (Date.now() - heartbeat >= HEARTBEAT_MS) {
      heartbeat = Date.now();
      console.log(`sampling: ${Math.round((heartbeat - start) / 1000)} s, ${samples} samples`);
    }
    await sleep(1000);
  }
}
