import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectImage from './ProjectImage';
import { localizeProject } from '../data/projects';
import { useI18n } from '../i18n/useI18n';

const MotionDiv = motion.div;
const arrowButtonClass = 'cursor-pointer rounded-full border border-white/[0.08] bg-white/[0.045] p-3 text-white backdrop-blur-md hover:bg-white/[0.12] md:p-4';

export default function ProjectSlider({ projects = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const { language, t, path } = useI18n();
  const count = projects.length;

  useEffect(() => {
    if (count < 2 || hovering || focused || !autoPlay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => setCurrentIndex(index => (index + 1) % count), 10000);
    return () => window.clearInterval(interval);
  }, [count, hovering, focused, autoPlay]);

  if (!count) {
    return (
      <div className="portfolio-carousel grid min-h-70 place-items-center text-center">
        <div className="max-w-md">
          <p className="font-semibold">{t.projects.emptyTitle}</p>
          <p className="mt-3 text-sm text-neutral-400">{t.projects.emptyDescription}</p>
        </div>
      </div>
    );
  }

  const index = currentIndex % count;
  const project = localizeProject(projects[index], language);

  return (
    <div className="portfolio-carousel" role="region" aria-label={t.projects.label}
      onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <AnimatePresence mode="wait" initial={false}>
        <MotionDiv key={project.id} className="portfolio-project-slide" initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <div className="portfolio-project-art">
            {project.coverImage && (
              <div
                className="portfolio-project-reflection"
                style={{ borderImageSource: `url("${project.coverImage}")` }}
                aria-hidden="true"
              />
            )}
            <ProjectImage src={project.coverImage} alt={project.title} className="portfolio-project-cover" />
          </div>
          <div className="portfolio-project-text">
            {project.isDeveloping && <p className="portfolio-status"><i />{t.projects.developing}</p>}
            <h3>{project.title}</h3>
            <p className="portfolio-slide-description">{project.shortDescription || project.fullDescription}</p>
            {project.technologies?.length > 0 && <ul className="portfolio-tags" aria-label={language === 'en' ? 'Technologies' : 'Teknolojiler'}>
              {project.technologies.map(tag => <li key={tag}>{tag}</li>)}
            </ul>}
            <Link className="portfolio-inline-link" to={path('/projects/' + project.slug + '/')}>
              {t.projects.details}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </MotionDiv>
      </AnimatePresence>
      {count > 1 && (
        <div className="portfolio-carousel-controls">
          <span className="sr-only">{index + 1} / {count}</span>
          <div aria-hidden="true" className="flex flex-wrap gap-2">
            {projects.map((item, itemIndex) => (
              <span
                key={item.id}
                className={`h-1 rounded-full transition-all duration-300 ${itemIndex === index ? 'w-8 bg-[#A30000]' : 'w-2 bg-white/30'}`}
              />
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <button
              type="button"
              className="portfolio-carousel-autoplay"
              onClick={() => setAutoPlay(value => !value)}
              aria-label={autoPlay ? t.projects.pause : t.projects.play}
              aria-pressed={!autoPlay}
            >
              {autoPlay ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
            <button
              type="button"
              className={arrowButtonClass}
              onClick={() => setCurrentIndex(value => (value - 1 + count) % count)}
              aria-label={t.projects.previous}
            >
              <ChevronLeft className="size-5 md:size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={arrowButtonClass}
              onClick={() => setCurrentIndex(value => (value + 1) % count)}
              aria-label={t.projects.next}
            >
              <ChevronRight className="size-5 md:size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
