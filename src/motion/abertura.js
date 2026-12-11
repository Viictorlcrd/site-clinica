// Abertura (primeira visita da sessão, ~2 s no total): o contorno do S do símbolo se desenha e se enche de cor, o i
// e o ponto chegam, o nome aparece e a cortina sobe com a borda curva, soltando o hero no meio da subida. Nunca
// segura a página: espera as fontes no máximo 0,8 s, e a trava de 4 s do <head> derruba tudo se o JS falhar.
import { gsap } from './ease.js';
import { trava, solta } from './rolagem.js';

export function abertura({ entrada }) {
  const html = document.documentElement;
  const el = document.querySelector('[data-abertura]');
  if (!html.classList.contains('abrindo') || !el) { el?.remove(); entrada(); return; }
  try { sessionStorage.setItem('csi-abriu', '1'); } catch { /* sem storage: abre sempre */ }
  trava();

  const s = el.querySelector('.logo__s'), i = el.querySelector('.logo__i'), ponto = el.querySelector('.logo__ponto');
  const miolo = el.querySelector('.abertura__miolo'), nome = el.querySelector('.abertura__nome');
  // o símbolo é preenchido (vetorizado do logo oficial): o traço do contorno desenha a forma, depois a cor enche
  for (const p of [s, i]) {
    const l = p.getTotalLength();
    gsap.set(p, { stroke: getComputedStyle(p).fill, strokeWidth: 0.7, strokeLinejoin: 'round', fillOpacity: 0, strokeDasharray: l, strokeDashoffset: l });
  }
  gsap.set(ponto, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set(nome, { opacity: 0, y: 10 });

  const fontes = Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 800))]);
  fontes.then(() => {
    gsap.timeline({
      defaults: { ease: 'n-out' },
      onComplete: () => { html.classList.remove('abrindo'); solta(); el.remove(); },
    })
      .to(s, { strokeDashoffset: 0, duration: 0.8, ease: 'n-io' }, 0)
      .to(i, { strokeDashoffset: 0, duration: 0.55, ease: 'n-io' }, 0.35)
      .to([s, i], { fillOpacity: 1, duration: 0.45, stagger: 0.12 }, 0.6)
      .to([s, i], { strokeOpacity: 0, duration: 0.3 }, 0.95)
      .to(ponto, { scale: 1, duration: 0.5 }, 0.85)
      .to(nome, { opacity: 1, y: 0, duration: 0.6 }, 0.6)
      .to(miolo, { opacity: 0, y: -16, duration: 0.35, ease: 'n-in' }, 1.35)
      .set(el, { borderRadius: '0 0 50% 50% / 0 0 14% 14%' }, 1.45)
      .to(el, { yPercent: -112, duration: 0.95, ease: 'n-io' }, 1.45)
      .call(entrada, null, 1.75);
  });
}
