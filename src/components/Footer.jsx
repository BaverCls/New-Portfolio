import { contactLinks, profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { SectionLink } from '../lib/navigation';

export default function Footer() {
  const { t } = useI18n();
  return <footer className="foot">
    <p>© {new Date().getFullYear()} {profile.name}</p>
    <SectionLink className="sign"><small>{t.footer.credit}</small><strong data-name={profile.signature}>{profile.signature}</strong></SectionLink>
    <div className="links">{contactLinks.map(link => <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label}</a>)}</div>
  </footer>;
}
