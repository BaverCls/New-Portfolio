import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent } from '../scripts/content-utils.mjs';

const { messages } = await loadContent('../src/i18n/messages.ts');
const { localizePath, languageFromPath, initialLanguagePath } = await loadContent('../src/i18n/locale.ts');
const { projects, localizeProject } = await loadContent('../src/data/projects.ts');
const { pageMetadata } = await loadContent('../src/i18n/metadata.ts');

function keys(value, prefix = '') {
  return Object.entries(value).flatMap(([key, item]) => typeof item === 'object' ? keys(item, `${prefix}${key}.`) : [`${prefix}${key}`]).sort();
}

test('TR and EN dictionaries have the same complete nonempty structure', () => {
  assert.deepEqual(keys(messages.tr), keys(messages.en));
  const assertFilled = value => Object.values(value).forEach(item => typeof item === 'object' ? assertFilled(item) : assert(item.trim().length > 0));
  assertFilled(messages.tr); assertFilled(messages.en);
  assert.equal(messages.tr.panel.serviceLabels[3], 'Mobil');
  assert.equal(messages.en.panel.serviceLabels[3], 'Mobile');
  assert(!JSON.stringify(messages).includes('AI Workflow'));
});

test('language changes preserve project, query and anchor without duplicate prefixes', () => {
  for (const project of projects) {
    const tr = `/projects/${project.slug}?from=portfolio#gallery`;
    const en = `/en${tr}`;
    assert.equal(localizePath(tr, 'en'), en);
    assert.equal(localizePath(en, 'en'), en);
    assert.equal(localizePath(en, 'tr'), tr);
  }
  assert.equal(localizePath('/', 'en'), '/en/');
  assert.equal(localizePath('/en/', 'tr'), '/');
  assert.equal(localizePath('/en', 'tr'), '/');
  assert.equal(languageFromPath('/enough'), 'tr');
  assert.equal(languageFromPath('/en/projects/x'), 'en');
});

test('saved preference applies at entry while deep links determine their language', () => {
  assert.equal(initialLanguagePath('/', null), '/');
  assert.equal(initialLanguagePath('/', 'tr'), '/');
  assert.equal(initialLanguagePath('/', 'en'), '/en/');
  assert.equal(initialLanguagePath('/en/', 'tr'), '/en/');
  assert.equal(initialLanguagePath('/projects/quiz-uygulamasi', 'en'), '/projects/quiz-uygulamasi');
});

test('all eight distinct projects have English text and missing translations fall back to TR', () => {
  assert.equal(projects.length, 8);
  for (const project of projects) {
    assert(project.translations.en.title);
    assert(project.translations.en.fullDescription);
    const en = localizeProject(project, 'en');
    assert.equal(en.id, project.id); assert.equal(en.slug, project.slug);
    assert.equal(localizeProject(project, 'tr').fullDescription, project.fullDescription);
  }
  const minimal = { id: 'test', slug: 'test', title: 'Türkçe başlık', fullDescription: 'Türkçe açıklama', translations: { en: { title: '' } } };
  assert.equal(localizeProject(minimal, 'en').title, minimal.title);
  assert.equal(localizeProject(minimal, 'en').fullDescription, minimal.fullDescription);
});

test('new projects are developing, retain their stacks, and do not inherit prototype links', () => {
  const kot = projects.find(project => project.id === '3');
  const site = projects.find(project => project.id === '7');
  assert(kot.isDeveloping && site.isDeveloping);
  assert(kot.aliases.includes('web-sitesi-prototipi'));
  assert(!kot.githubUrl && !kot.liveDemoUrl && !site.githubUrl && !site.liveDemoUrl);
  assert.deepEqual(kot.technologies, ['React', 'TypeScript', 'Vite', 'Tailwind CSS']);
  assert(site.technologies.includes('Spring Boot') && site.technologies.includes('PostgreSQL'));
  assert(kot.previousVersion.fullDescription.includes('ASP.NET'));
  assert.deepEqual(projects.map(project => project.id), ['6', '7', '8', '2', '3', '4', '5', '1']);
});

test('metadata follows the localized project, home and 404 content', () => {
  for (const language of ['tr', 'en']) {
    const home = pageMetadata(undefined, messages[language], 'Name', true);
    assert.equal(home.title, messages[language].seo.title);
    const missing = pageMetadata(undefined, messages[language], 'Name', false);
    assert.equal(missing.title, `${messages[language].notFound.title} | Name`);
    for (const project of projects) {
      const localized = localizeProject(project, language);
      const metadata = pageMetadata(localized, messages[language], 'Name', false);
      assert(metadata.title.startsWith(localized.title));
      assert.equal(metadata.description, localized.shortDescription || localized.fullDescription);
    }
  }
});
