// Links internos (#secao) andam com a curva da casa e levam o foco para a seção (leitor de tela e teclado chegam
// junto). Sem Lenis, a rolagem é a nativa.
import { irPara } from './rolagem.js';

export function ancoras() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const alvo = id ? document.getElementById(id) : null;
    if (!alvo) return;
    e.preventDefault();
    const topo = id === 'inicio' || id === 'conteudo' ? 0 : 88;
    const y = alvo.getBoundingClientRect().top + scrollY - topo;
    const longe = Math.abs(y - scrollY) / innerHeight;
    irPara(y, { dur: Math.min(2, 0.9 + longe * 0.12) });
    history.replaceState(null, '', `#${id}`);
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
  });
}
