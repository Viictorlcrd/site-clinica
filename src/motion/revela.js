// Entradas por marco, nunca presas à rolagem:
//  - [data-revela]: cada linha do título (separada por <br>) numa máscara; sobe por tempo quando o título cruza 85%.
//  - [data-entra]: blocos que sobem e acendem; os que cruzam juntos entram em cascata (--i).
//  - [data-passos]: o fio entre os passos se desenha.
// Uma vez só (rolar de volta não apaga). Tab caindo num bloco que ainda não entrou: entra na hora.
import { ScrollTrigger } from './ease.js';

export function divideLinhas(t) {
  const linhas = t.innerHTML.split(/<br\s*\/?>/i);
  // o espaço entre as linhas mantém o texto certo para leitor de tela e cópia ("que nos", não "quenos")
  t.innerHTML = linhas.map((l) => `<span class="revela__linha"><span class="revela__txt">${l.trim()}</span></span>`).join(' ');
  t.classList.add('revela');
}

export function revelacoes(raiz = document) {
  for (const t of raiz.querySelectorAll('[data-revela]')) {
    divideLinhas(t);
    ScrollTrigger.create({ trigger: t, start: 'top 88%', once: true, onEnter: () => t.classList.add('is-dentro') });
  }
  ScrollTrigger.batch(raiz.querySelectorAll('[data-entra]'), {
    start: 'top 92%',
    once: true,
    onEnter: (els) => els.forEach((el, i) => { el.style.setProperty('--i', i); el.classList.add('is-dentro'); }),
  });
  for (const p of raiz.querySelectorAll('[data-passos]')) {
    ScrollTrigger.create({ trigger: p, start: 'top 80%', once: true, onEnter: () => p.classList.add('is-dentro') });
  }
  document.addEventListener('focusin', (e) => {
    const r = e.target.closest?.('.revela, [data-entra], [data-passos]');
    if (r) r.classList.add('is-dentro');
    r?.querySelectorAll?.('[data-entra]').forEach((el) => el.classList.add('is-dentro'));
  });
}
