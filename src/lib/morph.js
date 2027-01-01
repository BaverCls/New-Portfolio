import { messages } from '../i18n/messages';
import { projects, localizeProject } from '../data/projects';
import { reducedMotion } from './env';

// Language change: the page is not rebuilt, only the texts that differ fade out and back in at the same place.
let differing;
function differs(text) {
  if (!differing) {
    const collect = (value, found) => {
      if (typeof value === 'string') found.add(value.trim());
      else if (value) Object.values(value).forEach(item => collect(item, found));
      return found;
    };
    const texts = language => collect([messages[language], projects.map(project => {
      const local = localizeProject(project, language);
      return [local.name, local.title, local.cardText, local.category, local.technologies, local.fullDescription?.split(/\n\s*\n/), local.screens?.map(screen => screen.label?.[language])];
    })], new Set());
    const tr = texts('tr'), en = texts('en');
    differing = new Set([...tr, ...en].filter(item => !(tr.has(item) && en.has(item))));
  }
  return differing.has(text);
}

const inView = element => { const box = element.getBoundingClientRect(); return box.width > 0 && box.bottom > 0 && box.top < innerHeight; };

function changingTexts() {
  const found = new Set(), walker = document.createTreeWalker(document.getElementById('root'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) if (differs(walker.currentNode.data.trim()) && inView(walker.currentNode.parentElement)) found.add(walker.currentNode.parentElement);
  return [...found];
}

async function morph(language, swap) {
  const texts = reducedMotion() || document.hidden ? [] : changingTexts();
  if (!texts.length) { swap(); return; }
  // The language thumb slides at once.
  document.querySelectorAll('.langs a').forEach(link => link.toggleAttribute('aria-current', link.lang === language));
  const out = texts.map(element => element.animate({ color: 'transparent' }, { duration: 140, easing: 'ease-in', fill: 'forwards' }));
  const widths = [...document.querySelectorAll('.nav nav a, .btn, .state, .back, .dock a')].filter(inView).map(element => [element, element.offsetWidth]);
  const tops = [...document.querySelectorAll('.hero :is(p, .acts), .band :is(.lead, .acts)')].filter(inView).map(element => [element, element.getBoundingClientRect().top]);
  await Promise.all(out.map(animation => animation.finished));
  swap();
  const ease = 'cubic-bezier(.2, .75, .15, 1)';
  const sizes = widths.map(([element, from]) => [element, from, element.offsetWidth]);
  const shifts = tops.map(([element, from]) => [element, from - element.getBoundingClientRect().top]);
  const delays = texts.map(element => Math.max(0, Math.min(1, element.getBoundingClientRect().top / innerHeight)) * 110);
  sizes.forEach(([element, from, to]) => { if (from !== to) element.animate([{ width: `${from}px`, whiteSpace: 'nowrap' }, { width: `${to}px`, whiteSpace: 'nowrap' }], { duration: 360, easing: ease }); });
  shifts.forEach(([element, by]) => { if (by) element.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 420, easing: ease }); });
  texts.forEach((element, i) => { out[i].cancel(); element.animate([{ color: 'transparent' }, {}], { duration: 300, delay: delays[i], easing: 'ease-out', fill: 'backwards' }); });
}

let queue = Promise.resolve();
export function changeLanguage(language, swap) {
  queue = queue.then(() => morph(language, swap)).catch(swap);
}
