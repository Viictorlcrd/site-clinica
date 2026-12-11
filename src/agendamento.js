// Página de agendamento: fluxo em quatro etapas (consulta → preferência → seus dados → revisão), validação com
// mensagens acessíveis e foco gerenciado entre etapas. No fim, abre o WhatsApp da clínica com a mensagem pronta
// (wa.me): quem envia é a própria pessoa, no app dela. O site não guarda nada (sem storage, sem servidor).
// Sem número configurado (CLINICA.contato.whatsapp), mostra a mensagem e diz que o envio ainda não está ligado.
import { gsap, REDUZIDO } from './motion/ease.js';
import { revelacoes } from './motion/revela.js';
import { passagem } from './motion/passagem.js';
import { topo } from './motion/topo.js';
import { CLINICA, falta } from './config.js';
import { ESPECIALIDADES, especialidadePor } from './dados/especialidades.js';
import './motion/rolando.js';

const html = document.documentElement;
window.__csiViva = true;
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));
topo({ lenis: null });
revelacoes();
passagem();

const form = document.querySelector('[data-form]');
const etapas = [...form.querySelectorAll('[data-etapa]')];
const progresso = [...document.querySelectorAll('[data-progresso] li')];
const voltar = form.querySelector('[data-voltar]');
const avancarTxt = form.querySelector('[data-avancar-txt]');
const anuncio = form.querySelector('[data-anuncio]');
const resultado = document.querySelector('[data-resultado]');
const campo = (n) => form.elements[n];
const WHATS = CLINICA.contato.whatsapp;
const temWhats = !falta(WHATS);
let atual = 0;

const PERIODOS = { manha: 'Manhã', tarde: 'Tarde', indiferente: 'Sem preferência' };
const hoje = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
campo('aPartirDe').min = hoje();

// ---------- validação ----------
const erro = (id, msg, el) => {
  const p = document.getElementById(`erro-${id}`);
  p.textContent = msg || '';
  const alvos = el ? (el instanceof RadioNodeList ? [...el] : [el]) : [];
  alvos.forEach((a) => (msg ? a.setAttribute('aria-invalid', 'true') : a.removeAttribute('aria-invalid')));
  return !msg;
};
const digitos = (s) => s.replace(/\D/g, '');

// data de nascimento dd/mm/aaaa → mensagem de erro ('' quando está certa)
function confereNascimento(v) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  if (!m) return 'Informe a data no formato dd/mm/aaaa.';
  const [, d, mes, a] = m.map(Number);
  const dt = new Date(a, mes - 1, d);
  if (dt.getFullYear() !== a || dt.getMonth() !== mes - 1 || dt.getDate() !== d) return 'Essa data não existe. Confira o dia e o mês.';
  if (dt > new Date()) return 'A data de nascimento não pode ser no futuro.';
  if (a < new Date().getFullYear() - 120) return 'Confira o ano de nascimento.';
  return '';
}

const regras = {
  1: () => erro('especialidade', campo('especialidade').value ? '' : 'Escolha uma consulta para continuar.'),
  2: () => {
    const a = erro('periodo', campo('periodo').value ? '' : 'Escolha um período.');
    const d = campo('aPartirDe').value;
    const b = erro('data', d && d < hoje() ? 'Escolha uma data a partir de hoje.' : '', campo('aPartirDe'));
    return a && b;
  },
  3: () => {
    const nome = campo('nome').value.trim();
    const a = erro('nome', nome.length < 3 || !nome.includes(' ') ? 'Informe o nome completo.' : '', campo('nome'));
    const b = erro('nascimento', confereNascimento(campo('nascimento').value), campo('nascimento'));
    const c = erro('ciencia', campo('ciencia').checked ? '' : 'Confirme que leu o aviso de privacidade.', campo('ciencia'));
    return a && b && c;
  },
  4: () => true,
};
const primeiroInvalido = (fs) => fs.querySelector('[aria-invalid="true"]') || fs.querySelector('.campo__erro:not(:empty)')?.closest('fieldset, .campo')?.querySelector('input');

// limpa o erro assim que a pessoa corrige
form.addEventListener('change', (e) => {
  const n = e.target.name;
  if (n === 'especialidade') erro('especialidade', '');
  if (n === 'periodo') erro('periodo', '');
  if (n === 'ciencia' && e.target.checked) erro('ciencia', '', e.target);
});
form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') && e.target.name === 'nome') erro('nome', '', e.target); });

// máscara da data de nascimento: dd/mm/aaaa
campo('nascimento').addEventListener('input', (e) => {
  const d = digitos(e.target.value).slice(0, 8);
  e.target.value = [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
  if (e.target.getAttribute('aria-invalid') && !confereNascimento(e.target.value)) erro('nascimento', '', e.target);
});

// ---------- revisão e mensagem ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dataBR = (iso) => (iso ? iso.split('-').reverse().join('/') : 'O quanto antes');
function dados() {
  const esp = especialidadePor(campo('especialidade').value);
  return {
    consulta: esp ? esp.nome : '', // o valor aparece só na escolha da consulta (etapa 1)
    periodo: PERIODOS[campo('periodo').value],
    aPartirDe: dataBR(campo('aPartirDe').value),
    nome: campo('nome').value.trim().replace(/\s+/g, ' '),
    nascimento: campo('nascimento').value,
  };
}
function mensagem(d = dados()) {
  return [
    `Olá! Gostaria de agendar uma consulta na ${CLINICA.nome}.`,
    '',
    `*Consulta:* ${d.consulta}`,
    `*Período:* ${d.periodo}`,
    `*A partir de:* ${d.aPartirDe}`,
    `*Nome:* ${d.nome}`,
    `*Data de nascimento:* ${d.nascimento}`,
    '',
    'Aguardo a confirmação do horário. Obrigado(a)!',
  ].join('\n');
}
const linkWhats = () => `https://wa.me/${digitos(WHATS)}?text=${encodeURIComponent(mensagem())}`;

function montaRevisao() {
  const d = dados();
  const linhas = [
    ['Consulta', d.consulta, 1],
    ['Período', d.periodo, 2],
    ['A partir de', d.aPartirDe, 2],
    ['Nome', d.nome, 3],
    ['Nascimento', d.nascimento, 3],
  ];
  form.querySelector('[data-revisao]').innerHTML = linhas.map(([k, v, e]) =>
    `<div><dt>${k}</dt><dd>${esc(v || '')}</dd><button type="button" class="link revisao__editar" data-ir="${e - 1}">Alterar<span class="sr"> ${k.toLowerCase()}</span></button></div>`).join('');
  // a mensagem como ela vai chegar: *negrito* do WhatsApp vira <strong>
  form.querySelector('[data-mensagem]').innerHTML = esc(mensagem(d)).replace(/\*([^*\n]+)\*/g, '<strong>$1</strong>');
}
form.querySelector('[data-revisao]').addEventListener('click', (e) => { const b = e.target.closest('[data-ir]'); if (b) vai(Number(b.dataset.ir)); });

// ---------- troca de etapa ----------
function marcaProgresso() {
  progresso.forEach((li, i) => {
    li.classList.toggle('is-atual', i === atual);
    li.classList.toggle('is-feito', i < atual);
    if (i === atual) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  voltar.hidden = atual === 0;
  avancarTxt.textContent = atual === etapas.length - 1 ? 'Enviar pelo WhatsApp' : 'Continuar';
}
function vai(n, { foco = true } = {}) {
  if (n === atual) return;
  const de = etapas[atual], para = etapas[n];
  const dir = n > atual ? 1 : -1;
  atual = n;
  if (n === etapas.length - 1) montaRevisao();
  marcaProgresso();
  const mostra = () => {
    de.hidden = true;
    para.hidden = false;
    if (foco) para.querySelector('.etapa__titulo').focus({ preventScroll: true });
    anuncio.textContent = `Etapa ${n + 1} de ${etapas.length}: ${para.querySelector('legend').textContent}`;
    const topoForm = document.querySelector('[data-progresso]').getBoundingClientRect().top;
    if (topoForm < 0) scrollTo({ top: scrollY + topoForm - 100, behavior: REDUZIDO ? 'instant' : 'smooth' });
    if (!REDUZIDO) gsap.fromTo(para, { opacity: 0, x: 28 * dir }, { opacity: 1, x: 0, duration: 0.55, ease: 'n-out', clearProps: 'all' });
  };
  if (REDUZIDO) mostra();
  else gsap.to(de, { opacity: 0, x: -20 * dir, duration: 0.22, ease: 'n-in', onComplete: () => { gsap.set(de, { clearProps: 'all' }); mostra(); } });
}

voltar.addEventListener('click', () => vai(atual - 1));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!regras[atual + 1]()) {
    const alvo = primeiroInvalido(etapas[atual]);
    alvo?.focus();
    return;
  }
  if (atual < etapas.length - 1) { vai(atual + 1); return; }
  if (form.elements.site.value) return; // robô
  envia();
});

// ---------- envio pelo WhatsApp ----------
const SETA = '<span class="botao__seta" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg></span>';
function mostraResultado(tipo, rotulo, titulo, texto, acoes) {
  resultado.className = `ag__resultado ag__resultado--${tipo}`;
  resultado.setAttribute('role', 'status');
  resultado.innerHTML = `<p class="rotulo">${rotulo}</p>
    <h2 class="ag__res-titulo">${titulo}</h2><p>${texto}</p><div class="acoes">${acoes}</div>`;
  resultado.hidden = false;
  resultado.focus();
  if (!REDUZIDO) gsap.from(resultado, { opacity: 0, y: 24, duration: 0.6, ease: 'n-out', clearProps: 'all' });
}

function envia() {
  const inicio = `<a class="botao botao--linha" href="index.html" data-troca data-label="Santa Izabel"><span class="botao__txt">Voltar ao início</span></a>`;
  const revisar = '<button class="botao botao--linha" type="button" data-refazer><span class="botao__txt">Revisar a solicitação</span></button>';
  form.hidden = true;
  if (!temWhats) {
    mostraResultado('demo', 'Demonstração', 'O WhatsApp da clínica ainda não foi configurado.',
      'Quando o número estiver no site, este botão abre o WhatsApp com a mensagem da revisão pronta para enviar. Por enquanto, nada foi enviado.',
      `${revisar}${inicio}`);
    return;
  }
  const url = linkWhats();
  // aberto no clique (gesto da pessoa), numa aba nova; se o navegador bloquear, o botão abaixo faz o mesmo
  window.open(url, '_blank', 'noopener');
  mostraResultado('recebida', 'Quase lá', 'Agora é só enviar no WhatsApp.',
    'O WhatsApp abriu com a sua solicitação pronta. Toque em <strong>enviar</strong> por lá. A equipe responde na mesma conversa para confirmar o horário. A consulta só está marcada depois dessa confirmação.',
    `<a class="botao" href="${esc(url)}" target="_blank" rel="noopener"><span class="botao__txt">Abrir o WhatsApp de novo</span>${SETA}</a>${revisar}${inicio}`);
}
resultado.addEventListener('click', (e) => {
  if (!e.target.closest('[data-refazer]')) return;
  resultado.hidden = true;
  form.hidden = false;
  etapas[atual].querySelector('.etapa__titulo').focus();
});

// ---------- consulta vinda do link (?especialidade=slug): já marcada, começa na preferência ----------
const pedida = new URLSearchParams(location.search).get('especialidade');
if (pedida && ESPECIALIDADES.some((e) => e.slug === pedida)) {
  const r = form.querySelector(`input[name="especialidade"][value="${pedida}"]`);
  if (r) { r.checked = true; etapas[0].hidden = true; etapas[1].hidden = false; atual = 1; marcaProgresso(); }
}
marcaProgresso();
