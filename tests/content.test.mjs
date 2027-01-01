import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent } from '../scripts/content-utils.mjs';

const { projects, featuredProjects } = await loadContent('../src/data/projects.ts');
const { contactLinks, profile } = await loadContent('../src/data/profile.ts');

test('projects have unique stable URLs and a deterministic order', () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  projects.forEach((p, i) => {
    assert(p.title.trim());
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    if (i) assert((projects[i - 1].displayOrder ?? 0) <= (p.displayOrder ?? 0));
  });
  assert.deepEqual(featuredProjects, projects.filter(p => p.featured !== false));
});

test('project images are local and present, and optional links are valid', () => {
  for (const p of projects) {
    for (const picture of [...Object.values(p.art || {}), ...(p.screens || [])]) {
      assert(picture.src.startsWith('/images/'));
      assert(existsSync(join('public', picture.src)), picture.src);
      assert(picture.width > 0 && picture.height > 0);
    }
    for (const link of [p.githubUrl, p.liveDemoUrl].filter(Boolean)) assert.equal(new URL(link).protocol, 'https:');
  }
  assert(existsSync('public/images/hero-wall.webp'));
});

test('the CV link stays empty or points to a local PDF that exists', () => {
  if (!profile.cvUrl) return;
  assert.match(profile.cvUrl, /^\/cv\/.+\.pdf$/);
  assert(existsSync(join('public', profile.cvUrl)));
});

test('contact links use supported protocols and SPA fallback is configured', () => {
  contactLinks.forEach(link => assert(['https:', 'mailto:'].includes(new URL(link.url).protocol)));
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert.equal(config.outputDirectory, 'dist');
  assert.equal(config.trailingSlash, true);
  assert.deepEqual(config.rewrites, [{ source: '/api/contact/', destination: '/api/contact' }, { source: '/(.*)', destination: '/index.html' }]);
});
