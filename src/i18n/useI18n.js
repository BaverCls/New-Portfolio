import { useLocation } from 'react-router-dom';
import { messages } from './messages';
import { languageFromPath, localizePath } from './locale';

export function useI18n() {
  const { pathname } = useLocation();
  const language = languageFromPath(pathname);
  return { language, t: messages[language] || messages.tr, path: target => localizePath(target, language) };
}
