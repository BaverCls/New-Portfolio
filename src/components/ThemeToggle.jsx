import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { reducedMotion, root } from '../lib/env';
import Icon from './Icon';

export default function ThemeToggle() {
  const { t } = useI18n();
  const [dark, setDark] = useState(() => typeof document !== 'undefined' && root().dataset.theme === 'dark');

  function toggle(event) {
    const html = root(), next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      html.dataset.theme = next; setDark(next === 'dark');
      try { localStorage.setItem('theme', next); } catch { /* Storage can be disabled. */ }
      window.dispatchEvent(new Event('themechange'));
    };
    if (!document.startViewTransition || reducedMotion()) { apply(); return; }
    // The new theme opens as a circle from the button.
    const box = event.currentTarget.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    html.classList.add('theming');
    const change = document.startViewTransition(apply);
    change.ready.then(() => html.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(.5, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    change.finished.finally(() => html.classList.remove('theming'));
  }

  return <button type="button" className="icon" aria-label={t.nav.theme} aria-pressed={dark} onClick={toggle}>
    <Icon name="sun" className="on-dark" /><Icon name="moon" className="on-light" />
  </button>;
}
