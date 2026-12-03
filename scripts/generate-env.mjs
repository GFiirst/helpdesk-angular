import { mkdir, writeFile } from 'node:fs/promises';

const apiUrl = process.env.API_URL?.trim();

if (!apiUrl) {
  throw new Error('Set API_URL in .env or process environment.');
}

const directory = new URL('../src/environments/', import.meta.url);
const file = new URL('environment.generated.ts', directory);

const environment = {
  apiUrl: apiUrl.replace(/\/+$/, ''),
};

await mkdir(directory, { recursive: true });

await writeFile(
  file,
  `export const environment = ${JSON.stringify(environment, null, 2)};\n`,
);