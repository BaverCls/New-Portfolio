import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar'
import ProjectSlider from './components/ProjectSlider'
import Hero from './components/Hero';
import Experience from './components/About';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { featuredProjects } from './data/projects';
import ProjectDetail from './pages/ProjectDetail';
import NotFound from './pages/NotFound';
import PageMetadata from './components/PageMetadata';
import { useI18n } from './i18n/useI18n';
import { initialLanguagePath, languageStorageKey } from './i18n/locale';

function ScrollToSection() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!['/', '/en', '/en/'].includes(pathname) || !hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

function MainPortfolio() {
  const { t } = useI18n();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050506]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.014]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,6,0.08),rgba(5,5,6,0.34)_55%,rgba(5,5,6,0.18))]" />
      </div>
      <Navbar />
      
      <main className="relative z-10 pt-28 px-6 pb-20 max-w-7xl mx-auto">
        {/* Giriş Kısmı */}
        <Hero />

        {/* Projects Slider Section (Yerel Projeler) */}
        <section className="relative mb-32 pt-0">
          <div className="relative flex justify-between items-end mb-10 border-t border-white/[0.06] pt-12">
            <div>
              <h2 className="text-m uppercase tracking-[0.2em] text-[#820000] font-bold mb-2">{t.projects.label}</h2>
              <p className="text-3xl font-serif italic">{t.projects.heading}</p>
            </div>
            
          </div>
          
          <div id="projects" className="relative scroll-mt-28">
          <ProjectSlider projects={featuredProjects} />
          </div>
        </section>

        {/* Eğitim ve Deneyim (Timeline) */}
        <Experience />

        {/* Contact Section */}
        <ContactSection />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      

    </div>
  )
}

function LanguageEffects() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useI18n();
  useEffect(() => {
    try {
      const target = initialLanguagePath(location.pathname, localStorage.getItem(languageStorageKey));
      if (target !== location.pathname) { navigate(target + location.search + location.hash, { replace: true }); return; }
      localStorage.setItem(languageStorageKey, language);
    } catch { /* URL-based languages also work without local storage. */ }
  }, [location, language, navigate]);
  return null;
}

export function PortfolioRoutes() {
  return <>
    <LanguageEffects />
    <PageMetadata />
    <ScrollToSection />
    <Routes>
      <Route path="/" element={<MainPortfolio />} />
      <Route path="/en/" element={<MainPortfolio />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path="/en/projects/:slug" element={<ProjectDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>;
}

export default function App() {
  return <Router><PortfolioRoutes /></Router>;
}
