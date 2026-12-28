// Dados compartilhados da clínica. Uma fonte só: o gerador (scripts/paginas.mjs) escreve as partes estáticas do HTML a
// partir daqui e os scripts das páginas também leem daqui.
//
// REGRA: nada inventado. O que a clínica ainda não confirmou fica '[preencher]' (ou lista vazia). Valores
// '[preencher]' nunca aparecem crus para o público: o site mostra "a confirmar" enquanto DEMO for true e esconde o
// campo quando DEMO for false. Listas vazias escondem a seção inteira.

export const PREENCHER = '[preencher]';
export const falta = (v) => v == null || v === '' || v === PREENCHER || (Array.isArray(v) && v.length === 0);

/** true enquanto o site for demonstração: aviso visível no topo, formulário não envia nada. */
export const DEMO = false;

export const CLINICA = {
  nome: 'Clínica Médica Santa Izabel',
  curto: 'Santa Izabel',
  slogan: 'Cuidar é o que nos move.',
  valores: ['Acolhimento', 'Proximidade', 'Confiança', 'Humanização'],
  // url pública (canonical, sitemap): só quando o domínio for definido
  url: 'https://santaizabelclinica.com.br', // informado pelo usuário em 2026-12-28
  // contato, endereço, horários e registros: informados pelo usuário em 2026-12-08
  contato: {
    telefone: '(99) 98132-0603', // exibição, ex.: '(00) 0000-0000'
    telefoneLink: '+5599981320603', // só dígitos com DDI, ex.: '+550000000000'
    whatsapp: '5599981320603', // (99) 98132-0603, informado pelo usuário em 2026-12-08. Só dígitos com DDI e DDD, ex.: '5511900000000'. É para onde o agendamento manda a mensagem
    email: 'clinicsantaizabel@gmail.com',
  },
  endereco: {
    linha: 'Vila Neteolândia', // a clínica fica numa vila, sem rua, número nem CEP (confirmado pelo usuário em 2026-12-11): quem localiza é o mapa
    bairro: PREENCHER,
    cidade: 'Novo Repartimento',
    uf: 'PA',
    cep: PREENCHER,
    mapa: PREENCHER, // link do mapa (opcional; com coordenadas, o site monta os links sozinho)
    // [latitude, longitude] do pino enviado pelo usuário em 2026-12-09 (4°45'33.9"S 50°29'11.8"W).
    // Com coordenadas, a seção de contato mostra o mapa e os botões "Como chegar" e "Abrir no Google Maps".
    coordenadas: [-4.759407, -50.486618],
  },
  // ex.: [['Segunda a sexta', '7h às 19h'], ['Sábado', '8h às 12h']]
  // confirmados pelo usuário em 2026-12-11: só sábado (16h às 18h) e domingo (8h às 12h)
  horarios: [['Sábado', '16h às 18h'], ['Domingo', '8h às 12h']],
  registros: {
    razaoSocial: 'I N MASSAGUE PEREZ CLINICA MEDICA',
    cnpj: '66.416.437/0001-19',
    responsavelTecnico: 'Isabel Nieves Massague Perez', // nome
    crmClinica: 'CRM-PA 22168', // pedido do usuário em 2026-12-09: o CRM da responsável técnica fica neste campo
  },
  redes: [], // ex.: [{ nome: 'Instagram', url: 'https://...' }]
  // agendamento: a página monta a mensagem e abre o WhatsApp da clínica (contato.whatsapp); sem número, não envia nada
  agendamento: {
    // mensagem curta dos links de WhatsApp fora do agendamento (contato)
    whatsappMensagem: 'Olá! Gostaria de solicitar uma consulta na Clínica Médica Santa Izabel.',
  },
  privacidade: {
    // encarregado de dados (LGPD): a própria responsável técnica, pelo e-mail da clínica (usuário, 2026-12-11)
    encarregado: 'Isabel Nieves Massagué Pérez',
    emailPrivacidade: 'clinicsantaizabel@gmail.com',
  },
};

// Crédito de quem fez o site, no pé do rodapé. url: o Instagram da loja; sem ela, o nome aparece sem link.
export const CREDITO = { nome: "Becker's Tech", url: 'https://www.instagram.com/beckers_tech/', logo: 'img/beckers-tech.png' };

// Convênios aceitos: lista vazia esconde a seção. Ex.: ['Convênio A', 'Convênio B']
export const CONVENIOS = [];

// Diferenciais: só afirmações que a clínica possa sustentar. Os valores da marca já estão em CLINICA.valores.
export const DIFERENCIAIS = [];

// Depoimentos: só com autorização escrita e revisão das regras do CFM. Lista vazia omite a seção.
export const DEPOIMENTOS = [];

// Perguntas frequentes: respostas administrativas, sem promessas. Revisar com a clínica antes de publicar.
export const FAQ = [
  {
    p: 'Como solicito uma consulta?',
    r: 'Escolha a consulta na página de agendamento, indique sua preferência de dia e período e informe nome e data de nascimento. No fim, o WhatsApp da clínica abre com a mensagem pronta: é só enviar, e a equipe responde por lá para combinar o horário.',
  },
  {
    p: 'A solicitação já garante o meu horário?',
    r: 'Não. A consulta só está marcada depois que a equipe confirmar o horário com você. Até lá, a solicitação fica pendente.',
  },
  {
    p: 'Preciso informar sintomas ou exames no formulário?',
    r: 'Não. Pedimos apenas o necessário para o agendamento: a consulta desejada, o nome e a data de nascimento. As informações de saúde ficam para a consulta.',
  },
  {
    p: 'O que levar no dia da consulta?',
    r: 'Um documento oficial com foto e, se tiver, a carteirinha do convênio, exames anteriores e a lista dos medicamentos que usa. A equipe pode orientar sobre algo específico na confirmação.',
  },
  {
    p: 'Quais convênios são aceitos?',
    r: 'A lista de convênios está sendo atualizada. Consulte a equipe da clínica antes de agendar para confirmar a cobertura do seu plano.',
  },
];
