import { featuredProjects, localizeProject } from '../data/projects';
import { useI18n } from '../i18n/useI18n';
import { PageLink } from '../lib/navigation';
import StatusTag from './StatusTag';

function Art({ picture, kind = '', shot }) {
  if (!picture) return null;
  return <div className={`art ${kind}`}><img src={picture.src} width={picture.width} height={picture.height} alt="" decoding="async" loading={kind === 'plus' ? 'lazy' : undefined} data-shot={shot} /></div>;
}

function Tile({ project, last }) {
  const { language, path } = useI18n();
  const { slug, name, title, cardText, category, technologies, status, size = 'small', art } = localizeProject(project, language);
  const classes = ['tile', size, `t-${slug}`, last && 'row4', art && size === 'mid' && 'haspic'].filter(Boolean).join(' ');
  return <PageLink className={classes} to={path(`/projects/${slug}/`)}>
    <Art picture={art?.main} shot={slug} />
    <Art picture={art?.second} kind="two" />
    <Art picture={art?.extra} kind="plus" />
    <div className="say"><h3 lang={language}>{name || title}</h3>{cardText && <p>{cardText}</p>}</div>
    {art?.extra && <div className="info">
      {category && <strong>{category}</strong>}
      {technologies?.length > 0 && <span>{technologies.map(item => item.replaceAll(' ', '\u00a0')).join(', ')}</span>}
    </div>}
    <StatusTag status={status} />
  </PageLink>;
}

/** The first four projects are two rows of opening cards; the rest fill the grid. */
export default function ProjectWall() {
  const { t } = useI18n();
  const tile = (project, index) => <Tile key={project.id} project={project} last={index >= 7} />;
  return <section className="wall" id="projects" aria-label={t.nav.projects}>
    <div className="duo">{featuredProjects.slice(0, 2).map(tile)}</div>
    <div className="duo">{featuredProjects.slice(2, 4).map(tile)}</div>
    {featuredProjects.slice(4).map((project, index) => tile(project, index + 4))}
  </section>;
}
