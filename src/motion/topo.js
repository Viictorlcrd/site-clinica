// Topo: vira barra branca ao sair do começo; recolhe rolando para baixo e volta rolando para cima; marca a seção na
// tela no menu. Menu do celular: botão com aria-expanded, Esc fecha, foco volta ao botão, rolagem travada.
import { trava, solta } from './rolagem.js';

export function topo({ lenis }) {
  const t = document.querySelector('[data-topo]');
  if (!t) return;
  let ultimo = scrollY;
  const marca = (y) => {
    t.classList.toggle('is-barra', y > 24);
    const desce = y > ultimo + 4, sobe = y < ultimo - 4;
    if (y < 320 || sobe) t.classList.remove('is-recolhido');
    else if (desce) t.classList.add('is-recolhido');
    if (desce || sobe) ultimo = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => marca(scroll));
  else addEventListener('scroll', () => marca(scrollY), { passive: true });
  marca(scrollY);

  // seção ativa no menu
  const links = [...t.querySelectorAll('.topo__link[href^="#"]')];
  const secoes = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (secoes.length) {
    const obs = new IntersectionObserver((itens) => {
      for (const it of itens) {
        if (!it.isIntersecting) continue;
        links.forEach((a) => {
          const on = a.getAttribute('href') === `#${it.target.id}`;
          a.classList.toggle('is-ativo', on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach((s) => obs.observe(s));
  }

  menu(t);
}

function menu(t) {
  const botao = t.querySelector('[data-menu]');
  const painel = t.querySelector('[data-menu-painel]');
  if (!botao || !painel) return;
  const rotulo = botao.querySelector('.sr');
  const abre = (on) => {
    if (on === !painel.hidden) return;
    painel.hidden = !on;
    botao.setAttribute('aria-expanded', String(on));
    rotulo.textContent = on ? 'Fechar menu' : 'Abrir menu';
    t.classList.toggle('is-menu', on);
    if (on) { trava(); painel.querySelector('a')?.focus(); } else solta();
  };
  botao.addEventListener('click', () => abre(painel.hidden));
  painel.addEventListener('click', (e) => { if (e.target.closest('a')) abre(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !painel.hidden) { abre(false); botao.focus(); } });
  matchMedia('(min-width: 1101px)').addEventListener('change', (m) => { if (m.matches) abre(false); });
}
