import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n/useI18n';
import { getSky } from '../lib/sky';
import { SectionLink } from '../lib/navigation';
import Icon from './Icon';

export default function Hero() {
  const { t } = useI18n();
  const hero = useRef(null);
  const art = useRef(null);
  const [motion, setMotion] = useState('playing'); // 'playing', 'paused' or 'none' (no WebGL)

  useEffect(() => {
    const report = playing => setMotion(playing ? 'playing' : 'paused');
    const sky = getSky();
    if (sky) return sky.attach(hero.current, art.current, report);
    const frame = requestAnimationFrame(() => setMotion('none'));
    return () => cancelAnimationFrame(frame);
  }, []);

  return <section ref={hero} className={motion === 'none' ? 'hero nogl' : 'hero'}>
    <div ref={art} aria-hidden="true" />
    <h1>{t.hero.title}</h1>
    <p>{t.hero.description}</p>
    <div className="acts">
      <SectionLink section="projects" className="btn primary">{t.nav.projects}</SectionLink>
      {profile.cvUrl && <a className="btn glass" href={profile.cvUrl} download>{t.hero.cv}</a>}
    </div>
    {motion !== 'none' && <button type="button" className="icon glass pause" aria-label={motion === 'playing' ? t.hero.pause : t.hero.play} onClick={() => getSky()?.toggle()}>
      <Icon name={motion === 'playing' ? 'pause' : 'play'} />
    </button>}
  </section>;
}
