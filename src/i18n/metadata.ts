import type { Project } from '../data/projects';

interface MetadataMessages {
  seo: { title: string; description: string };
  notFound: { title: string; description: string };
}

export function pageMetadata(project: Project | undefined, texts: MetadataMessages, name: string, isHome: boolean) {
  return {
    title: isHome ? texts.seo.title : `${project?.title || texts.notFound.title} | ${name}`,
    description: isHome ? texts.seo.description : (project?.shortDescription || project?.cardText || project?.fullDescription || texts.notFound.description),
  };
}
