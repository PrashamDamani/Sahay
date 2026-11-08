#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const pass = (message) => console.log(`✓ ${message}`);
const fail = (message) => failures.push(message);
const exists = (relative) => fs.existsSync(path.join(root, relative));

for (const required of ['index.html', 'css/style.css', 'manifest.json', 'sw.js', 'favicon.svg', 'README.md', 'LICENSE']) {
  if (exists(required)) pass(`Found ${required}`); else fail(`Missing ${required}`);
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicates.length) fail(`Duplicate HTML IDs: ${duplicates.join(', ')}`); else pass(`HTML IDs are unique (${ids.length} checked)`);

const referenced = [
  ...[...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map((match) => match[1]),
  ...[...html.matchAll(/<link[^>]+href=["']([^"']+)["']/g)].map((match) => match[1]),
  ...[...html.matchAll(/<(?:img|source)[^>]+src=["']([^"']+)["']/g)].map((match) => match[1]),
];
for (const asset of referenced) {
  if (/^(?:https?:|data:|#)/i.test(asset)) continue;
  if (exists(asset)) pass(`Asset reference resolves: ${asset}`); else fail(`Broken local asset reference: ${asset}`);
}

const jsFiles = fs.readdirSync(path.join(root, 'js')).filter((name) => name.endsWith('.js')).map((name) => path.join(root, 'js', name));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status === 0) pass(`JavaScript syntax: ${path.relative(root, file)}`);
  else fail(`JavaScript syntax error in ${path.relative(root, file)}: ${result.stderr || result.stdout}`);
}

try {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  for (const icon of manifest.icons || []) if (!exists(icon.src)) fail(`Missing manifest icon: ${icon.src}`);
  pass('Web app manifest parses');
} catch (error) { fail(`Invalid manifest.json: ${error.message}`); }

const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const assetBlock = sw.match(/const ASSETS = \[([\s\S]*?)\];/);
if (!assetBlock) fail('Service worker ASSETS array not found');
else {
  const assets = [...assetBlock[1].matchAll(/["']([^"']+)["']/g)].map((match) => match[1]);
  for (const asset of assets) if (!exists(asset.replace(/^\.\//, ''))) fail(`Missing service worker asset: ${asset}`);
  pass(`Service worker cache paths checked (${assets.length})`);
}

for (const expected of ['sahay-local-backup', 'No tax return was submitted', 'No department was contacted', 'Do not enter real PANs']) {
  if (html.includes(expected) || fs.readFileSync(path.join(root, 'js/main.js'), 'utf8').includes(expected) || fs.readFileSync(path.join(root, 'README.md'), 'utf8').includes(expected)) pass(`Safety/product boundary present: ${expected}`);
  else fail(`Expected boundary or feature string missing: ${expected}`);
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exitCode = 1;
} else {
  console.log('\nAll Sahay project checks passed.');
}
