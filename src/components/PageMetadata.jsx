import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { projects, localizeProject } from '../data/projects';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { localizePath } from '../i18n/locale';
import { pageMetadata } from '../i18n/metadata';

export default function PageMetadata() {
  const { pathname } = useLocation();
  const { language, t } = useI18n();
  useEffect(() => {
    const normalized = localizePath(pathname, 'tr');
    const slug = normalized.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    const record = projects.find(project => project.slug === slug || project.aliases?.includes(slug));
    const project = record && localizeProject(record, language);
    const isHome = normalized === '/';
    const { title, description } = pageMetadata(project, t, profile.name, isHome);
    document.documentElement.lang = language;
    document.title = title;
    document.querySelectorAll('link[data-portfolio-seo]').forEach(link => link.remove());
    for (const [selector, value] of [['meta[name="description"]', description], ['meta[property="og:title"]', title], ['meta[property="og:description"]', description]]) {
      document.querySelector(selector)?.setAttribute('content', value);
    }
    // Use the actual origin; no guessed production domain or localhost in the build.
    const links = [];
    if (isHome || project) {
      const route = project ? `/projects/${project.slug}/` : '/';
      for (const code of ['tr', 'en', 'x-default']) {
        const link = document.createElement('link');
        link.rel = 'alternate'; link.hreflang = code;
        link.href = window.location.origin + localizePath(route, code === 'en' ? 'en' : 'tr');
        link.dataset.portfolioSeo = 'true'; document.head.append(link); links.push(link);
      }
      const canonical = document.createElement('link');
      canonical.rel = 'canonical'; canonical.href = window.location.origin + localizePath(route, language);
      canonical.dataset.portfolioSeo = 'true'; document.head.append(canonical); links.push(canonical);
    }
    return () => links.forEach(link => link.remove());
  }, [pathname, language, t]);
  return null;
}
