import { readFile } from 'node:fs/promises';

/** The ui-kit project's live showcase homepage. */
export async function systemPages({ version, editorVersion, domain = 'mosetta.link' } = {}) {
  const versions = new Map([
    ['@mosetta/ui-kit-react', version],
    ['@mosetta/editor', editorVersion],
  ]);
  const raw = await readFile(new URL('./site-content/home.json', import.meta.url), 'utf8');
  const document = JSON.parse(raw, (key, value) => {
    if ((key === 'reference' || key === 'fallback') && typeof value === 'string') {
      return value.replace(/^(@mosetta\/(?:ui-kit-react|editor))@\d+\.\d+\.\d+\//, (matched, pkg) => {
        const next = versions.get(pkg);
        return next ? `${pkg}@${next}/` : matched;
      });
    }
    if (key === 'cabinetOrigin' && typeof value === 'string') return `https://platform.${domain}`;
    if (key === 'projectOrigin' && typeof value === 'string') return `https://ui-kit.${domain}`;
    return value;
  });
  return [{ kind: 'pages', name: 'home', document }];
}
