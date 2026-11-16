import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

test('slider handles an empty list, minimal project and absent optional metadata', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: Slider } = await server.ssrLoadModule('/src/components/ProjectSlider.jsx');
    const render = projects => renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Slider, { projects })));
    assert.match(render([]), /Henüz proje yok/);
    const minimal = render([{ id: 'minimal', slug: 'minimal', title: 'Minimal' }]);
    assert.match(minimal, /project-placeholder\.svg/);
    assert.match(minimal, /href="\/projects\/minimal\/"/);
    assert(!minimal.includes('undefined'));
  } finally {
    await server.close();
  }
});

test('both homepages and every localized detail route render the correct text and links', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { PortfolioRoutes } = await server.ssrLoadModule('/src/App.jsx');
    const { projects, localizeProject } = await server.ssrLoadModule('/src/data/projects.ts');
    const { messages } = await server.ssrLoadModule('/src/i18n/messages.ts');
    const render = route => renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [route] }, createElement(PortfolioRoutes)));
    for (const language of ['tr', 'en']) {
      const prefix = language === 'en' ? '/en' : '';
      const home = render(prefix + '/');
      assert(home.includes(messages[language].hero.lines[0]));
      assert(home.includes(messages[language].panel.serviceLabels[3]));
      assert(home.includes('lucide-smartphone'));
      assert(!home.includes('AI Workflow'));
      assert(home.includes(`href="${prefix}/projects/${projects[0].slug}/"`));
      assert(home.includes('aria-controls="mobile-navigation"'));
      for (const project of projects) {
        const html = render(`${prefix}/projects/${project.slug}`);
        const localized = localizeProject(project, language);
        assert(html.includes(localized.title.replaceAll('&', '&amp;')));
        assert(html.includes(localized.fullDescription.split('\n')[0].replaceAll('&', '&amp;').replaceAll("'", '&#x27;')));
        assert(html.includes(`href="${language === 'en' ? '' : '/en'}/projects/${project.slug}"`));
        assert(!html.includes('undefined'));
      }
      assert(render(`${prefix}/projects/web-sitesi-prototipi`).includes('Kot Yapı'));
      assert(render(`${prefix}/projects/missing`).includes(messages[language].notFound.title));
      assert(render(`${prefix}/missing`).includes(messages[language].notFound.title));
    }
  } finally {
    await server.close();
  }
});
