// Painel lateral de agendamento: <dialog> nativo (foco preso, Esc fecha, foco volta a quem abriu). Os botões
// [data-abre-painel] são links para agendamento.html: sem JS (ou sem <dialog>), viram a página completa.
// Escolhida a especialidade, segue para a página de solicitação já com ela marcada.
import { gsap, REDUZIDO } from './ease.js';
import { trava, solta } from './rolagem.js';
import { passar } from './passagem.js';

export function painelAgendamento() {
  const d = document.querySelector('[data-painel]');
  if (!d || typeof d.showModal !== 'function') return;
  const caixa = d.querySelector('.painel__caixa');
  const form = d.querySelector('[data-painel-form]');
  let quem = null, fechando = false;

  const abre = (origem) => {
    quem = origem;
    d.showModal();
    trava();
    requestAnimationFrame(() => d.classList.add('is-aberto'));
    if (!REDUZIDO) gsap.fromTo(caixa, { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: 'n-out' });
    form.querySelector('select')?.focus();
  };
  const fecha = () => {
    if (fechando || !d.open) return;
    fechando = true;
    d.classList.remove('is-aberto');
    const fim = () => { d.close(); solta(); fechando = false; gsap.set(caixa, { clearProps: 'all' }); quem?.focus(); };
    if (REDUZIDO) fim(); else gsap.to(caixa, { xPercent: 100, duration: 0.42, ease: 'n-in', onComplete: fim });
  };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-abre-painel]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    e.stopPropagation();
    abre(a);
  }, true);
  d.addEventListener('cancel', (e) => { e.preventDefault(); fecha(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); fecha(); } });
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-fecha-painel]')) fecha(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const sel = form.querySelector('select');
    if (!sel.value) { sel.setAttribute('aria-invalid', 'true'); sel.focus(); return; }
    const url = new URL(form.getAttribute('action'), location.href);
    url.searchParams.set('especialidade', sel.value);
    const r = form.querySelector('button').getBoundingClientRect();
    passar(url.href, 'Agendamento', r.left + r.width / 2, r.top + r.height / 2);
  });
  form.querySelector('select').addEventListener('change', (e) => e.target.removeAttribute('aria-invalid'));
}
