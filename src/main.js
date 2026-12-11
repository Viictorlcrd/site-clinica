// Home: rolagem, topo, abertura (que solta o hero), revelações por marco, profundidade decorativa, FAQ, painel de
// agendamento e passagem entre páginas.
import { criarRolagem, irPara } from './motion/rolagem.js';
import { ScrollTrigger } from './motion/ease.js';
import { topo } from './motion/topo.js';
import { hero } from './motion/hero.js';
import { abertura } from './motion/abertura.js';
import { revelacoes } from './motion/revela.js';
import { profundidade } from './motion/profundidade.js';
import { desenha } from './motion/desenha.js';
import { faq } from './motion/faq.js';
import { ancoras } from './motion/ancoras.js';
import { passagem } from './motion/passagem.js';
import { painelAgendamento } from './motion/painel-agendamento.js';
import { ano } from './motion/paginas.js';
import './motion/rolando.js';

const html = document.documentElement;
window.__csiViva = true;
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));
if (location.hash) history.scrollRestoration = 'manual';

const lenis = criarRolagem();
topo({ lenis });
const h = hero();
revelacoes();
profundidade();
desenha();
faq();
ancoras();
passagem();
painelAgendamento();
ano();
// chegando por um link para uma seção (de outra página): vai direto até ela
if (location.hash) {
  const alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (alvo) requestAnimationFrame(() => irPara(alvo.getBoundingClientRect().top + scrollY - 88, { imediato: true }));
}
abertura({ entrada: h.entrada });

// fontes e mudanças de largura mudam a altura da página: remede os marcos
let largura = innerWidth, tempo = 0;
const remede = () => { lenis?.resize(); ScrollTrigger.refresh(); };
addEventListener('resize', () => { if (innerWidth === largura) return; largura = innerWidth; clearTimeout(tempo); tempo = setTimeout(remede, 150); });
document.fonts.ready.then(remede);
addEventListener('load', remede, { once: true });
