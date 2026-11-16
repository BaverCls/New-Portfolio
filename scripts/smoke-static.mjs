import { preview } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import assert from 'node:assert/strict';
import { loadContent } from './content-utils.mjs';

const server = await preview({ preview: { host: '127.0.0.1', port: 4187, strictPort: true } });
const base = 'http://127.0.0.1:4187';
try {
  const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter(entry => entry.isFile());
  await Promise.all(files.map(async entry => {
    const file = join(entry.parentPath, entry.name);
    const url = `${base}/${relative('dist', file).split('\\').map(encodeURIComponent).join('/')}`;
    const response = await fetch(url);
    assert.equal(response.status, 200, url);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), readFileSync(file), url);
  }));
  const { projects, localizeProject } = await loadContent('../src/data/projects.ts');
  let routes = 0;
  for (const language of ['tr', 'en']) {
    const prefix = language === 'en' ? '/en' : '';
    const home = await fetch(`${base}${prefix}/`);
    assert.equal(home.status, 200);
    assert((await home.text()).includes(`<html lang="${language}"`));
    routes++;
    for (const project of projects) {
      for (const slug of [project.slug, ...(project.aliases || [])]) {
        const response = await fetch(`${base}${prefix}/projects/${slug}/`);
        assert.equal(response.status, 200);
        const html = await response.text();
        assert(html.includes(`<html lang="${language}"`));
        assert(html.includes(`<title>${localizeProject(project, language).title.replaceAll('&', '&amp;')}`));
        routes++;
      }
    }
    const missing = await fetch(`${base}${prefix}/projects/missing`);
    assert.equal(missing.status, 200); // React renders the localized not-found view.
    assert((await missing.text()).includes('<div id="root"></div>'));
  }
  console.log(`HTTP smoke passed: ${files.length} exact static files, ${routes} localized routes, and SPA fallbacks.`);
} finally {
  await new Promise(resolve => server.httpServer.close(resolve));
}
