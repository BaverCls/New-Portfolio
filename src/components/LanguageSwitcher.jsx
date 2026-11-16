import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';
import { languageStorageKey, localizePath } from '../i18n/locale';

export default function LanguageSwitcher({ onSelect }) {
  const { language, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  return <div className="flex shrink-0 items-center gap-1" role="group" aria-label={t.language.label}>
    {['tr', 'en'].map(code => <Link key={code} lang={code} hrefLang={code}
      to={localizePath(pathname, code) + search + hash}
      aria-label={t.language[code]} aria-current={language === code ? 'true' : undefined}
      onClick={() => {
        try { localStorage.setItem(languageStorageKey, code); } catch { /* Storage can be disabled. */ }
        onSelect?.();
      }} className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${language === code ? 'bg-[#820000]/30 text-white' : 'text-neutral-400 hover:text-white'}`}>
      {code.toUpperCase()}
    </Link>)}
  </div>;
}
