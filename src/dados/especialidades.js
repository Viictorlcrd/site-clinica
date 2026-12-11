// Consultas oferecidas pela clínica (textos enviados pela clínica em 2026-12-08, adaptados para o site).
// O nome do arquivo e o caminho das páginas (especialidade/<slug>/) ficaram como estavam; no site, o rótulo é "Consultas".
// Os textos são informativos: não prometem resultado, cura ou diagnóstico. Revisar com a clínica antes de publicar.
// slug: endereço da página e valor no formulário. Não mude um slug publicado sem redirecionar.
// icone: id do <symbol> em src/sections/icones.html.
// valor: preço da consulta como a clínica informou ('' esconde). Aparece só na escolha da consulta, no agendamento.
// arte: opcional. Imagem já recortada em arco, com fundo transparente (WebP), que entra no lugar do arco com o ícone,
//   ao lado do título. Largura/altura reais e alt descritivo.
// foto: opcional. Arquivo em public/ (WebP), com largura/altura reais e alt descritivo. Entra em faixa larga logo abaixo do topo da página.
//   posicao (opcional): o object-position do recorte, ex.: '50% 82%' para mostrar a parte de baixo de uma foto vertical.
// profissionais: slugs de src/dados/profissionais.js (vazio até haver dados autorizados).

export const ESPECIALIDADES = [
  {
    slug: 'clinico-geral',
    nome: 'Clínico geral',
    icone: 'e-clinica',
    arte: { src: 'img/clinico-geral.webp', largura: 1316, altura: 1195,
      alt: 'Médica de jaleco branco e estetoscópio fazendo anotações numa prancheta, à mesa, diante das mãos de um paciente.' },
    resumo: 'Escuta atenta e atendimento humanizado para cuidar da sua saúde como um todo.',
    descricao: [
      'Cuidar da sua saúde começa com uma escuta atenta. Na consulta com o clínico geral, avaliamos o seu histórico e as suas queixas, investigamos os sintomas e olhamos para o seu estado geral de saúde.',
      'Quando indicado, solicitamos exames laboratoriais e complementares e montamos um plano de cuidados individualizado, com orientações de prevenção e, se necessário, prescrição de medicamentos.',
      'Nosso diferencial é um atendimento acolhedor e individualizado, com tempo para esclarecer dúvidas e foco na promoção da saúde e na qualidade de vida.',
    ],
    servicos: [
      'Avaliação do histórico de saúde e das queixas',
      'Anamnese detalhada e exame físico, conforme a necessidade',
      'Investigação de sintomas e do estado geral de saúde',
      'Solicitação de exames, quando indicados',
      'Orientações preventivas e plano de cuidados individualizado',
      'Prescrição de medicamentos, quando necessária',
    ],
    valor: 'R$ 300,00',
    profissionais: [],
  },
  {
    slug: 'biorressonancia',
    nome: 'Biorressonância quântica',
    icone: 'e-bio',
    arte: { src: 'img/biorressonancia-arte.webp', largura: 1293, altura: 1216,
      alt: 'Paciente relaxada numa poltrona clara, de olhos fechados e com fones de ouvido, ao lado do aparelho de biorressonância com a silhueta do corpo na tela.' },
    resumo: 'Um olhar integrativo e personalizado sobre o seu bem-estar físico e emocional.',
    descricao: [
      'Na consulta, um dispositivo com sensores capta frequências do organismo, usado por seus proponentes para uma leitura energética. O atendimento é confortável, indolor e não invasivo.',
      'A abordagem é individualizada, com orientações de acordo com as necessidades apresentadas. Quando apropriado, o profissional pode recomendar cuidados complementares, como nutrição, fitoterapia e outros recursos naturais.',
      'A indicação de medicamentos ou suplementos depende da necessidade e da avaliação profissional de cada caso.',
    ],
    servicos: [
      'Leitura com dispositivo de sensores, indolor e não invasiva',
      'Abordagem individualizada para o bem-estar físico e emocional',
      'Orientações personalizadas',
      'Indicação de cuidados complementares, quando apropriados',
    ],
    valor: 'R$ 200,00',
    profissionais: [],
  },
];

export const especialidadePor = (slug) => ESPECIALIDADES.find((e) => e.slug === slug);
