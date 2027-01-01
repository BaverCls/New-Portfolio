import { projects } from '../data/projects';
import { localizePath } from '../i18n/locale';

/** Which page an address shows: { view: 'home' | 'project' | 'missing', project? }. Old project addresses work too. */
export function findPage(pathname) {
  const plain = localizePath(pathname, 'tr').replace(/\/+$/, '') || '/';
  if (plain === '/') return { view: 'home' };
  const slug = plain.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = slug && projects.find(item => item.slug === slug || item.aliases?.includes(slug));
  return project ? { view: 'project', project } : { view: 'missing' };
}
