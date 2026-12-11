// FAQ: <details> nativo, com abertura e fechamento de altura animados (n-out abrindo, n-in fechando). Sem JS ou com
// movimento reduzido, o comportamento nativo continua.
import { gsap, REDUZIDO } from './ease.js';

export function faq() {
  if (REDUZIDO) return;
  for (const d of document.querySelectorAll('.faq__item')) {
    const sum = d.querySelector('summary'), corpo = d.querySelector('.faq__resposta');
    let animando = false;
    sum.addEventListener('click', (e) => {
      e.preventDefault();
      if (animando) return;
      animando = true;
      if (!d.open) {
        d.open = true;
        gsap.fromTo(corpo, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.6, ease: 'n-out', onComplete: () => { gsap.set(corpo, { clearProps: 'all' }); animando = false; } });
      } else {
        gsap.to(corpo, { height: 0, opacity: 0, duration: 0.38, ease: 'n-in', onComplete: () => { d.open = false; gsap.set(corpo, { clearProps: 'all' }); animando = false; } });
      }
    });
  }
}
