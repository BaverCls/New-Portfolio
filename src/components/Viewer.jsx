import { useImperativeHandle, useRef, useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { openDialog, releasePage } from '../lib/dialog';
import Icon from './Icon';

/** Shows a project's screens enlarged, one at a time. */
export default function Viewer({ ref, name, screens }) {
  const { language, t } = useI18n();
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const step = by => setIndex(now => (now + by + screens.length) % screens.length);
  useImperativeHandle(ref, () => ({ open(at) { setIndex(at); openDialog(dialog.current); } }), []);
  const screen = screens[index], label = screen.label?.[language] || '';

  return <dialog ref={dialog} className="viewer" aria-label={name} onClose={releasePage}
    onClick={event => { if (['DIALOG', 'FIGURE'].includes(event.target.tagName)) dialog.current.close(); }}
    onKeyDown={event => { if (event.key === 'ArrowLeft') step(-1); if (event.key === 'ArrowRight') step(1); }}>
    <button type="button" className="icon close" aria-label={t.form.close} onClick={() => dialog.current.close()}><Icon name="close" /></button>
    <figure><img src={screen.src} width={screen.width} height={screen.height} alt={label || `${name}, ${t.projects.screen}`} loading="lazy" /><figcaption>{label}</figcaption></figure>
    {screens.length > 1 && <>
      <button type="button" className="icon prev" aria-label={t.projects.previousScreen} onClick={() => step(-1)}><Icon name="previous" /></button>
      <button type="button" className="icon next" aria-label={t.projects.nextScreen} onClick={() => step(1)}><Icon name="next" /></button>
    </>}
  </dialog>;
}
