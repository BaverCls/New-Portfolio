import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadContent } from './content-utils.mjs';

const [{ projects, localizeProject }, { messages }, { profile }, { pageMetadata }, { localizePath }] = await Promise.all([
  loadContent('../src/data/projects.ts'), loadContent('../src/i18n/messages.ts'), loadContent('../src/data/profile.ts'), loadContent('../src/i18n/metadata.ts'), loadContent('../src/i18n/locale.ts'),
]);
const template = readFileSync('dist/index.html', 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
let count = 0;
for (const language of ['tr', 'en']) {
  const routes = [{ path: '/', project: undefined }, ...projects.flatMap(project => [project.slug, ...(project.aliases || [])].map(slug => ({ path: `/projects/${slug}`, project })))];
  for (const route of routes) {
    const localizedProject = route.project && localizeProject(route.project, language);
    const { title, description } = pageMetadata(localizedProject, messages[language], profile.name, route.path === '/');
    let html = template.replace(/<html lang="[^"]*"/, `<html lang="${language}"`)
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + escape(description))
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + escape(title))
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, prefix) => prefix + escape(description));
    const canonicalRoute = route.project ? `/projects/${route.project.slug}/` : '/';
    const alternates = ['tr', 'en', 'x-default'].map(code => `<link data-portfolio-seo="true" rel="alternate" hreflang="${code}" href="${localizePath(canonicalRoute, code === 'en' ? 'en' : 'tr')}" />`).join('\n    ');
    html = html.replace('</head>', `    ${alternates}\n  </head>`);
    const output = join('dist', localizePath(route.path, language), 'index.html');
    mkdirSync(dirname(output), { recursive: true }); writeFileSync(output, html); count++;
  }
}
console.log(`Generated ${count} static HTML entries with localized metadata and language alternates.`);
