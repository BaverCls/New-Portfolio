export type Language = 'tr' | 'en';
export const languageStorageKey = 'portfolio-language';

export function languageFromPath(path: string): Language {
  return /^\/en(?:\/|$)/.test(path) ? 'en' : 'tr';
}

export function localizePath(path: string, language: Language): string {
  const withoutPrefix = path.replace(/^\/en(?=\/|$|[?#])/, '') || '/';
  const normalized = withoutPrefix.startsWith('/') ? withoutPrefix : `/${withoutPrefix}`;
  return language === 'en' ? `/en${normalized}` : normalized;
}

// An explicit deep link always wins over a remembered preference.
export function initialLanguagePath(pathname: string, savedLanguage: string | null): string {
  return pathname === '/' && savedLanguage === 'en' ? '/en/' : pathname;
}
