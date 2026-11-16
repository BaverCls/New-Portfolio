import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent } from './content-utils.mjs';

const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name));
assert(files.length > 0, 'Build output missing');
for (const file of files) {
  assert(!/(?:\.env|\.sql|\.dump|\.bak|\.py|\.map)$|portfoliodb|migration-input|legacy-review/i.test(file), `Private file: ${file}`);
  if (/\.(js|html|css)$/.test(file)) {
    const content = readFileSync(file, 'utf8');
    assert(!/ondigitalocean\.app|supabase\.co|VITE_API_URL|adminToken|127\.0\.0\.1:8000|localhost:8000|postgres(?:ql)?:\/\//.test(content), `Legacy service or credential reference: ${file}`);
  }
}
const { projects, localizeProject } = await loadContent('../src/data/projects.ts');
for (const project of projects) for (const image of [project.coverImage, ...(project.galleryImages || [])].filter(Boolean)) assert(existsSync(join('dist', image)), `Missing image: ${image}`);
for (const file of ['index.html', 'robots.txt', 'favicon.svg', 'images/project-placeholder.svg']) assert(existsSync(join('dist', file)), `Missing asset: ${file}`);
for (const language of ['tr', 'en']) {
  const prefix = language === 'en' ? 'en/' : '';
  const home = readFileSync(join('dist', prefix, 'index.html'), 'utf8');
  assert(home.includes(`<html lang="${language}"`));
  for (const project of projects) {
    const localized = localizeProject(project, language);
    const html = readFileSync(join('dist', prefix, 'projects', project.slug, 'index.html'), 'utf8');
    assert(html.includes(`<html lang="${language}"`));
    assert(html.includes(`<title>${localized.title.replaceAll('&', '&amp;')}`));
  }
}
console.log(`Static output verified: ${files.length} files, ${projects.length} projects, no legacy service references or private backups.`);
