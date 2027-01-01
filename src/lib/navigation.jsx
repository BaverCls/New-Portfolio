import { useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { localizePath } from '../i18n/locale';
import { useI18n } from '../i18n/useI18n';
import { isModified, reducedMotion } from './env';
import { findPage } from './pages';

/** Changes the page; the clicked project's picture carries over to the next one. */
function useGo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (to, options) => {
    const swap = () => flushSync(() => navigate(to, options));
    if (!document.startViewTransition || reducedMotion()) { swap(); return; }
    const slug = (findPage(to.split('#')[0]).project || findPage(pathname).project)?.slug;
    const mark = value => { const picture = document.querySelector(`[data-shot="${slug}"]`); if (picture) picture.style.viewTransitionName = value; };
    mark('shot');
    const transition = document.startViewTransition(() => { swap(); mark('shot'); });
    transition.finished.finally(() => mark(''));
  };
}

export function PageLink({ to, state, onClick, ...rest }) {
  const go = useGo();
  return <Link to={to} state={state} {...rest} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || isModified(event)) return;
    event.preventDefault();
    go(to, { state });
  }} />;
}

/** Link to a section of the home page; scrolls when the home page is already open. */
export function SectionLink({ section, ...rest }) {
  const { path } = useI18n();
  return <PageLink to={path(section ? `/#${section}` : '/')} {...rest} onClick={event => {
    if (isModified(event) || findPage(window.location.pathname).view !== 'home') return;
    event.preventDefault();
    const behavior = reducedMotion() ? 'auto' : 'smooth';
    if (section) document.getElementById(section)?.scrollIntoView({ behavior }); else window.scrollTo({ top: 0, behavior });
  }} />;
}

const storageKey = 'portfolio-scroll';
const readPositions = () => { try { return JSON.parse(sessionStorage.getItem(storageKey)) || {}; } catch { return {}; } };

/** New pages open at the top, back returns to the same place, and a language change does not move the page. */
export function ScrollKeeper() {
  const location = useLocation();
  const type = useNavigationType();
  const last = useRef(null);
  const positions = useRef(null);
  const homeTop = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const remember = () => {
      if (!last.current || !positions.current) return;
      positions.current[last.current.key] = window.scrollY;
      if (findPage(last.current.pathname).view === 'home') homeTop.current = window.scrollY;
    };
    const store = () => { try { sessionStorage.setItem(storageKey, JSON.stringify(positions.current)); } catch { /* Storage can be disabled. */ } };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', store);
    return () => { window.removeEventListener('scroll', remember); window.removeEventListener('pagehide', store); };
  }, []);

  useLayoutEffect(() => {
    const before = last.current;
    last.current = location;
    if (!positions.current) {
      const reloaded = ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type);
      positions.current = reloaded ? readPositions() : {};
    }
    if (before?.key === location.key) return;
    if (before && localizePath(before.pathname, 'tr') === localizePath(location.pathname, 'tr') && before.hash === location.hash) return;
    const saved = type === 'POP' ? positions.current[location.key] : undefined;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (saved !== undefined) window.scrollTo(0, saved);
    else if (location.state?.back && homeTop.current !== null) window.scrollTo(0, homeTop.current);
    else if (target) target.scrollIntoView();
    else if (location.state?.back) document.getElementById('projects')?.scrollIntoView();
    else if (before) window.scrollTo(0, 0);
  }, [location, type]);
  return null;
}
