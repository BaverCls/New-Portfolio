import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Hammer } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectImage from './ProjectImage';
import { localizeProject } from '../data/projects';
import { useI18n } from '../i18n/useI18n';

const MotionDiv = motion.div;
const tagColors = ['bg-emerald-500/20 text-emerald-400 border-emerald-500/30', 'bg-blue-500/20 text-blue-400 border-blue-500/30', 'bg-purple-500/20 text-purple-400 border-purple-500/30', 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', 'bg-amber-500/20 text-amber-400 border-amber-500/30', 'bg-rose-500/20 text-rose-400 border-rose-500/30'];

export default function ProjectSlider({ projects = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const { language, t, path } = useI18n();

  useEffect(() => {
    if (projects.length < 2 || isPaused || !isAutoPlay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const intervalId = setInterval(() => setCurrentIndex(prev => (prev + 1) % projects.length), 10000);
    return () => clearInterval(intervalId);
  }, [projects.length, isPaused, isAutoPlay]);

  if (!projects.length) return <div className="flex min-h-70 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] px-6 py-16"><div className="max-w-md text-center"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A30000]">{t.projects.emptyTitle}</p><p className="mt-3 text-sm leading-relaxed text-white/48 sm:text-base">{t.projects.emptyDescription}</p></div></div>;

  const safeIndex = projects[currentIndex] ? currentIndex : 0;
  const project = localizeProject(projects[safeIndex], language);
  return <div className="group relative flex min-h-[560px] w-full min-w-0 flex-col overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.025] shadow-2xl shadow-black/25 lg:min-h-[600px]"
    onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}
    onFocusCapture={() => setIsPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false); }}
    role="region" aria-label={t.projects.label} aria-roledescription={t.projects.carousel}>
    <AnimatePresence mode="wait">
      <MotionDiv key={project.id} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6 }} className="pointer-events-none absolute inset-0">
        <ProjectImage src={project.coverImage} alt={project.title} className={`w-full h-full opacity-35 group-hover:opacity-70 transition-all duration-700 ${project.coverFit === 'contain' ? 'object-contain' : 'object-cover scale-105'}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/65 to-transparent" />
      </MotionDiv>
    </AnimatePresence>
    <div className="relative z-20 flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6">
      {projects.length > 1 && <button type="button" onClick={() => setIsAutoPlay(value => !value)} aria-pressed={!isAutoPlay} className="min-h-11 rounded-lg bg-black/60 px-3 py-2 text-xs text-white/80">{isAutoPlay ? t.projects.pause : t.projects.play}</button>}
      {project.isDeveloping && <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-400/20 bg-amber-500/20 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md"><Hammer className="h-3.5 w-3.5 shrink-0" />{t.projects.developing}</span>}
    </div>
    <div className="relative z-10 flex flex-1 items-center px-5 py-8 sm:px-6 md:items-end md:px-12 lg:px-16">
      <MotionDiv key={`content-${project.id}-${language}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="min-w-0 max-w-2xl">
        <div className="mb-4 flex flex-wrap gap-2">{(project.technologies || []).map((tag, index) => <span key={tag} className={`max-w-full break-words rounded-full border px-3 py-1 text-xs font-medium ${tagColors[index % tagColors.length]}`}>{tag}</span>)}</div>
        {project.category && <p className="mb-3 text-xs text-white/55">{project.category}</p>}
        <h2 className="project-slider-title mb-3 break-words text-3xl leading-tight tracking-tight text-white sm:text-4xl lg:text-6xl">{project.title}</h2>
        <p className="line-clamp-4 text-sm leading-relaxed text-neutral-300 md:text-lg">{project.shortDescription || project.fullDescription}</p>
        <Link to={path(`/projects/${project.slug}/`)} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">{t.projects.details}<ExternalLink className="h-4 w-4 shrink-0" /></Link>
      </MotionDiv>
    </div>
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pb-6 sm:px-6 md:px-12 lg:px-16">
      <div aria-hidden="true" className="flex flex-wrap gap-2">{projects.map((item, index) => <span key={item.id} className={`h-1 rounded-full transition-all duration-300 ${index === safeIndex ? 'w-8 bg-[#A30000]' : 'w-2 bg-white/30'}`} />)}</div>
      <div className="flex gap-2 md:gap-4">
        <button type="button" aria-label={t.projects.previous} onClick={() => setCurrentIndex(prev => (prev - 1 + projects.length) % projects.length)} className="rounded-full border border-white/[0.08] bg-white/[0.045] p-3 text-white backdrop-blur-md hover:bg-white/[0.12] md:p-4"><ChevronLeft className="h-5 w-5 md:h-6 md:w-6" /></button>
        <button type="button" aria-label={t.projects.next} onClick={() => setCurrentIndex(prev => (prev + 1) % projects.length)} className="rounded-full border border-white/[0.08] bg-white/[0.045] p-3 text-white backdrop-blur-md hover:bg-white/[0.12] md:p-4"><ChevronRight className="h-5 w-5 md:h-6 md:w-6" /></button>
      </div>
    </div>
  </div>;
}
