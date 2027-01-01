import { useRef } from 'react';
import Icon from '../components/Icon';
import StatusTag from '../components/StatusTag';
import Viewer from '../components/Viewer';
import { featuredProjects, localizeProject, projects } from '../data/projects';
import { useI18n } from '../i18n/useI18n';
import { PageLink } from '../lib/navigation';

function Links({ project }) {
  const { t } = useI18n();
  const { liveDemoUrl, githubUrl } = project;
  if (!liveDemoUrl && !githubUrl) return null;
  return <div className="acts">
    {liveDemoUrl && <a className="btn" href={liveDemoUrl} target="_blank" rel="noreferrer">{t.projects.demo}</a>}
    {githubUrl && <a className="btn" href={githubUrl} target="_blank" rel="noreferrer">{t.projects.source}</a>}
  </div>;
}

function NextProject({ project }) {
  const { language, t, path } = useI18n();
  const list = featuredProjects.length > 1 ? featuredProjects : projects;
  const next = localizeProject(list[(list.findIndex(item => item.id === project.id) + 1) % list.length], language);
  const picture = next.art?.main;
  return <PageLink className={`nexttile t-${next.slug} ${picture ? 'pic' : ''}`} to={path(`/projects/${next.slug}/`)}>
    <span>{t.projects.next}</span><h2>{next.name || next.title}</h2>
    {picture && <img className={picture.height > picture.width ? 'tall' : ''} src={picture.src} width={picture.width} height={picture.height} alt="" loading="lazy" decoding="async" />}
  </PageLink>;
}

export default function ProjectDetail({ project: record }) {
  const { language, t, path } = useI18n();
  const viewer = useRef(null);
  const project = localizeProject(record, language);
  const { slug, title, name = title, category, technologies = [], status, screens = [] } = project;
  const paragraphs = project.fullDescription?.split(/\n\s*\n/).filter(Boolean) ?? [t.projects.missingDescription];
  const [first, ...rest] = screens;
  const byPhone = first?.kind === 'phone';
  const mini = !byPhone && rest.find(screen => screen.kind === 'phone');
  const wides = rest.filter(screen => screen.kind === 'wide');
  const phones = byPhone ? rest.slice(1) : [];

  const label = screen => screen.label?.[language] || t.projects.screen;
  const image = (screen, props) => <img src={screen.src} width={screen.width} height={screen.height} alt={`${name}, ${label(screen)}`} {...props} />;
  const zoom = (screen, className, props) => <button type="button" className={className} aria-label={`${label(screen)}, ${t.projects.enlarge}`} onClick={() => viewer.current.open(screens.indexOf(screen))}>{image(screen, props)}</button>;
  const figure = screen => <figure key={screen.src} className={screen.kind === 'wide' ? 'wideshot' : ''}>{zoom(screen, 'shot', { loading: 'lazy', decoding: 'async' })}{screen.label && <figcaption>{label(screen)}</figcaption>}</figure>;
  const text = <div className="text"><h1>{title}</h1>{project.cardText && <p className="lead">{project.cardText}</p>}<Links project={project} /></div>;

  return <>
    <main id="main">
      <div className={`band t-${slug} ${byPhone ? 'hasphone' : first ? 'wide' : 'plain'}`}>
        <div className="bandtop"><PageLink className="back" to={path('/')} state={{ back: true }}><Icon name="arrow" /><span>{t.projects.all}</span></PageLink><StatusTag status={status} /></div>
        {byPhone ? <div className="split">{text}<div className="pair">{image(first, { 'data-shot': slug })}{rest[0] && image(rest[0])}</div></div> : text}
      </div>
      {first && !byPhone && <div className="stage">{zoom(first, 'shot', { 'data-shot': slug })}{mini && zoom(mini, 'mini', { alt: '' })}</div>}
      <dl className="facts">
        {status && <div><dt>{t.projects.status}</dt><dd>{t.states[status]}</dd></div>}
        {category && <div><dt>{t.projects.category}</dt><dd>{category}</dd></div>}
        {technologies.length > 0 && <div><dt>{t.projects.technologies}</dt><dd><ul>{technologies.map((item, i) => <li key={i}>{item}</li>)}</ul></dd></div>}
      </dl>
      <section className="story"><p className="open">{paragraphs[0]}</p>{paragraphs.length > 1 && <div className="text">{paragraphs.slice(1).map((item, i) => <p key={i}>{item}</p>)}</div>}</section>
      {phones.length > 0 && <section className={`phones t-${slug}`}>{phones.map(figure)}</section>}
      {wides.length > 0 && <section className="more">{wides.map(figure)}</section>}
    </main>
    <NextProject project={record} />
    {first && <Viewer ref={viewer} name={name} screens={screens} />}
  </>;
}
