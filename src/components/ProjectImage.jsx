import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';

const fallback = '/images/project-placeholder.svg';

export default function ProjectImage({ src, alt, className, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const { t } = useI18n();
  if (!src || failedSrc === src) return <div role="img" aria-label={`${alt} — ${t.projects.missingImage}`} className={`${className || ''} relative flex min-h-56 items-center justify-center`} style={{ background: `#101013 url(${fallback}) center / cover no-repeat` }}><span className="absolute inset-x-4 bottom-[18%] text-center text-sm text-neutral-400">{t.projects.missingImage}</span></div>;
  const loaded = loadedSrc === src;
  // Cached images can finish before React attaches onLoad.
  const checkCached = node => { if (node?.complete && node.naturalWidth) setLoadedSrc(src); };
  return <>
    <img {...props} ref={checkCached} className={`portfolio-image ${className || ''}`} data-loaded={loaded} src={src} alt={alt}
      onLoad={() => setLoadedSrc(src)} onError={() => setFailedSrc(src)} />
    <span className="portfolio-image-skeleton" data-loaded={loaded} aria-hidden="true" />
  </>;
}
