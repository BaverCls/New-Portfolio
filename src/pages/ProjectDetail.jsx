import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { projects, localizeProject } from '../data/projects';
import { useI18n } from '../i18n/useI18n';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectImage from '../components/ProjectImage';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { language, t, path } = useI18n();
  const record = projects.find(item => item.slug === slug || item.aliases?.includes(slug));
  const project = record && localizeProject(record, language);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  if (!project) return <NotFound />;

  return <div className="min-h-screen bg-[#050506]">
    <Navbar />
    <main className="mx-auto max-w-5xl min-w-0 px-5 pb-12 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
      <Link to={path('/#projects')} className="inline-flex min-h-11 items-center gap-2 text-neutral-400 hover:text-white"><ArrowLeft className="h-4 w-4" /> {t.projects.all}</Link>
      <div className="mt-12 mb-8 flex flex-wrap gap-2">{(project.technologies || []).map(tag => <span key={tag} className="max-w-full break-words rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300">{tag}</span>)}</div>
      <h1 className="project-slider-title text-4xl sm:text-6xl break-words">{project.title}</h1>
      {(project.category || project.year || project.completionDate) && <p className="mt-4 text-neutral-400">{[project.category, project.completionDate || project.year].filter(Boolean).join(' · ')}</p>}
      {project.isDeveloping && <p className="mt-4 text-amber-400">{t.projects.developing}</p>}
      <ProjectImage src={project.coverImage} alt={project.title} className="mt-10 max-h-[640px] w-full rounded-lg border border-white/10 bg-white/5 object-contain" />
      <p className="my-8 break-words whitespace-pre-line text-lg leading-relaxed text-neutral-300">{project.fullDescription || project.shortDescription || t.projects.missingDescription}</p>
      <div className="mb-12 flex flex-wrap gap-6">
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:underline"><Github className="h-5 w-5" /> {t.projects.source}</a>}
        {project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline"><ExternalLink className="h-5 w-5" /> {t.projects.demo}</a>}
      </div>
      {Boolean(project.galleryImages?.length) && <section aria-label={t.projects.gallery} className="grid gap-6 sm:grid-cols-2">{project.galleryImages.map((src, index) => <ProjectImage key={src} src={src} alt={`${project.title} — ${t.projects.galleryImage} ${index + 1}`} loading="lazy" className="w-full rounded-lg border border-white/10" />)}</section>}
    </main>
    <Footer />
  </div>;
}
