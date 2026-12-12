// GitHub Pages serves docs/ on master. Only copy the studio's public assets.
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'docs');
const write = process.argv[2] === '--write';
const paths = [
  'index.html', 'styles/app.css', 'scripts/main.js', 'scripts/camera.js',
  'scripts/data.js', 'scripts/exporters.js', 'scripts/image-processor.js', 'scripts/store.js',
];
const files = new Map([['.nojekyll', '']]);
for (const path of paths) {
  const src = join(root, 'revamp', path);
  if (!lstatSync(src).isFile()) throw Error('Expected a regular file at ' + path);
  const raw = readFileSync(src, 'utf8').replaceAll('\r\n', '\n');
  const text = path.endsWith('.html') ? raw.replace(/^[ \t]+$/gm, '') : raw;
  if (path.endsWith('.js')) {
    execFileSync(process.execPath, ['--input-type=module', '--check'], {input: text});
  }
  for (const [, ref] of text.matchAll(/(?:src=|href=|from\s+)["'](\.[^"']+)["']/g)) {
    const asset = relative(out, resolve(out, dirname(path), ref)).replaceAll('\\', '/');
    if (!paths.includes(asset)) throw Error('Unpublished local dependency in ' + path + ': ' + ref);
  }
  files.set(path, text);
}

if (existsSync(out)) {
  if (!lstatSync(out).isDirectory()) throw Error('Invalid docs directory');
  for (const entry of readdirSync(out, {recursive: true, withFileTypes: true})) {
    const path = relative(out, join(entry.parentPath, entry.name)).replaceAll('\\', '/');
    if (entry.isDirectory()) continue;
    if (!entry.isFile() || !files.has(path)) throw Error('Unexpected Pages file: ' + path);
  }
}
for (const [path, text] of files) {
  const dest = join(out, path);
  if (write) {
    mkdirSync(dirname(dest), {recursive: true});
    writeFileSync(dest, text);
  } else if (!existsSync(dest) || readFileSync(dest, 'utf8') !== text) {
    throw Error('Stale Pages file ' + path + '. Run node scripts/pages.mjs --write');
  }
}
console.log('Verified ' + paths.length + ' public studio assets.');
