import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';
import LanguageSwitcher from '../components/LanguageSwitcher';
export default function NotFound() {
  const { t, path } = useI18n();
  return <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center"><LanguageSwitcher /><p className="text-[#A30000] font-bold">404</p><h1 className="text-3xl font-serif italic">{t.notFound.title}</h1><p className="text-neutral-400">{t.notFound.description}</p><Link to={path('/')} className="rounded-lg bg-[#820000] px-6 py-3">{t.notFound.back}</Link></main>;
}
