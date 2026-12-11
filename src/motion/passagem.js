// Passagem entre páginas: o petróleo nasce de onde a pessoa clicou e cobre a tela, o símbolo e o destino aparecem e a
// página troca. A página nova nasce com a mesma tela (html.chegando, posto no <head> pela marca no sessionStorage) e a
// tira para cima. Movimento reduzido: troca direto.
import { gsap, REDUZIDO } from './ease.js';

let tela = null, indo = false;

/** cobre a tela a partir de (x, y) e navega para url */
export function passar(url, label, x = innerWidth / 2, y = innerHeight / 2) {
  if (!tela || REDUZIDO || indo) { location.href = url; return; }
  indo = true;
  tela.querySelector('[data-passagem-txt]').textContent = label || 'Santa Izabel';
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
  tela.classList.add('is-on');
  gsap.set(tela, { yPercent: 0 });
  gsap.set(tela.children, { opacity: 0, y: 10 });
  const st = { r: 0 };
  gsap.timeline({ onComplete: () => { try { sessionStorage.setItem('csi-passagem', '1'); } catch { /* sem storage */ } location.href = url; } })
    .to(st, { r: R, duration: 0.65, ease: 'n-io', onUpdate: () => { tela.style.clipPath = `circle(${st.r}px at ${x}px ${y}px)`; } })
    .to(tela.children, { opacity: 1, y: 0, duration: 0.35, ease: 'n-out', stagger: 0.05 }, '-=0.22')
    .to({}, { duration: 0.1 });
}

export function passagem() {
  tela = document.querySelector('[data-passagem]');
  if (!tela) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-troca]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.search === location.search) return; // mesma página: âncora cuida
    e.preventDefault();
    const r = a.getBoundingClientRect();
    passar(url.href, a.dataset.label, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  });
  // voltando pelo botão do navegador, a tela não pode ficar por cima
  addEventListener('pageshow', (e) => { if (e.persisted) { indo = false; tela.classList.remove('is-on'); tela.style.clipPath = ''; document.documentElement.classList.remove('chegando'); } });
  chegada();
}

function chegada() {
  const html = document.documentElement;
  if (!html.classList.contains('chegando')) return;
  gsap.set(tela, { yPercent: 0 });
  gsap.timeline({ delay: 0.1, onComplete: () => { html.classList.remove('chegando'); gsap.set(tela, { clearProps: 'all' }); } })
    .to(tela.children, { opacity: 0, y: -10, duration: 0.28, ease: 'n-in', stagger: 0.04 })
    .set(tela, { borderRadius: '0 0 50% 50% / 0 0 12% 12%' })
    .to(tela, { yPercent: -112, duration: 0.8, ease: 'n-io' }, '-=0.05');
}
