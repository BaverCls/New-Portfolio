import { Github, Instagram, Linkedin, Link2 } from 'lucide-react';
import { profile, contactLinks } from '../data/profile';
import { useI18n } from '../i18n/useI18n';

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram };

export default function Footer() {
  const { t } = useI18n();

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
    </footer>
  );
}
