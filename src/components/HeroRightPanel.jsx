import { Code2, Monitor, Rocket, Activity, Smartphone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';

const MotionDiv = motion.div;
const serviceIcons = [Rocket, Monitor, Activity, Smartphone];

export default function HeroRightPanel() {
  const { t } = useI18n();

  return (
    <MotionDiv className="portfolio-hero-card lg:col-span-5 lg:self-center"
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.14 }}>
      <div className="portfolio-profile-header">
        <span className="portfolio-monogram">{profile.initials}</span>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
        </div>
      </div>
      <div className="portfolio-stats">
        <div><strong>{profile.experienceLabel}</strong><span>{t.panel.experience}</span></div>
        <div><strong>{profile.projectCountLabel}</strong><span>{t.panel.projects}</span></div>
      </div>
      <div className="portfolio-services" aria-label={t.panel.services}>
        {t.panel.serviceLabels.map((label, index) => {
          const Icon = serviceIcons[index] ?? Code2;
          return <span key={label}><Icon aria-hidden="true" />{label}</span>;
        })}
      </div>
      <div className="portfolio-card-caption">
        <span><i />{t.panel.available}</span>
        <span><MapPin aria-hidden="true" />{t.panel.location}</span>
      </div>
    </MotionDiv>
  );
}
