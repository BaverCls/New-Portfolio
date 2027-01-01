import { holdSky, resumeSky } from './sky';

// The page behind an open dialog stays still. The scrollbar keeps its place, so nothing shifts sideways.
function lockPage(event) {
  const box = event.target.closest?.('dialog, textarea');
  if (!event.ctrlKey && (!box || box.scrollHeight <= box.clientHeight)) event.preventDefault();
}

export function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  holdSky();
  window.addEventListener('wheel', lockPage, { passive: false });
  window.addEventListener('touchmove', lockPage, { passive: false });
}

export function releasePage() {
  window.removeEventListener('wheel', lockPage);
  window.removeEventListener('touchmove', lockPage);
  resumeSky();
}
