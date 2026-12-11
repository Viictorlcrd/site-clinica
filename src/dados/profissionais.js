// Corpo clínico. VAZIO de propósito: só entra profissional com dados e foto autorizados pela clínica e registro
// conferido no CRM. Lista vazia esconde a seção "Corpo clínico" da home e a escolha de profissional no agendamento.
//
// Formato:
// {
//   slug: 'nome-sobrenome',
//   nome: 'Dra. Nome Sobrenome',
//   formacao: 'Medicina pela Universidade X',
//   crm: '000000', uf: 'UF',
//   rqe: '00000',               // obrigatório ao anunciar especialidade (Resolução CFM vigente)
//   especialidades: ['clinico-geral'], // slugs de src/dados/especialidades.js, verificados
//   foto: 'img/equipe/nome-sobrenome.webp', // autorizada, 720 × 900
// }
export const PROFISSIONAIS = [];

export const profissionalPor = (slug) => PROFISSIONAIS.find((p) => p.slug === slug);
