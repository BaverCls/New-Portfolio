import { useI18n } from '../i18n/useI18n';
import { PageLink } from '../lib/navigation';

export default function NotFound() {
  const { t, path } = useI18n();
  return <main id="main" className="lost"><h1>{t.notFound.title}</h1><p>{t.notFound.description}</p><PageLink to={path('/')} className="btn primary">{t.notFound.back}</PageLink></main>;
}
