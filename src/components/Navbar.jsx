import { profile, contactLinks } from '../data/profile';
import { motion } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';
import LanguageSwitcher from './LanguageSwitcher';

const MotionDiv = motion.div;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, path } = useI18n();
  const { pathname } = useLocation();
  const navLinks = [{ name: t.nav.projects, hash: '#projects' }, { name: t.nav.about, hash: '#experience' }, { name: t.nav.contact, hash: '#contact' }];
  const handleScroll = (event, hash) => {
    setIsOpen(false);
    if (!['/', '/en', '/en/'].includes(pathname) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return <nav aria-label={t.nav.label} onKeyDown={event => { if (event.key === 'Escape') { setIsOpen(false); event.currentTarget.querySelector('[aria-controls="mobile-navigation"]')?.focus(); } }} className="fixed top-0 left-0 right-0 z-50 px-3 py-4 sm:px-6 sm:py-6">
    <div className="max-w-7xl mx-auto flex min-w-0 justify-between items-center gap-2 glass rounded-2xl px-3 py-2 sm:px-6 sm:py-3">
      <Link to={path('/')} aria-label={t.nav.home} onClick={event => { setIsOpen(false); if (['/', '/en', '/en/'].includes(pathname)) { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }} className="min-w-0 text-xs sm:text-lg xl:text-xl font-bold tracking-tighter leading-snug">
        {profile.name.toLocaleUpperCase('tr-TR')}<span className="portfolio-brand-dot">.</span>
      </Link>
      <div className="hidden lg:flex items-center gap-5 xl:gap-8">
        {navLinks.map(link => <Link key={link.hash} to={path('/' + link.hash)} onClick={event => handleScroll(event, link.hash)} className="inline-flex min-h-11 items-center text-sm font-medium text-neutral-400 hover:text-white transition-colors">{link.name}</Link>)}
        <div className="flex items-center gap-1 pl-3 border-l border-white/10">{contactLinks.filter(link => ['GitHub', 'LinkedIn'].includes(link.label)).map(link => <a key={link.label} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label + ' — ' + t.nav.social} className="inline-flex h-11 w-11 items-center justify-center">{link.label === 'GitHub' ? <Github className="w-4 h-4 text-neutral-400 hover:text-white" /> : <Linkedin className="w-4 h-4 text-neutral-400 hover:text-white" />}</a>)}</div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <div className="hidden lg:block"><LanguageSwitcher /></div>
        <button type="button" className="lg:hidden flex h-11 w-11 items-center justify-center text-neutral-400 hover:text-white" onClick={() => setIsOpen(value => !value)} aria-label={isOpen ? t.nav.close : t.nav.open} aria-expanded={isOpen} aria-controls="mobile-navigation">{isOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    {isOpen && <MotionDiv id="mobile-navigation" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="lg:hidden mt-3 glass bg-[#111113]/95 rounded-2xl p-5 flex flex-col gap-2">
      {navLinks.map(link => <Link key={link.hash} to={path('/' + link.hash)} onClick={event => handleScroll(event, link.hash)} className="inline-flex min-h-11 items-center text-lg font-medium text-neutral-300 hover:text-white">{link.name}</Link>)}
      <div className="border-t border-white/10 pt-3"><LanguageSwitcher onSelect={() => setIsOpen(false)} /></div>
    </MotionDiv>}
  </nav>;
}
