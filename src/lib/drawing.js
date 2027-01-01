import { reducedMotion } from './env';

// "Bir proje fikriniz mi var": loose pieces turn into the chosen product. [x, y, width, height, radius, angle]
const at = (x, y, w, h, r = 6, a = 0) => [x, y, w, h, r, a];
const kinds = ['line', 'soft', 'full', 'soft', 'soft', 'soft', 'mid', 'full', 'full', 'soft', 'full', 'low', 'low', 'low', 'soft', 'soft', 'soft', 'full', 'full', 'full', 'full', 'full'];
const scenes = {
  web: [at(2, 2, 716, 560, 26), at(2, 62, 716, 2, 0), at(34, 24, 70, 18), at(392, 28, 54, 10, 5), at(466, 28, 54, 10, 5), at(540, 28, 54, 10, 5), at(372, 96, 312, 224, 18), at(34, 114, 284, 38, 8), at(34, 164, 204, 38, 8), at(34, 222, 236, 12), at(34, 258, 128, 46, 23), at(34, 352, 204, 190, 18), at(257, 352, 204, 190, 18), at(480, 352, 204, 190, 18), at(54, 446, 120, 12), at(277, 446, 120, 12), at(500, 446, 120, 12), at(618, 22, 68, 24, 12), at(396, 290, 20, 6, 3), at(424, 290, 6, 6, 3), at(438, 290, 6, 6, 3), at(452, 290, 6, 6, 3)],
  app: [at(212, 2, 296, 600, 50), at(314, 20, 92, 20, 10), at(240, 66, 104, 14), at(262, 482, 40, 8, 4), at(340, 482, 40, 8, 4), at(418, 482, 40, 8, 4), at(240, 184, 240, 128, 22), at(240, 92, 196, 28, 8), at(240, 128, 130, 28, 8), at(260, 204, 84, 10, 5), at(374, 418, 106, 34, 17), at(240, 326, 240, 76, 20), at(240, 412, 124, 44, 18), at(226, 464, 268, 90, 26), at(260, 348, 120, 10, 5), at(260, 370, 74, 8, 4), at(256, 429, 72, 9, 5), at(446, 62, 34, 34, 17), at(262, 274, 26, 20, 5), at(300, 256, 26, 38, 5), at(338, 240, 26, 54, 5), at(376, 222, 26, 72, 5)],
  panel: [at(2, 42, 716, 540, 24), at(158, 42, 2, 540, 0), at(30, 72, 80, 18), at(30, 126, 92, 12), at(30, 160, 74, 12), at(30, 194, 86, 12), at(188, 234, 502, 190, 18), at(188, 70, 190, 28, 8), at(210, 256, 118, 16, 5), at(188, 446, 502, 12), at(584, 66, 106, 36, 18), at(188, 126, 156, 88, 16), at(361, 126, 156, 88, 16), at(534, 126, 156, 88, 16), at(206, 146, 70, 10, 5), at(379, 146, 70, 10, 5), at(552, 146, 70, 10, 5), at(214, 352, 62, 52, 8), at(308, 322, 62, 82, 8), at(402, 338, 62, 66, 8), at(496, 292, 62, 112, 8), at(590, 264, 62, 140, 8)],
  open: [at(120, 20, 470, 470, 235), at(70, 120, 130, 4, 2, -24), at(300, 70, 96, 24, 8, -14), at(190, 400, 84, 12, 6, 22), at(560, 130, 78, 12, 6, 38), at(410, 430, 96, 12, 6, -18), at(226, 176, 200, 140, 26, -12), at(390, 130, 190, 36, 9, 16), at(96, 250, 150, 36, 9, -30), at(450, 270, 190, 12, 6, -12), at(470, 330, 120, 44, 22, 24), at(40, 330, 110, 96, 20, 18), at(560, 200, 104, 90, 20, -20), at(318, 340, 116, 92, 20, 10), at(60, 210, 96, 12, 6, 44), at(600, 400, 90, 12, 6, -36), at(240, 120, 90, 12, 6, 28), at(646, 60, 30, 30, 15), at(30, 60, 26, 26, 13), at(180, 60, 20, 20, 10), at(690, 330, 18, 18, 9), at(20, 460, 22, 22, 11)],
};

/** Draws into an empty <svg>. The pieces gather when it scrolls into view. */
export function createDrawing(svg, first) {
  let name = first, arrived = false, frame = 0;
  svg.innerHTML = kinds.map(kind => `<rect class="${kind}"/>`).join('');
  const rects = [...svg.children];
  rects.slice(3, 6).forEach(rect => rects[13].after(rect)); // menu lines sit above the cards
  let now = scenes[reducedMotion() ? first : 'open'].map(v => [...v]);

  const paint = () => rects.forEach((rect, i) => {
    const [x, y, w, h, r, a] = now[i];
    rect.setAttribute('x', x); rect.setAttribute('y', y);
    rect.setAttribute('width', Math.max(0, w)); rect.setAttribute('height', Math.max(0, h)); rect.setAttribute('rx', r);
    rect.setAttribute('transform', `rotate(${a} ${x + w / 2} ${y + h / 2})`);
  });

  const move = () => {
    cancelAnimationFrame(frame);
    const from = now.map(v => [...v]), to = scenes[name];
    if (reducedMotion() || document.hidden) { now = to.map(v => [...v]); paint(); return; }
    const start = performance.now(), length = 680, gap = 13;
    const step = time => {
      let busy = false;
      now = to.map((end, i) => {
        const k = Math.min(1, Math.max(0, (time - start - i * gap) / length)), eased = 1 - (1 - k) ** 4;
        if (k < 1) busy = true;
        return end.map((v, j) => from[i][j] + (v - from[i][j]) * eased);
      });
      paint();
      if (busy) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  paint();
  const watcher = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watcher.disconnect(); arrived = true; move();
  }, { threshold: .45 });
  watcher.observe(svg);
  return {
    show(next) { name = next; if (arrived || reducedMotion()) move(); },
    stop() { watcher.disconnect(); cancelAnimationFrame(frame); },
  };
}
