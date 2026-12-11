// Curvas e tempos da casa. Todo o movimento sai daqui: entradas longas e firmes (n-out, easeOutQuint), trocas em S
// (n-io, easeInOutCubic), saídas curtas (n-in, easeInCubic). Curvas de padrão público (easings.net).
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(CustomEase, ScrollTrigger);

export const DUR = { s: 0.3, m: 0.65, l: 1.05 };
export const QUEBRA = 900; // abaixo disso, o layout do celular

export const desktop = () => innerWidth >= QUEBRA;
// ?movimento força as animações mesmo com movimento reduzido no sistema: só para testes (Como checar).
// Fica guardado na sessão da aba, para continuar valendo ao navegar pelos links internos.
const forcaMovimento = (() => {
  const pediu = new URLSearchParams(location.search).has('movimento');
  try { if (pediu) sessionStorage.setItem('csi-movimento', '1'); return pediu || !!sessionStorage.getItem('csi-movimento'); } catch { return pediu; }
})();
export const REDUZIDO = matchMedia('(prefers-reduced-motion: reduce)').matches && !forcaMovimento;
export const TOQUE = matchMedia('(hover: none)').matches;

CustomEase.create('n-out', '0.22,1,0.36,1');
CustomEase.create('n-io', '0.65,0,0.35,1');
CustomEase.create('n-in', '0.32,0,0.67,0');

export { gsap, ScrollTrigger };
