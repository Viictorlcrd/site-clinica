// Curvas decorativas ([data-desenha]) que se desenham por tempo quando entram na tela. Movimento reduzido: já prontas.
import { gsap, ScrollTrigger, REDUZIDO } from './ease.js';

export function desenha() {
  if (REDUZIDO) return;
  for (const svg of document.querySelectorAll('[data-desenha]')) {
    const paths = svg.querySelectorAll('path');
    paths.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
    ScrollTrigger.create({
      trigger: svg.parentElement, start: 'top 75%', once: true,
      onEnter: () => gsap.to(paths, { strokeDashoffset: 0, duration: 2.4, ease: 'n-io', stagger: 0.2 }),
    });
  }
}
