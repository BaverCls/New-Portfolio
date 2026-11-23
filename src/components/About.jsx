import { motion } from 'framer-motion';
import { Code2, Database, GraduationCap, Languages, MapPin, Smartphone } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';

const MotionAside = motion.aside;
const timelineIcons = [GraduationCap, Code2, Smartphone];

export default function Experience() {
  const { t, language } = useI18n();
  const english = language === 'en';
  const skills = [
    { name: 'Web', detail: 'React · JavaScript · Tailwind CSS', icon: Code2 },
    { name: english ? 'Backend & data' : 'Backend ve veri', detail: 'Java · Spring Boot · Python · SQL', icon: Database },
    { name: english ? 'Mobile' : 'Mobil', detail: 'React Native · Expo', icon: Smartphone },
    { name: english ? 'Language' : 'Dil', detail: t.about.english, icon: Languages },
  ];

  const bioParagraphs = t.about.quote.split(english ? /(?=Today,)/ : /(?=Bugün)/);

  return (
    <section id="experience" className="portfolio-section">
      <header className="portfolio-section-heading">
        <p>{t.about.label}</p>
        <h2>{t.about.heading}</h2>
      </header>
      <div className="portfolio-about">
        <ol className="portfolio-timeline">
          {t.about.timeline.map((item, index) => {
            const Icon = timelineIcons[index];
            return (
              <li key={item.title}>
                <span className="portfolio-year">{item.year}</span>
                <div>
                  <h3><Icon aria-hidden="true" />{item.title}</h3>
                  <p className="portfolio-subtitle">{item.subtitle}</p>
                  <p>{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <MotionAside className="portfolio-bio" initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.35 }}>
          <div className="portfolio-profile-header">
            <span className="portfolio-monogram">{profile.initials}</span>
            <div>
              <h3>{profile.name}</h3>
              <p>{profile.role}</p>
            </div>
          </div>
          <div className="portfolio-bio-copy">{bioParagraphs.map(paragraph => <p key={paragraph}>{paragraph.trim()}</p>)}</div>
          <ul className="portfolio-skills" aria-label={english ? 'Skills' : 'Yetenekler'}>
            {skills.map(({ name, detail, icon }) => {
              const Icon = icon;
              return <li key={name}><Icon aria-hidden="true" /><div><strong>{name}</strong><span>{detail}</span></div></li>;
            })}
          </ul>
          <div className="portfolio-bio-bottom">
            <p>{t.about.interests}</p>
            <span>{t.about.areas.join(' · ')}</span>
            <span className="portfolio-bio-location"><MapPin aria-hidden="true" />{t.panel.location}</span>
          </div>
        </MotionAside>
      </div>
    </section>
  );
}
