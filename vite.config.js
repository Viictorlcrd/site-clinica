import { defineConfig } from 'vite';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { CLINICA, falta } from './src/config.js';

// Uma seção por arquivo: <!-- @secao hero --> vira o conteúdo de src/sections/hero.html (vale dentro das próprias
// seções). <!-- @svg logo classe --> põe o public/logo.svg inline, pintado pela cor do CSS, sem esperar o JS.
// Seções que começam com "_" são geradas por scripts/paginas.mjs a partir dos dados (não editar à mão).
const SECAO = /<!--\s*@secao\s+([\w-]+)\s*-->/g;
const SVG = /<!--\s*@svg\s+([\w-]+)(?:\s+([\w-]+))?\s*-->/g;
const raizProjeto = import.meta.dirname;
const ler = (p) => readFileSync(resolve(raizProjeto, p), 'utf8');

// Páginas em subpastas (especialidade/<slug>/index.html): os caminhos relativos das seções incluídas ganham o caminho
// até a raiz. As âncoras (#contato) que não existem na página, quem acerta é motion/paginas.js.
const RELATIVO = /(\s(?:src|href|srcset)=")(?![a-z][\w+.-]*:|\/|#|\.\.?\/)([^"]+")/g;
const raizDe = (arquivo) => {
  const r = arquivo ? relative(dirname(arquivo), raizProjeto).split('\\').join('/') : '';
  return r ? `${r}/` : '';
};
const inclui = (html, raiz = '') =>
  html
    .replace(SECAO, (_, nome) => {
      const caminho = `src/sections/${nome}.html`;
      if (!existsSync(resolve(raizProjeto, caminho))) return '';
      const secao = inclui(ler(caminho), raiz);
      return raiz ? secao.replace(RELATIVO, `$1${raiz}$2`) : secao;
    })
    .replace(SVG, (_, nome, classe) => {
      const svg = ler(`public/${nome}.svg`).trim();
      return classe
        ? svg.replace('<svg ', `<svg class="${classe}" aria-hidden="true" focusable="false" `).replace(/ role="img" aria-label="[^"]*"/, '')
        : svg;
    });

const secoes = () => ({
  name: 'secoes',
  transformIndexHtml: { order: 'pre', handler: (html, ctx) => inclui(html, raizDe(ctx.filename)) },
  handleHotUpdate({ file, server }) {
    if ((file.includes('/src/sections/') && file.endsWith('.html')) || file.endsWith('.svg')) server.ws.send({ type: 'full-reload' });
  },
});

// Prévia de link (WhatsApp, Instagram, Facebook): toda página ganha as tags Open Graph a partir do próprio <title> e
// da description, com a imagem public/img/compartilhar.jpg (1200 × 630). O WhatsApp só lê imagem com endereço
// completo: enquanto CLINICA.url não tiver o domínio, o caminho fica relativo e a prévia sai sem a foto.
const IMAGEM_PREVIA = { src: 'img/compartilhar.jpg', largura: 1200, altura: 630, alt: 'Clínica Médica Santa Izabel: “Cuidar é o que nos move.” Ao lado, o consultório da clínica.' };
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const compartilhar = () => ({
  name: 'compartilhar',
  transformIndexHtml: {
    order: 'post',
    handler: (html, ctx) => {
      if (html.includes('property="og:image"')) return html;
      const meta = (re) => (html.match(re)?.[1] ?? '').trim();
      const titulo = meta(/<title>([^<]*)<\/title>/);
      const desc = meta(/<meta name="description" content="([^"]*)"/);
      const dominio = falta(CLINICA.url) ? '' : CLINICA.url.replace(/\/$/, '');
      const caminho = (ctx.path || '/').replace(/^\//, '').replace(/index\.html$/, '');
      const img = dominio ? `${dominio}/${IMAGEM_PREVIA.src}` : `${raizDe(ctx.filename)}${IMAGEM_PREVIA.src}`;
      const tags = [
        ['og:type', 'website'],
        ['og:locale', 'pt_BR'],
        ['og:site_name', CLINICA.nome],
        ['og:title', titulo],
        ['og:description', desc],
        ...(dominio ? [['og:url', `${dominio}/${caminho}`]] : []),
        ['og:image', img],
        ['og:image:type', 'image/jpeg'],
        ['og:image:width', String(IMAGEM_PREVIA.largura)],
        ['og:image:height', String(IMAGEM_PREVIA.altura)],
        ['og:image:alt', IMAGEM_PREVIA.alt],
      ].map(([p, v]) => `<meta property="${p}" content="${attr(v)}">`);
      tags.push('<meta name="twitter:card" content="summary_large_image">');
      if (dominio) tags.push(`<link rel="canonical" href="${dominio}/${caminho}">`);
      return html.replace(/\s*<meta property="og:[^>]*>/g, '').replace('</title>', `</title>\n  ${tags.join('\n  ')}`);
    },
  },
});

const pasta = (nome) => (existsSync(resolve(raizProjeto, nome)) ? readdirSync(resolve(raizProjeto, nome)) : []);

export default defineConfig({
  plugins: [secoes(), compartilhar()],
  // base relativa: o dist/ abre em qualquer pasta da hospedagem, não só na raiz do domínio
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        index: resolve(raizProjeto, 'index.html'),
        agendamento: resolve(raizProjeto, 'agendamento.html'),
        privacidade: resolve(raizProjeto, 'privacidade.html'),
        // uma página por especialidade, geradas por scripts/paginas.mjs
        ...Object.fromEntries(pasta('especialidade').map((s) => [`especialidade-${s}`, resolve(raizProjeto, `especialidade/${s}/index.html`)])),
      },
    },
  },
});
