export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const root = () => document.documentElement;
export const isModified = event => event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
