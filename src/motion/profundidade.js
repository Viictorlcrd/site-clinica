// Profundidade: só peças decorativas ([data-prof="N"], N em % da própria altura) acompanham a rolagem, de leve.
// Texto, CTAs e formulários nunca. Desligado no toque e com movimento reduzido.
import { gsap, REDUZIDO, TOQUE } from './ease.js';

export function profundidade() {
  if (REDUZIDO || TOQUE) return;
  for (const el of document.querySelectorAll('[data-prof]')) {
    const n = Number(el.dataset.prof) || 0;
    gsap.fromTo(el, { yPercent: -n / 2 }, {
      yPercent: n / 2, ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
  }
}
