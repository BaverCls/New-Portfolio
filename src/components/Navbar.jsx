import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import { languageStorageKey, localizePath } from '../i18n/locale';
import { useI18n } from '../i18n/useI18n';
import { isModified } from '../lib/env';
import { changeLanguage } from '../lib/morph';
import { PageLink, SectionLink } from '../lib/navigation';
import { useContact } from './contact';
import ThemeToggle from './ThemeToggle';

function Languages() {
  const { language, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  return <div className="langs" role="group" aria-label={t.language.label}>
    {['tr', 'en'].map(code => {
      const to = localizePath(pathname, code) + search + hash;
      return <Link key={code} to={to} lang={code} hrefLang={code} aria-label={t.language[code]} aria-current={language === code ? 'true' : undefined} onClick={event => {
        if (isModified(event)) return;
        event.preventDefault();
        try { localStorage.setItem(languageStorageKey, code); } catch { /* Storage can be disabled. */ }
        changeLanguage(code, () => flushSync(() => navigate(to, { replace: true })));
      }}>{code.toUpperCase()}</Link>;
    })}
  </div>;
}

/** The section in the middle of the screen, for marking its link. */
function useCurrentSection(enabled) {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
      setCurrent(now => isIntersecting ? target.id : now === target.id ? '' : now);
    }), { rootMargin: '-45% 0px -54% 0px' });
    ['projects', 'about', 'contact'].forEach(id => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? current : '';
}

export default function Navbar({ home }) {
  const { t, path } = useI18n();
  const write = useContact();
  const current = useCurrentSection(home);
  const section = id => <SectionLink key={id} section={id} aria-current={current === id ? 'true' : undefined}>{t.nav[id]}</SectionLink>;
  return <>
    <header className="nav glass">
      <SectionLink className="me">{profile.name}</SectionLink>
      <nav aria-label={t.nav.label}>{['projects', 'about', 'contact'].map(section)}</nav>
      <div className="end">
        <Languages />
        <ThemeToggle />
        <button type="button" className="btn primary" onClick={() => write()}>{t.contact.write}</button>
      </div>
    </header>
    <div className="dock glass">
      {home ? ['projects', 'about'].map(section) : <PageLink to={path('/')} state={{ back: true }}>{t.projects.all}</PageLink>}
      <button type="button" className="btn primary" onClick={() => write()}>{t.contact.write}</button>
    </div>
  </>;
}
