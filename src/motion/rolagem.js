// Rolagem suave só no computador com mouse: Lenis no relógio do GSAP, com o ScrollTrigger lendo a mesma posição.
// No toque e com movimento reduzido, rolagem nativa (nada de capturar gesto). Formulários nunca recebem suavização:
// elementos com data-lenis-prevent rolam por conta própria.
import Lenis from 'lenis';
import { gsap, ScrollTrigger, REDUZIDO, TOQUE } from './ease.js';

const TETO = 1.7; // a roda nunca põe o alvo mais que 1,7 tela à frente (gesto violento não atravessa seções)
let lenis = null;

export function criarRolagem() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (REDUZIDO || TOQUE) return null;
  lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.options.virtualScroll = (data) => {
    const { deltaY, event } = data;
    if (event.type.includes('touch') || event.ctrlKey || !deltaY) return true;
    const alvo = lenis.targetScroll;
    const dir = Math.sign(deltaY);
    const lim = lenis.animatedScroll + dir * TETO * innerHeight;
    const novo = dir > 0 ? Math.max(alvo, Math.min(alvo + deltaY, lim)) : Math.min(alvo, Math.max(alvo + deltaY, lim));
    data.deltaY = novo - alvo;
    if (Math.abs(data.deltaY) < 0.5) { if (event.cancelable) event.preventDefault(); return false; }
    return true;
  };
  return lenis;
}

export const rolagem = () => lenis;

/** leva a página até uma posição (px) com a curva da casa; sem Lenis, rolagem nativa */
export function irPara(y, { imediato = false, dur = 1.2 } = {}) {
  const alvo = Math.max(0, Math.round(y));
  if (lenis && !imediato) lenis.scrollTo(alvo, { duration: dur, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
  else if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true });
  else scrollTo({ top: alvo, behavior: REDUZIDO || imediato ? 'instant' : 'smooth' });
}

let travas = 0;
export function trava() { if (travas++ === 0) { document.documentElement.classList.add('travado'); lenis?.stop(); } }
export function solta() { if (travas > 0 && --travas === 0) { document.documentElement.classList.remove('travado'); lenis?.start(); } }
