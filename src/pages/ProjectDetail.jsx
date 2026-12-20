import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Maximize2, X } from 'lucide-react';
import { projects, localizeProject } from '../data/projects';
import { useI18n } from '../i18n/useI18n';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectImage from '../components/ProjectImage';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { language, t, path } = useI18n();
  const record = projects.find(project => project.slug === slug || project.aliases?.includes(slug));
  const project = record && localizeProject(record, language);
  const english = language === 'en';
  const dialog = useRef(null);
  const [enlargedImage, setEnlargedImage] = useState(null);
  const enlargeLabel = english ? 'Enlarge image' : 'Görseli büyüt';
  const closeLabel = english ? 'Close' : 'Kapat';

  function openImage(src, alt) {
    setEnlargedImage({ src, alt });
    dialog.current?.showModal();
  }

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!project) return <NotFound />;

  const paragraphs = project.fullDescription?.split(/\n\s*\n/).filter(Boolean) ?? [];
  const lead = project.shortDescription || paragraphs[0] || t.projects.missingDescription;
  const rest = (project.shortDescription ? paragraphs : paragraphs.slice(1)).filter(text => text !== lead);
  const category = [project.category, project.completionDate || project.year].filter(Boolean).join(' · ');

  return (
    <div className="min-h-screen bg-[#050506]">
      <Navbar />
      <main className="portfolio-detail">
        <Link to={path('/#projects')} className="portfolio-back"><ArrowLeft size={16} aria-hidden="true" />{t.projects.all}</Link>
        <header className="portfolio-detail-header">
          {(category || project.isDeveloping) && (
            <p className="portfolio-detail-meta">
              {category && <span>{category}</span>}
              {project.isDeveloping && <span className="portfolio-status"><i />{t.projects.developing}</span>}
            </p>
          )}
          <h1>{project.title}</h1>
          <p className="portfolio-lead">{lead}</p>
          <div className="portfolio-detail-links">
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" />{t.projects.source}</a>}
            {project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} aria-hidden="true" />{t.projects.demo}</a>}
          </div>
        </header>
        <div className="portfolio-detail-art">
          <ProjectImage src={project.coverImage} alt={project.title} className="w-full" />
          {project.coverImage && (
            <button type="button" className="portfolio-zoom-button" onClick={() => openImage(project.coverImage, project.title)}>
              <Maximize2 size={15} aria-hidden="true" />{enlargeLabel}
            </button>
          )}
        </div>
        {(project.technologies?.length > 0 || rest.length > 0) && (
          <section className="portfolio-detail-body">
            <div>
              {project.technologies?.length > 0 && <>
                <h2>{english ? 'Technologies' : 'Teknolojiler'}</h2>
                <ul className="portfolio-tags">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </>}
            </div>
            {!!rest.length && <div className="portfolio-detail-copy">
              <h2>{english ? 'About this project' : 'Proje hakkında'}</h2>
              {rest.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>}
          </section>
        )}
        {Boolean(project.galleryImages?.length) && (
          <section className="portfolio-gallery" aria-label={t.projects.gallery}>
            <h2>{t.projects.gallery}</h2>
            <div>{project.galleryImages.map((src, index) => (
              <button type="button" key={src} className="portfolio-gallery-image" aria-label={enlargeLabel + ' · ' + (index + 1)} onClick={() => openImage(src, project.title + ' — ' + t.projects.galleryImage + ' ' + (index + 1))}>
                <ProjectImage src={src} alt={project.title + ' — ' + t.projects.galleryImage + ' ' + (index + 1)} className="w-full" loading="lazy" />
                <Maximize2 size={16} aria-hidden="true" />
              </button>
            ))}</div>
          </section>
        )}
      </main>
      <dialog ref={dialog} className="portfolio-image-dialog" aria-label={enlargedImage?.alt || enlargeLabel}
        onClose={() => setEnlargedImage(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        {enlargedImage && <ProjectImage src={enlargedImage.src} alt={enlargedImage.alt} />}
        <button type="button" className="portfolio-image-close" autoFocus onClick={() => dialog.current.close()} aria-label={closeLabel}>
          <X size={20} aria-hidden="true" />
        </button>
      </dialog>
      <Footer />
    </div>
  );
}
