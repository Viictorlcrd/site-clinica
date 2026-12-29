# Pendências para publicar e decisões tomadas

## Decisões assumidas sem orientação do usuário (revisar)

1. **Modo demonstração desligado em 2026-12-11** (`DEMO = false` em `src/config.js`), a pedido do usuário, para publicar. Saíram a faixa de demonstração e o `noindex` da home, das consultas e da privacidade; o `robots.txt` libera o site. O agendamento continua com `noindex`, de propósito.
2. **Nome com Z**: "Santa Izabel", como no AGENTS.md (a pasta do projeto usa "Isabel").
3. **Duas consultas enviadas pela clínica (2026-12-08)**: Clínico geral (R$ 300,00) e Biorressonância quântica (R$ 200,00). Os textos vieram da mensagem da clínica, sem os emojis e com o tom do site. No site, o rótulo passou de "Especialidades" para "Consultas", porque biorressonância não é especialidade médica. Os endereços continuam `especialidade/<slug>/`. A página da biorressonância traz uma nota dizendo que é uma prática integrativa sem reconhecimento científico como diagnóstico e que não substitui a consulta médica. **Revisar com a clínica:**
   - **Biorressonância numa clínica médica:** o usuário decidiu mantê-la no site (2026-12-08), com a nota de que não tem reconhecimento científico. Fica o alerta para a revisão final: pelo que conheço, o CFM não reconhece a biorressonância como procedimento médico. Se ela for feita por médico ou anunciada junto da marca "Clínica Médica", convém consultar o CRM ou um advogado da área antes de publicar. Também é preciso saber quem a realiza (médico ou outro profissional, e com qual registro).
   - **Preços no site:** por decisão do usuário, o valor aparece **só na escolha da consulta**, no agendamento. Não aparece na home, nas páginas das consultas, na revisão nem na mensagem do WhatsApp. Vale conferir se isso está de acordo com as regras de publicidade médica vigentes. Para esconder um preço, deixe `valor: ''` em `src/dados/especialidades.js`.
4. **Seções omitidas por falta de dados**: corpo clínico, convênios, números, estrutura e depoimentos. As duas primeiras aparecem sozinhas quando houver dados em `src/dados/profissionais.js` e em `CONVENIOS`.
5. **Sem fotografias**: o hero e as páginas de especialidade usam composição gráfica (arcos, a curva do símbolo e o pulso).
6. **Símbolo oficial** vetorizado da imagem do logo enviado em 2026-12-08, porque o PDF não tinha vetor (detalhes em `arquivos/receitas/LEIA.md`). O nome "Clínica Médica / Santa Izabel" ao lado do símbolo continua em texto Poppins, que é parecida com a letra do logo, mas não é a mesma.
7. **Abertura** só na primeira visita da sessão (cerca de 2 s). `?pronto` pula a abertura e a entrada do hero. `?movimento` força as animações mesmo com movimento reduzido no sistema, só para testes.
8. **Agendamento pelo WhatsApp** (pedido do usuário em 2026-12-08). O fluxo tem quatro passos: consulta → preferência → nome completo e data de nascimento → revisão. A revisão mostra a mensagem como ela vai chegar, e o botão "Enviar pelo WhatsApp" abre `wa.me/<número>` com o texto pronto. Quem envia é a própria pessoa, e o site não guarda nada. Sem o número em `CLINICA.contato.whatsapp`, a página avisa que o envio ainda não está ligado. O aviso de privacidade já explica que a conversa passa pelo WhatsApp (Meta).
9. **Sem avisos de saúde e emergência** (pedido do usuário em 2026-12-08). Saíram do site o "Conteúdo informativo… ligue 192 (SAMU)" das páginas de consulta, a nota sobre a biorressonância não ter reconhecimento científico, os avisos de urgência e SAMU (agendamento, painel, menu, "Como agendar", contato), o aviso do rodapé e a pergunta "E se for uma urgência?" das dúvidas. Recomendação para revisar com a clínica antes de publicar: as regras do CFM sobre publicidade médica e a indicação de um canal de emergência. Para devolver a nota da biorressonância, use um campo `aviso` em `src/dados/especialidades.js` e volte a exibi-lo em `scripts/paginas.mjs`.

## O que a clínica precisa enviar

- [ ] Confirmação de que é a clínica real e de quais dados podem ser publicados
- [x] Logo oficial (imagem, já aplicada no site)
- [ ] Arquivo vetorial original do logo (AI, SVG, EPS ou PDF vetorial) e manual da marca, se houver: o vetor atual foi traçado de uma imagem de 572 px
- [x] Consultas oferecidas (clínico geral e biorressonância) e valores
- [x] Biorressonância: fica no site (decisão do usuário)
- [ ] Revisão final dos textos das consultas e dos preços (item 3 acima)
- [ ] Corpo clínico: nome, CRM/UF, RQE, especialidades e foto autorizada
- [x] Número do WhatsApp da clínica: (99) 98132-0603, enviado em 2026-12-08 (agendamento e contato)
- [x] Telefone, e-mail, endereço e horários (enviados em 2026-12-08). Confirmados pelo usuário em 2026-12-11: o atendimento é só no sábado (16h às 18h) e no domingo (8h às 12h); a clínica fica numa vila, sem rua, número nem CEP, e quem localiza é o mapa.
- [x] Localização no mapa (pino enviado em 2026-12-09: -4.759407, -50.486618). O mapa do Google aparece na seção de contato, com "Como chegar" e "Abrir no Google Maps". As coordenadas ficam em `CLINICA.endereco.coordenadas`, e o aviso de privacidade menciona o mapa
- [x] Razão social, CNPJ e responsável técnico: I N MASSAGUE PEREZ CLINICA MEDICA, 66.416.437/0001-19, Isabel Nieves Massague Perez (CRM 22168/PA)
- [x] Registro no CRM: "CRM-PA 22168" no rodapé, por pedido do usuário (2026-12-09). Esse é o CRM da responsável técnica; se a clínica (pessoa jurídica) tiver número próprio de inscrição no CRM-PA, vale acrescentá-lo
- [ ] Convênios aceitos e condições
- [ ] Fotos profissionais autorizadas (fachada, recepção, consultórios). O consultório já foi enviado em 2026-12-09 e está na seção "A clínica" (`public/img/consultorio.webp`); faltam a fachada e a recepção.
- [x] Aviso de privacidade completo (2026-12-11). A encarregada é a Dra. Isabel, pelo e-mail da clínica, como o usuário pediu. A base legal (LGPD art. 7º, V e art. 11, II, "f") e o texto sobre guarda foram redigidos por mim: vale uma leitura de advogado quando possível.
- [x] Domínio do site: santaizabelclinica.com.br (informado em 2026-12-28), já em `CLINICA.url`, no canonical e no sitemap. Também é ele que liga a foto na prévia do link: o WhatsApp só mostra a imagem `public/img/compartilhar.jpg` (1200 × 630, feita em 2026-12-09) quando o endereço é completo. As tags Open Graph saem do plugin `compartilhar` em `vite.config.js`. Para trocar a imagem, mantenha o mesmo nome e o tamanho 1200 × 630.
- [x] Seção "Quem sou eu" (`src/sections/medica.html`, foto `public/img/dra-isabel.webp`), com a bio enviada pela clínica em 2026-12-09. Na revisão de publicidade médica, confirmar se as especializações citadas têm RQE no CRM-PA (o CFM só permite anunciar especialidade registrada) e como apresentar a atuação em terapias integrativas.

## Publicação

- Hospedagem na Vercel (decisão do usuário, 2026-12-11; a Netlify foi descartada). O `vercel.json` na raiz define framework Vite, build `npm run build` e publicação de `dist/`. Repositório: https://github.com/Viictorlcrd/site-clinica (branch `main`).
- Domínio no ar desde 2026-12-28: santaizabelclinica.com.br (sem www é o principal; o www redireciona), com HTTPS. DNS no Registro.br, em modo avançado, apontando para a Vercel.

## Integrações não realizadas

- **Agendamento**: vai pelo WhatsApp, sem backend e sem agenda integrada. A equipe confirma o horário manualmente na conversa. Se um dia houver um sistema de agenda, ele entra no lugar da função `envia()` em `src/agendamento.js`.
- Sem analytics, pixels ou cookies (por decisão: nada de rastreamento sem avaliação de LGPD).
- Sem dados estruturados (JSON-LD), que só devem entrar com informações verificadas.

## Ao sair da demonstração

1. Preencha `src/config.js` e os arquivos de `src/dados/`, e troque `DEMO` para `false`.
2. Tire o `<meta name="robots" content="noindex">` do `index.html` e do `privacidade.html` (o agendamento pode continuar com noindex). O gerador cuida das páginas de especialidade e do `robots.txt`.
3. Rode `npm run build` e o roteiro "Como checar" do AGENTS.md.
4. Revisão das regras de publicidade médica (CFM/CRM) antes de publicar.

## Testes executados nesta versão

- `npm run build` sem erros nem avisos; `vite preview` com a página de especialidade em subpasta (CSS, fontes e links corretos).
- Computador a 1456 × 840: todas as seções, hover das especialidades, marcador de seção no menu, abertura e entrada do hero (com `?movimento`), painel de agendamento (abre com foco no campo, fecha com Esc).
- 320 × 640: nenhuma rolagem lateral em nenhuma altura da página.
- Celular a 375 × 812: nenhuma rolagem lateral, hero com título e CTA na primeira tela, menu (Esc fecha, foco volta, rolagem destrava), página de especialidade, fluxo completo do agendamento (validação, máscara, revisão e mensagem de demonstração).
- Movimento reduzido: o navegador de teste está com ele ligado; a página abre montada, sem abertura e sem Lenis.
- Console sem erros.

**Não testados:** Safari e iOS de verdade, leitor de tela completo (NVDA/VoiceOver), zoom de 200%, 393 × 659 e JavaScript desligado. Pelo código, sem JS o conteúdo aparece todo e o formulário mostra o aviso do `<noscript>`.
