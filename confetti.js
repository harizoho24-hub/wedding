// Lightweight DOM-based confetti burst. Spawns N short-lived particles
// that fly outward in random directions and fade out.
// Usage: burstConfetti(); or burstConfetti({ origin: { x, y }, count, colors });

const DEFAULT_COLORS = [
  '#9B1C3A', // deep rose
  '#B8860B', // dark gold
  '#C45E0A', // saffron
  '#D4A017', // gold
  '#6B7F5A', // sage
  '#FAC775', // pale gold
  '#E8A3B5', // pink
  '#F48FB7', // bright pink
];

// Inject the burst keyframes once
function ensureKeyframes() {
  if (document.getElementById('confetti-keyframes')) return;
  const style = document.createElement('style');
  style.id = 'confetti-keyframes';
  style.textContent = `
    @keyframes cfBurst {
      0%   { opacity: 1; transform: translate(0, 0) rotate(0); }
      100% { opacity: 0; transform: translate(var(--cx), var(--cy)) rotate(var(--cr)); }
    }
  `;
  document.head.appendChild(style);
}

export function burstConfetti({
  origin,             // { x, y } in viewport coordinates; defaults to screen centre
  count  = 50,
  colors = DEFAULT_COLORS,
  spread = 220,       // max horizontal distance
  lift   = 240,       // max upward distance
} = {}) {
  ensureKeyframes();

  const ox = origin?.x ?? window.innerWidth  / 2;
  const oy = origin?.y ?? window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const angle = Math.random() * 360;
    const dist  = 60 + Math.random() * spread;
    const cx    = Math.cos((angle * Math.PI) / 180) * dist;
    const cy    = -(40 + Math.random() * lift);
    const size  = 4 + Math.random() * 6;
    const round = Math.random() > 0.5;

    el.style.cssText = [
      'position:fixed',
      `width:${size}px`,
      `height:${size}px`,
      `border-radius:${round ? '50%' : '2px'}`,
      `background:${colors[Math.floor(Math.random() * colors.length)]}`,
      `left:${ox}px`,
      `top:${oy}px`,
      'pointer-events:none',
      'z-index:9999',
      `animation:cfBurst ${800 + Math.random() * 400}ms ease-out ${Math.random() * 0.25}s 1 forwards`,
    ].join(';');
    el.style.setProperty('--cx', `${cx}px`);
    el.style.setProperty('--cy', `${cy}px`);
    el.style.setProperty('--cr', `${Math.random() * 720 - 360}deg`);

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}
