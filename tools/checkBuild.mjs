import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { globSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const { name, version } = read('package.json');
const out = mkdtempSync(join(tmpdir(), 'mosetta-build-'));
try {
  execFileSync('mosetta', ['build', '--root', '.', '--standalone', '--out', out], { stdio: 'inherit' });
  const dir = join(out, 'public', name + '@' + version);
  const manifest = read(join(dir, 'manifest.json'));
  assert.equal(manifest.pkg, name);
  assert.equal(manifest.release, version);
  const components = manifest.entities.filter(e => e.reference.type === 'component');
  const actual = components.map(e => e.reference.name).sort();
  const expected = globSync('tiles/**/*.component.tsx').map(file => basename(file, '.component.tsx')).sort();
  assert.deepEqual(actual, expected);
  const sizes = Object.fromEntries(components.map(e => [e.reference.name, e.previewSize ?? 'card']));
  for (const tile of ['columns', 'dock', 'planned', 'section', 'table']) assert.equal(sizes[tile], 'wide', tile);
  for (const tile of ['button', 'heading', 'item', 'link', 'outlet', 'themeSwitch']) assert.equal(sizes[tile], 'compact', tile);
  assert.equal(sizes.card, 'card');
} finally {
  rmSync(out, { recursive: true, force: true });
}
