// Gerador: lê src/config.js e src/dados/*.js e escreve
//   - especialidade/<slug>/index.html (uma página por especialidade, endereço que abre direto em qualquer hospedagem);
//   - src/sections/_*.html (trechos que dependem dos dados: lista de especialidades, FAQ, contato, rodapé, corpo
//     clínico, convênios, opções do formulário e aviso de demonstração).
// Roda sozinho antes do dev e do build (package.json: predev/prebuild). Uso manual: node scripts/paginas.mjs
// Nunca edite os arquivos gerados à mão: altere os dados ou este script.
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { CLINICA, CREDITO, CONVENIOS, FAQ, DEMO, falta } from '../src/config.js';
import { ESPECIALIDADES } from '../src/dados/especialidades.js';
import { PROFISSIONAIS } from '../src/dados/profissionais.js';

const R = '../../'; // da página da especialidade até a raiz do site
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n2 = (i) => String(i + 1).padStart(2, '0');
const total = String(ESPECIALIDADES.length).padStart(2, '0');
const AUTO = '<!-- gerado por scripts/paginas.mjs: não editar à mão -->\n';
const SETA = '<span class="botao__seta" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg></span>';
const icone = (id, cls = '') => `<svg class="ic${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
// valor ainda não confirmado: "a confirmar" na demonstração, nada em produção
const valor = (v) => (falta(v) ? (DEMO ? '<span class="a-confirmar">a confirmar</span>' : '') : esc(v));
const temContato = (v) => !falta(v) || DEMO;

const secao = (nome, html) => writeFileSync(`src/sections/_${nome}.html`, html ? AUTO + html + '\n' : AUTO);

// ---------- linha da lista de especialidades (home e "outras especialidades") ----------
export const linha = (e, i, raiz = '') => `<li class="esp-linha" data-entra>
  <a class="esp-linha__link" href="${raiz}especialidade/${e.slug}/" data-troca data-label="${esc(e.nome)}">
    <span class="esp-linha__num">${n2(i)}</span>
    <span class="esp-linha__ic">${icone(e.icone)}</span>
    <span class="esp-linha__texto">
      <span class="esp-linha__nome">${esc(e.nome)}</span>
      <span class="esp-linha__resumo">${esc(e.resumo)}</span>
    </span>
    <span class="esp-linha__seta" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg></span>
  </a>
</li>`;

secao('especialidades-lista', `<ol class="esp-lista" role="list">
${ESPECIALIDADES.map((e, i) => linha(e, i)).join('\n')}
</ol>`);

// ---------- opções do formulário de agendamento ----------
secao('opcoes-especialidades', ESPECIALIDADES.map((e) => `<label class="escolha">
  <input type="radio" name="especialidade" value="${e.slug}" required>
  <span class="escolha__caixa">${icone(e.icone, 'escolha__ic')}<span class="escolha__nome">${esc(e.nome)}${e.valor ? `<small class="escolha__valor">${esc(e.valor)}</small>` : ''}</span></span>
</label>`).join('\n'));

secao('opcoes-select', ESPECIALIDADES.map((e) => `<option value="${e.slug}">${esc(e.nome)}</option>`).join('\n'));

// ---------- FAQ ----------
secao('faq', FAQ.map((f, i) => `<details class="faq__item" data-entra>
  <summary class="faq__pergunta" id="faq-p${i + 1}"><span>${esc(f.p)}</span><span class="faq__mais" aria-hidden="true"></span></summary>
  <div class="faq__resposta" role="region" aria-labelledby="faq-p${i + 1}"><p>${esc(f.r)}</p></div>
</details>`).join('\n'));

// ---------- contato ----------
const end = CLINICA.endereco;
const enderecoTxt = [end.linha, end.bairro, [end.cidade, end.uf].filter((v) => !falta(v)).join(' / '), end.cep].filter((v) => !falta(v)).join(' · ');
const itens = [];
const c = CLINICA.contato;
if (temContato(c.telefone)) itens.push(['Telefone', falta(c.telefone) ? valor(c.telefone) : `<a href="tel:${esc(c.telefoneLink)}">${esc(c.telefone)}</a>`, 'u-fone']);
// número brasileiro para exibir: 5599981320603 → (99) 98132-0603
const foneBR = (n) => { const d = String(n).replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, ''); return d.length >= 10 ? `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}` : d; };
if (!falta(c.whatsapp)) itens.push(['WhatsApp', `<a href="https://wa.me/${esc(c.whatsapp)}?text=${encodeURIComponent(CLINICA.agendamento.whatsappMensagem)}" rel="noopener" target="_blank">${esc(foneBR(c.whatsapp))}</a>`, 'u-whats']);
if (temContato(c.email)) itens.push(['E-mail', falta(c.email) ? valor(c.email) : `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`, 'u-email']);
// mapa: com coordenadas, os links saem delas (sem parâmetros de rastreio do link compartilhado)
const coords = Array.isArray(end.coordenadas) && end.coordenadas.length === 2 ? end.coordenadas.join(',') : '';
const linkMapa = coords ? `https://www.google.com/maps/search/?api=1&query=${coords}` : (falta(end.mapa) ? '' : end.mapa);
const linkRota = coords ? `https://www.google.com/maps/dir/?api=1&destination=${coords}` : '';
const verMapa = coords ? ` <a class="link" href="#mapa-clinica">Ver no mapa</a>` : linkMapa ? ` <a class="link" href="${esc(linkMapa)}" rel="noopener" target="_blank">Ver no mapa</a>` : '';
if (enderecoTxt || DEMO) itens.push(['Endereço', enderecoTxt ? `${esc(enderecoTxt)}${verMapa}` : valor(''), 'u-local']);
const horas = CLINICA.horarios.length
  ? `<dl class="horarios">${CLINICA.horarios.map(([d, h]) => `<div><dt>${esc(d)}</dt><dd>${esc(h)}</dd></div>`).join('')}</dl>`
  : DEMO ? valor('') : '';
if (horas) itens.push(['Horários', horas, 'u-relogio']);
secao('contato-dados', `<ul class="contato__lista" role="list">
${itens.map(([k, v, ic]) => `  <li class="contato__item" data-entra>${icone(ic, 'contato__ic')}<div><p class="contato__rot">${k}</p><div class="contato__valor">${v}</div></div></li>`).join('\n')}
</ul>`);

// ---------- mapa (seção de contato): só com coordenadas ----------
// O iframe do Google Maps carrega só perto da tela (loading="lazy"); o aviso de privacidade menciona isso.
secao('mapa', coords ? `<figure class="wrap contato__mapa" id="mapa-clinica" data-entra>
  <figcaption class="mapa__cartao">
    ${icone('u-local', 'mapa__ic')}
    <div class="mapa__txt">
      <p class="mapa__nome">${esc(CLINICA.nome)}</p>
      ${enderecoTxt ? `<p class="mapa__end">${esc(enderecoTxt)}</p>` : ''}
    </div>
    <div class="mapa__acoes">
      <a class="botao botao--claro botao--p" href="${esc(linkRota)}" rel="noopener" target="_blank"><span class="botao__txt">Como chegar</span>${SETA}</a>
      <a class="link mapa__abrir" href="${esc(linkMapa)}" rel="noopener" target="_blank">Abrir no Google Maps</a>
    </div>
  </figcaption>
  <div class="mapa__quadro">
    <iframe src="https://maps.google.com/maps?q=${coords}&amp;z=15&amp;hl=pt-BR&amp;output=embed" title="Mapa com a localização da ${esc(CLINICA.nome)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>
    <!-- o mapa todo é um link: um toque abre a localização no Google Maps -->
    <a class="mapa__toque" href="${esc(linkMapa)}" rel="noopener" target="_blank" aria-label="Abrir a localização da clínica no Google Maps"><span class="mapa__selo" aria-hidden="true">${icone('u-local', 'mapa__selo-ic')}Abrir no Google Maps<svg viewBox="0 0 20 20"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg></span></a>
  </div>
</figure>` : '');

// ---------- rodapé: dados legais ----------
const reg = CLINICA.registros;
const legais = [
  ['Razão social', reg.razaoSocial],
  ['CNPJ', reg.cnpj],
  ['Responsável técnico', reg.responsavelTecnico],
  ['Registro no CRM', reg.crmClinica],
].filter(([, v]) => temContato(v));
const credito = `<img src="${esc(CREDITO.logo)}" width="147" height="93" alt="" loading="lazy" decoding="async">${esc(CREDITO.nome)}`;
secao('rodape-credito', `<p class="rodape__credito">Feito por: ${falta(CREDITO.url) ? `<span>${credito}</span>` : `<a href="${esc(CREDITO.url)}" rel="noopener" target="_blank" aria-label="${esc(CREDITO.nome)} no Instagram (abre em nova aba)">${credito}</a>`}</p>`);
secao('rodape-dados', `<dl class="rodape__legais">
${legais.map(([k, v]) => `  <div><dt>${k}</dt><dd>${valor(v)}</dd></div>`).join('\n')}
</dl>
${CLINICA.redes.length ? `<ul class="rodape__redes" role="list">${CLINICA.redes.map((r) => `<li><a href="${esc(r.url)}" rel="noopener" target="_blank">${esc(r.nome)}</a></li>`).join('')}</ul>` : ''}`);

// ---------- corpo clínico e convênios: só existem com dados ----------
const nomeEsp = (s) => ESPECIALIDADES.find((e) => e.slug === s)?.nome || s;
secao('corpo-clinico', PROFISSIONAIS.length ? `<section class="secao corpo" id="corpo-clinico" aria-labelledby="corpo-titulo">
  <div class="wrap">
    <p class="rotulo">Corpo clínico</p>
    <h2 class="titulo" id="corpo-titulo" data-revela>Quem cuida de você</h2>
    <ul class="corpo__grade" role="list">
${PROFISSIONAIS.map((p) => `      <li class="card card--pessoa" data-entra>
        <img class="card__foto" src="${esc(p.foto)}" alt="${esc(p.nome)}" width="720" height="900" loading="lazy" decoding="async">
        <h3 class="card__nome">${esc(p.nome)}</h3>
        <p class="card__meta">${p.especialidades.map(nomeEsp).map(esc).join(' · ')}</p>
        <p class="card__reg">CRM ${esc(p.crm)}/${esc(p.uf)}${p.rqe ? ` · RQE ${esc(p.rqe)}` : ''}</p>
      </li>`).join('\n')}
    </ul>
  </div>
</section>` : '');

secao('convenios', CONVENIOS.length ? `<section class="secao convenios" id="convenios" aria-labelledby="conv-titulo">
  <div class="wrap">
    <p class="rotulo">Convênios</p>
    <h2 class="titulo" id="conv-titulo" data-revela>Convênios atendidos</h2>
    <ul class="convenios__lista" role="list">${CONVENIOS.map((v) => `<li class="pilula" data-entra>${esc(v)}</li>`).join('')}</ul>
    <p class="nota">Confirme a cobertura do seu plano com a equipe antes da consulta.</p>
  </div>
</section>` : '');

// ---------- aviso de demonstração ----------
secao('aviso-demo', DEMO ? `<div class="aviso-demo" role="note">
  <p><strong>Versão de demonstração.</strong> <span class="aviso-demo__longo">Os textos ainda serão revisados pela clínica. </span>${falta(CLINICA.contato.whatsapp) ? 'O agendamento ainda não está ligado ao WhatsApp da clínica.' : 'O agendamento abre o WhatsApp da clínica: o horário só vale depois da confirmação.'}</p>
</div>` : '');

// ---------- páginas de especialidade ----------
const cabeca = ({ titulo, desc, raiz }) => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#f4f5f7">
  <meta name="raiz" content="${raiz}">${DEMO ? '\n  <meta name="robots" content="noindex">' : ''}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${AUTO.trim()}
  <script>
    (function () {
      var d = document.documentElement, q = new URLSearchParams(location.search);
      d.classList.add('js');
      if (q.has('pronto')) d.classList.add('pronto');
      try { if (sessionStorage.getItem('csi-passagem')) { d.classList.add('chegando'); sessionStorage.removeItem('csi-passagem'); } } catch (e) {}
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('reduzido');
      if (matchMedia('(hover: none)').matches) d.classList.add('toque');
      setTimeout(function () { if (!window.__csiViva) d.classList.remove('js', 'chegando'); }, 4000);
    })();
  </script>
  <style>
    html { background: #f4f5f7; color: #17343a; }
    html.chegando { background: #00343d; }
    body { margin: 0; }
    html:not(.assentou) *, html:not(.assentou) *::before, html:not(.assentou) *::after { transition: none !important; }
  </style>
  <link rel="stylesheet" href="/src/styles/especialidade-site.css">
</head>`;

const pagina = (e, i) => {
  const outras = ESPECIALIDADES.map((o, j) => [o, j]).filter(([o]) => o !== e);
  const profs = PROFISSIONAIS.filter((p) => e.profissionais.includes(p.slug));
  return `${cabeca({ titulo: `${e.nome} · ${CLINICA.nome}`, desc: `${e.resumo} Solicite sua consulta (${e.nome.toLowerCase()}) na ${CLINICA.nome}.`, raiz: R })}
<body class="pag-esp">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <!-- @secao icones -->
  <!-- @secao _aviso-demo -->
  <!-- @secao topo -->

  <main id="conteudo">
    <section class="esp-hero" aria-labelledby="esp-titulo">
      <div class="wrap esp-hero__grade">
        <div class="esp-hero__texto">
          <nav class="migalha" aria-label="Você está em" data-entra>
            <a href="${R}index.html" data-troca data-label="${esc(CLINICA.curto)}">Início</a><span aria-hidden="true">/</span>
            <a href="${R}index.html#especialidades" data-troca data-label="Consultas">Consultas</a><span aria-hidden="true">/</span>
            <span aria-current="page">${esc(e.nome)}</span>
          </nav>
          <p class="rotulo" data-entra>Consulta · ${n2(i)}/${total}</p>
          <h1 class="esp-hero__titulo" id="esp-titulo" data-revela>${esc(e.nome)}</h1>
          <p class="esp-hero__resumo" data-entra>${esc(e.resumo)}</p>
          <div class="acoes" data-entra>
            <a class="botao" href="${R}agendamento.html?especialidade=${e.slug}" data-troca data-label="Agendamento" data-agendar="${e.slug}"><span class="botao__txt">Solicitar consulta</span>${SETA}</a>
            <a class="botao botao--linha" href="#sobre-esp"><span class="botao__txt">Saiba mais</span></a>
          </div>
        </div>
${e.arte ? `        <figure class="esp-hero__arte esp-hero__arte--img" data-entra>
          <img src="${R}${e.arte.src}" width="${e.arte.largura}" height="${e.arte.altura}" alt="${esc(e.arte.alt)}" decoding="async" fetchpriority="high">
        </figure>` : `        <div class="esp-hero__arte" aria-hidden="true" data-arte>
          <span class="arte__arco"></span>
          <span class="arte__bolha arte__bolha--a" data-prof="-6"></span>
          <span class="arte__bolha arte__bolha--b" data-prof="8"></span>
          ${icone(e.icone, 'esp-hero__ic')}
        </div>`}
      </div>
${e.foto ? `      <figure class="wrap esp-foto" data-entra>
        <div class="esp-foto__quadro"><img src="${R}${e.foto.src}" width="${e.foto.largura}" height="${e.foto.altura}" alt="${esc(e.foto.alt)}"${e.foto.posicao ? ` style="object-position: ${esc(e.foto.posicao)}"` : ''} decoding="async" loading="lazy" data-prof="-5"></div>
      </figure>
` : ''}    </section>

    <section class="secao esp-corpo" id="sobre-esp" aria-labelledby="sobre-esp-titulo">
      <div class="wrap esp-corpo__grade">
        <div class="esp-corpo__texto">
          <h2 class="titulo titulo--m" id="sobre-esp-titulo" data-revela>Como funciona a consulta</h2>
${e.descricao.map((p) => `          <p data-entra>${esc(p)}</p>`).join('\n')}
        </div>
        <aside class="esp-corpo__lado" aria-label="Na clínica">
          <div class="painel-info" data-entra>
            <h3 class="painel-info__titulo">O que inclui</h3>
            <ul class="lista-check" role="list">
${e.servicos.map((s) => `              <li>${icone('u-check')}<span>${esc(s)}</span></li>`).join('\n')}
            </ul>
${profs.length ? `            <h3 class="painel-info__titulo">Profissionais</h3>
            <ul class="lista-prof" role="list">${profs.map((p) => `<li><strong>${esc(p.nome)}</strong><span>CRM ${esc(p.crm)}/${esc(p.uf)}${p.rqe ? ` · RQE ${esc(p.rqe)}` : ''}</span></li>`).join('')}</ul>` : ''}
            <a class="botao botao--cheio" href="${R}agendamento.html?especialidade=${e.slug}" data-troca data-label="Agendamento"><span class="botao__txt">Solicitar consulta</span>${SETA}</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="secao outras" aria-labelledby="outras-titulo">
      <div class="wrap">
        <p class="rotulo">Continue explorando</p>
        <h2 class="titulo titulo--m" id="outras-titulo" data-revela>${outras.length > 1 ? 'Outras consultas' : 'Conheça também'}</h2>
        <ol class="esp-lista" role="list">
${outras.map(([o, j]) => linha(o, j, R)).join('\n')}
        </ol>
      </div>
    </section>

    <!-- @secao contato -->
  </main>

  <!-- @secao rodape -->
  <!-- @secao passagem -->

  <script type="module" src="/src/especialidade.js"></script>
</body>
</html>
`;
};

rmSync('especialidade', { recursive: true, force: true });
for (const [i, e] of ESPECIALIDADES.entries()) {
  mkdirSync(`especialidade/${e.slug}`, { recursive: true });
  writeFileSync(`especialidade/${e.slug}/index.html`, pagina(e, i));
}

// robots e sitemap: sitemap só com domínio definido; demonstração não é indexada
const url = falta(CLINICA.url) ? '' : CLINICA.url.replace(/\/$/, '');
writeFileSync('public/robots.txt', DEMO ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`);
if (url) {
  const urls = ['', 'privacidade.html', // agendamento.html fica fora: é noindex
    ...ESPECIALIDADES.map((e) => `especialidade/${e.slug}/`)];
  writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
}

console.log(`${ESPECIALIDADES.length} páginas em especialidade/ · seções geradas em src/sections/_*.html${DEMO ? ' · modo demonstração' : ''}`);
