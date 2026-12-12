// All routes are flat. Relative script URLs allow the exported pages to
// load React directly from an extracted folder or a subdirectory on a host.
import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const pages = (await readdir('out')).filter(name => name.endsWith('.html'));
if (!pages.includes('index.html')) throw new Error('Missing homepage');
for (const page of pages) {
  const file = 'out/' + page;
  const html = await readFile(file, 'utf8');
  await writeFile(file, html.replaceAll('="/_next/', '="./_next/'));
}
await rm('dist', { recursive: true, force: true });
await cp('out', 'dist', { recursive: true });
