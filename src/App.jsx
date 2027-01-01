import { useCallback, useEffect, useRef } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import ContactDialog from './components/ContactDialog';
import { ContactContext } from './components/contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PageMetadata from './components/PageMetadata';
import { initialLanguagePath, languageStorageKey } from './i18n/locale';
import { useI18n } from './i18n/useI18n';
import { ScrollKeeper } from './lib/navigation';
import { findPage } from './lib/pages';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectDetail from './pages/ProjectDetail';

/** A visitor who chose English before lands on /en/; direct links keep their own language. */
function RememberLanguage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useI18n();
  const entered = useRef(false);
  useEffect(() => {
    try {
      const target = entered.current ? location.pathname : initialLanguagePath(location.pathname, localStorage.getItem(languageStorageKey));
      entered.current = true;
      if (target !== location.pathname) { navigate(target + location.search + location.hash, { replace: true }); return; }
      localStorage.setItem(languageStorageKey, language);
    } catch { /* URL-based languages also work without local storage. */ }
  }, [location, language, navigate]);
  return null;
}

// TR and EN share one tree, so a language change only replaces the texts.
export function Portfolio() {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const { view, project } = findPage(pathname);
  const contact = useRef(null);
  const write = useCallback(sentence => contact.current?.open(sentence), []);
  return <ContactContext value={write}>
    <RememberLanguage />
    <PageMetadata />
    <a className="skip" href="#main">{t.nav.skip}</a>
    <Navbar home={view === 'home'} />
    {view === 'home' && <Home />}
    {view === 'project' && <ProjectDetail key={project.id} project={project} />}
    {view === 'missing' && <NotFound />}
    <Footer />
    <ContactDialog ref={contact} />
    <ScrollKeeper />
  </ContactContext>;
}

// Page changes must be synchronous for the picture transition, so React's own transitions stay off.
export default function App() {
  return <BrowserRouter unstable_useTransitions={false}><Portfolio /></BrowserRouter>;
}
