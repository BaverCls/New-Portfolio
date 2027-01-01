import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

const escape = text => text.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;');

async function withSite(run) {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const load = path => server.ssrLoadModule(path);
    const { Portfolio } = await load('/src/App.jsx');
    const render = route => renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [route] }, createElement(Portfolio)));
    await run({ render, load });
  } finally { await server.close(); }
}

test('both homepages and every localized project page render the correct text and links', () => withSite(async ({ render, load }) => {
  const { projects, localizeProject } = await load('/src/data/projects.ts');
  const { messages } = await load('/src/i18n/messages.ts');
  for (const language of ['tr', 'en']) {
    const prefix = language === 'en' ? '/en' : '', t = messages[language];
    const home = render(prefix + '/');
    for (const text of [t.hero.title, t.about.bio[0], t.contact.heading, t.form.title]) assert(home.includes(escape(text)), text);
    for (const id of ['projects', 'about', 'contact']) assert(home.includes(`id="${id}"`) && home.includes(`href="${prefix}/#${id}"`));
    assert(!home.includes('undefined'));
    for (const project of projects) {
      const localized = localizeProject(project, language);
      assert(home.includes(`href="${prefix}/projects/${project.slug}/"`));
      assert(home.includes(escape(localized.cardText)));
      const html = render(`${prefix}/projects/${project.slug}/`);
      assert(html.includes(escape(localized.title)));
      assert(html.includes(escape(localized.fullDescription.split('\n')[0])));
      assert(html.includes(t.states[project.status]));
      assert(html.includes(`href="${language === 'en' ? '' : '/en'}/projects/${project.slug}/"`));
      for (const link of [project.githubUrl, project.liveDemoUrl].filter(Boolean)) assert(html.includes(`href="${link}"`));
      assert(!html.includes('undefined'));
    }
    assert(render(`${prefix}/projects/web-sitesi-prototipi`).includes('Kot Yapı'));
    for (const missing of ['/projects/missing', '/missing', '/projects/']) assert(render(prefix + missing).includes(t.notFound.title));
  }
}));

test('a project with only the required fields still renders', () => withSite(async ({ load }) => {
  const { default: ProjectDetail } = await load('/src/pages/ProjectDetail.jsx');
  const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(ProjectDetail, { project: { id: 'x', slug: 'x', title: 'Yalın' } })));
  assert(html.includes('Yalın') && !html.includes('undefined') && !html.includes('class="stage"'));
}));
