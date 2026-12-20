import { ArrowUpRight, Github, Instagram, Linkedin, Link2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, contactLinks } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import './Footer.css';

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram };

export default function Footer() {
  const { t, path } = useI18n();
  const scrollToTop = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 px-6 py-4 sm:py-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-sm text-neutral-400">© {new Date().getFullYear()} {profile.name}.</p>
        <nav aria-label={t.contact.socialLinks} className="flex gap-1">
          {contactLinks.map(link => {
            const Icon = socialIcons[link.label] ?? Link2;
            return (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label} className="grid size-11 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                <Icon className="size-[18px]" aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </div>
      <div className="footer-signature-row mx-auto max-w-7xl">
        <Link className="footer-signature" to={path('/')} onClick={scrollToTop}>
          <span className="footer-signature-mark" aria-hidden="true">{profile.signature.monogram}</span>
          <span className="footer-signature-text">
            <span className="footer-signature-label">{t.footer.credit}</span>
            <span className="footer-signature-name">{profile.signature.name}</span>
          </span>
          <ArrowUpRight className="footer-signature-arrow" size={16} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
