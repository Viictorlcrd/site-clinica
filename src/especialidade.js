// Página de especialidade (gerada): rolagem, topo, revelações, profundidade decorativa, âncoras e passagem.
import { criarRolagem } from './motion/rolagem.js';
import { ScrollTrigger } from './motion/ease.js';
import { topo } from './motion/topo.js';
import { revelacoes } from './motion/revela.js';
import { profundidade } from './motion/profundidade.js';
import { ancoras } from './motion/ancoras.js';
import { passagem } from './motion/passagem.js';
import { consertaLinks, ano } from './motion/paginas.js';
import './motion/rolando.js';

const html = document.documentElement;
window.__csiViva = true;
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));

consertaLinks();
const lenis = criarRolagem();
topo({ lenis });
revelacoes();
profundidade();
ancoras();
passagem();
ano();

let largura = innerWidth, tempo = 0;
addEventListener('resize', () => { if (innerWidth === largura) return; largura = innerWidth; clearTimeout(tempo); tempo = setTimeout(() => { lenis?.resize(); ScrollTrigger.refresh(); }, 150); });
document.fonts.ready.then(() => ScrollTrigger.refresh());
