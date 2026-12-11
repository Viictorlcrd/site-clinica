// Caminhos entre páginas: a home, o agendamento e a privacidade ficam na raiz; as especialidades, duas pastas abaixo
// (<meta name="raiz" content="../../">). consertaLinks() aponta para a home os links de seção (#contato…) que não
// existem na página atual. Os caminhos de arquivo das seções incluídas, quem acerta é o vite.config.js.
export const raiz = () => document.querySelector('meta[name="raiz"]')?.content || '';

export function consertaLinks() {
  const r = raiz();
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const h = a.getAttribute('href');
    if (h.length > 1 && !document.getElementById(h.slice(1))) {
      a.setAttribute('href', `${r}index.html${h}`);
      a.dataset.troca = '';
      a.dataset.label ||= 'Santa Izabel';
    }
  }
}

/** ano atual no rodapé */
export function ano() {
  for (const el of document.querySelectorAll('[data-ano]')) el.textContent = String(new Date().getFullYear());
}
