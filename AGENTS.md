# Guia do projeto — Clínica Médica Santa Izabel

Site institucional da Clínica Médica Santa Izabel, com apresentação acolhedora, especialidades, corpo clínico, estrutura, informações de atendimento e solicitação de consultas. Vite sem framework: HTML, CSS e JS puros, com GSAP e Lenis quando úteis. Este guia vale para qualquer mudança, agora ou depois. Leia antes de mexer.

## Conhecimento acumulado

- Antes de desenvolver, consulte as instruções, skills, memórias, projetos anteriores e documentação de desenvolvimento web aos quais tiver acesso. Reaproveite técnicas de arquitetura, design, animação, responsividade, performance e testes já ensinadas pelo usuário.
- Inspecione o repositório, dependências e componentes existentes antes de alterar arquivos. Preserve o que funciona; adapte o domínio, não copie conteúdo comercial incompatível.
- Este documento define a arquitetura pretendida, não comprova que os arquivos ou integrações já existam. Adapte os caminhos à estrutura real e documente divergências.
- Não invente conhecimentos anteriores indisponíveis. Informe o que não conseguiu recuperar. Não substitua requisitos explícitos por preferências presumidas.

## Arquitetura

- **Três tipos principais de página**: `index.html` (home), `agendamento.html` (solicitação de consulta) e `especialidade/<slug>/index.html`. Páginas de profissionais em `profissional/<slug>/index.html` são opcionais, quando houver dados autorizados.
- As páginas de especialidade são geradas: `scripts/paginas.mjs` lê `src/dados/especialidades.js` e escreve uma pasta por especialidade, com endereço que abre diretamente na hospedagem. Execute o gerador em `predev` e `prebuild` no `package.json`. Nunca edite páginas geradas à mão: altere os dados ou o gerador.
- `vite.config.js`: plugin `secoes` substitui `<!-- @secao nome -->` por `src/sections/nome.html` e `<!-- @svg nome classe -->` pelo SVG inline de `public/nome.svg`. Corrija caminhos relativos nas subpastas. Inclua todas as páginas nas entradas do build. Use `base: './'` para hospedagem em subpastas, verificando links e recursos.
- O `<head>` inclui metadados, cor inicial do fundo, pré-carga apenas das fontes essenciais e folha de estilos. Classes `js`, `pronto`, `chegando`, `toque`, `reduzido` e `assentou` podem controlar aprimoramentos visuais. Se houver abertura opcional, `?pronto` a pula; nunca esconda conteúdo por mais de 4 s se o JS falhar. A navegação e o contato devem permanecer acessíveis sem animação.
- `src/config.js`: `CLINICA` (nome, identidade, contatos, endereço, horários, canais de agendamento e registros aplicáveis), `CONVENIOS`, `DIFERENCIAIS`, `DEPOIMENTOS` (somente autorizados e permitidos), `FAQ`. Centralize informações compartilhadas. Não invente dados.
- `src/dados/especialidades.js`: slug, nome, resumo, descrição informativa, serviços, profissionais relacionados, imagens e CTA. `src/dados/profissionais.js`: nome, formação, CRM/UF, RQE quando aplicável, especialidades verificadas, foto autorizada e disponibilidade apenas quando integrada a fonte confiável.
- `src/sections/`: `abertura` (opcional), `topo`, `topo-agendamento`, `hero`, `painel-agendamento`, `especialidades`, `numeros` (opcional), `sobre`, `corpo-clinico`, `estrutura`, `convenios`, `depoimentos` (opcional), `faq`, `contato`, `rodape`. A ordem da home fica no `index.html`.
- `src/styles/`: `site.css`, `especialidade-site.css`, `agendamento-site.css` (fontes e imports), `tokens.css` (cores, tipos, unidades e curvas), `base.css` (botões, títulos, foco), `comum.css` (cartões, formulários e seções), `celular.css` (por último) e uma folha por seção.
- `src/main.js`, `src/especialidade.js` e `src/agendamento.js` ligam os módulos de cada página. Mantenha dados, apresentação e comportamento separados.
- `src/motion/`: `ease.js` (curvas, `QUEBRA` inicial de 900 px), `rolagem.js` (Lenis e `irPara()`), `rolando.js` (hover durante rolagem), `ancoras.js`, `precarga.js`, `abertura.js` (opcional), `hero.js`, `profundidade.js` (opcional), `topo.js`, `painel-agendamento.js`, `especialidades.js`, `numeros.js`, `sobre.js`, `corpo-clinico.js`, `estrutura.js`, `depoimentos.js`, `faq.js`, `revela.js`, `rodape.js`, `passagem.js` e `paginas.js`. Crie apenas módulos necessários; remova código de neve, sacola, frete, checkout e catálogo de roupas.
- `public/`: `logo.svg`, `favicon.svg`, `img/` com imagens otimizadas e autorizadas. Documente tamanhos e origem em `arquivos/receitas/LEIA.md`.

## Design system

- **Identidade oficial:** Clínica Médica Santa Izabel. Slogan: “Cuidar é o que nos move.” O símbolo une as iniciais S e I em traços orgânicos. Valores: acolhimento, proximidade, confiança e humanização. Preserve o logo e suas proporções; solicite o SVG original, sem redesenhar arbitrariamente.
- **Cores da referência visual** (`tokens.css`): `--primaria: #005B66`, `--secundaria: #4FA3AD`, `--suave: #A7DDE2`, `--lavanda: #D8C5F2`, `--papel: #F4F5F7`. Complementos propostos: `--profundo: #00343D`, `--branco: #FFFFFF`, `--tinta: #17343A`, `--muted: #52666B`, `--sinal: #005B66`, `--erro: #B42318`. Use tokens, nunca cores soltas. Verifique contraste WCAG AA; lavanda e azul suave são superfícies decorativas, não texto claro sobre branco. Botões principais em petróleo com texto branco; foco visível e estados acessíveis.
- **Tipos:** Poppins Semibold (600) nos títulos e Poppins Regular (400) no texto, conforme a referência. Use pesos 500–600 para navegação e CTAs. Fontsource local, fontes licenciadas, fallback sans-serif e entrelinha confortável. Evite caixa alta excessiva.
- **Direção premium:** composição editorial, espaços em branco generosos, hierarquia tipográfica clara, fotografias com iluminação natural e tons neutros, linhas finas e sombras discretas. Alterne superfícies branco gelo com blocos em petróleo profundo. Use lavanda com parcimônia e curvas orgânicas inspiradas no símbolo. Gradientes sutis apenas em áreas decorativas; evite excesso de cards, glassmorphism, brilhos, neon e aparência de template genérico. O resultado deve transmitir sofisticação sem parecer frio ou inacessível.
- **Referência visual:** a prancha enviada define marca, cores, tipografia e atmosfera; fachadas, endereço, contatos, perfis sociais e imagens nela apresentados são mockups, não dados confirmados da clínica. Não publique esses dados nem apresente as instalações ilustradas como reais sem validação.
- **Escala**: `--u` para cenas visuais, `--su` para seções, `--margem` para espaçamento lateral. Títulos de seção de 40–64 px no desktop e 28–40 px no celular; texto de 16–18 px; rótulos de 14 px ou mais. Use `clamp()` e valide em telas estreitas. `--cobre` apenas em seções decorativas, sem esconder conteúdo essencial.
- **Peças**: `.botao` (CTA claro, como Agendar consulta), `.pilula` (categoria ou filtro), `.card` (especialidade ou profissional), `.formulario` (campos com rótulos, ajuda e erros), `.cobre` (sobreposição opcional de seções). Componentes reutilizáveis com estados de foco, hover, carregamento, erro e desabilitado.
- Hero editorial com o slogan da marca, fotografia acolhedora, CTA principal de agendamento e CTA secundário de especialidades. Não use troca de cor de produto, rajada de neve, contagem de altitude ou efeitos de urgência comercial. Priorize confiança e leitura.

## Regras de movimento

- **Curvas** (`ease.js`): preserve `n-out` (easeOutQuint) nas entradas, `n-io` (easeInOutCubic) nas trocas e `n-in` (easeInCubic) nas saídas. Prefira movimentos curtos e suaves, sem atrasar tarefas.
- **Rolagem**: Lenis opcional no desktop, com rolagem nativa no toque e em movimento reduzido. Não capture gestos, não impeça acesso rápido a seções, não aplique suavização ao formulário.
- **Texto por marco, nunca preso à rolagem**: entradas por tempo ao cruzar um ponto. Somente imagens decorativas podem acompanhar a rolagem; informações médicas, CTAs e formulários permanecem estáveis.
- Se houver transição de imagem ou tema, sincronize máscara, fundo e conteúdo, sem piscadas ou troca antecipada. Não reutilize efeitos de neve ou montanha.
- **GSAP é dono do `transform`** das peças que anima. Hover usa `translate`, `scale` e `rotate` independentes quando compatíveis.
- **Hover só com mouse** (`@media (hover: hover)`); preserve foco de teclado e evite ativação involuntária durante rolagem. Nenhuma ação depende exclusivamente de hover.
- Seções `.cobre` e palcos `sticky` são opcionais e exclusivamente decorativos; teste alturas e navegação por teclado. Não use para esconder texto, contatos ou agendamento.
- `prefers-reduced-motion`: sem Lenis, abertura, parallax ou cenas presas à rolagem; mantenha todo conteúdo e ações disponíveis. Não use flashes, animações incessantes ou carregamentos artificiais.

## Celular: regras que não se quebram

1. **Nunca rolar para o lado.** Corrija a origem do overflow (`100vw`, títulos, imagens, trilhos). Carrosséis opcionais ficam dentro de contêiner próprio e têm alternativa acessível.
2. **O script nunca briga com o dedo.** Rolagem nativa no toque; âncoras nativas; nada chama `scrollTo` durante gesto ou inércia. Não prenda o usuário em cenas.
3. **Imagens que cabem na memória.** WebP/AVIF, `srcset`, `sizes`, dimensões explícitas e `loading="lazy"` fora da primeira tela. Pré-carregue apenas o necessário.
4. **Nada de refazer o palco a cada quadro.** Use `svh` quando necessário; evite alturas rígidas em conteúdo. Ignore pequenos resizes de altura em cenas decorativas quando não afetarem a acessibilidade.
5. Campos com fonte mínima de 16 px e alvos de toque de 44 px. Formulários em uma coluna, rótulos visíveis, teclado adequado ao tipo de campo.

No celular, hero com título e CTA imediatamente visíveis, menu simples, especialidades e profissionais em grade adaptável, contato e agendamento fáceis de localizar. CTA fixo somente se não cobrir conteúdo, teclado ou controles. Respeite áreas seguras do dispositivo.

## Agendamento e funcionamento real

- Fluxo: escolher especialidade, profissional opcional, preferência de data/horário e contato mínimo necessário. Exiba instruções e revisão antes de enviar. Não exija sintomas, exames, CPF ou informações clínicas sem necessidade comprovada.
- Painel lateral opcional com foco gerenciado, fechamento por Esc, retorno do foco e alternativa em página completa. Não armazene dados pessoais em `localStorage`.
- Disponibilidade real depende de integração autorizada com agenda ou sistema da clínica. Valide no servidor, trate conflitos, duplicidade, falhas e estados de carregamento. Nunca confirme consulta sem confirmação real do sistema ou da equipe.
- Sem integração, ofereça canal de contato verificado ou solicitação claramente identificada como pendente. Se for demo, declare que não envia dados nem reserva horários. Não simule sucesso de envio.
- WhatsApp, se autorizado, deve usar mensagem inicial genérica, sem dados clínicos na URL. Não inclua chaves de API ou credenciais no frontend.
- O site não substitui consulta, diagnóstico ou atendimento de emergência. Para situações urgentes, indique o canal de emergência apropriado à localização confirmada (no Brasil, SAMU 192).

## Privacidade, segurança e comunicação médica

- Se a clínica operar no Brasil, trate dados de saúde como dados pessoais sensíveis conforme a LGPD. Defina finalidade, base legal, minimização, retenção, controle de acesso e direitos dos titulares com o responsável da clínica. Não presuma que consentimento resolve todas as obrigações.
- Disponibilize aviso de privacidade claro e contatos do responsável. Cookies não essenciais e ferramentas de rastreamento dependem de avaliação e controles adequados; nunca envie dados de agendamento ou saúde a pixels publicitários.
- HTTPS em produção, validação no servidor, proteção contra abuso, XSS, CSRF quando aplicável, controle de acesso e logs sem dados sensíveis. Segredos em ambiente protegido. Vite estático não é backend seguro para prontuários.
- Não invente médicos, CRM, RQE, especialidades, convênios, números, depoimentos ou resultados. Confirme identificação da clínica e do responsável técnico quando exigida. Revise publicidade médica conforme regras aplicáveis do CFM/CRM antes de publicar.
- Não prometa cura, resultados garantidos, superioridade ou diagnósticos. Conteúdo clínico deve ser revisado por profissional habilitado. Depoimentos e imagens de pacientes somente com autorização e observância das regras aplicáveis; omita a seção se não houver material adequado.
- Acessibilidade: HTML semântico, hierarquia de títulos, textos alternativos, navegação por teclado, foco visível, link para pular ao conteúdo, contraste WCAG AA, mensagens de formulário acessíveis e teste com leitor de tela.
- SEO: títulos e descrições únicos, URLs estáveis, canonical quando adequado, sitemap, robots e dados estruturados de clínica/profissional somente com informações verificadas. Não indexe páginas privadas ou dados de pacientes.

## Como checar

- `npm run build` sem erros; investigue avisos. `npx vite preview` e teste home, especialidades, profissionais (se houver), agendamento e contato. Desktop e celular em 390 × 844, 393 × 659 e largura de 320 px.
- Verifique links diretos em subpastas, imagens, fontes, navegação, menu, filtros, painel, formulários, mensagens de erro, falha de rede e retorno após envio. Teste a integração em ambiente autorizado, sem dados reais de pacientes.
- Recarregue páginas: sem conteúdo sem estilo, sem tela bloqueada; `?pronto` pula abertura quando existente. Teste JS desativado e movimento reduzido.
- Teclado: Tab por tudo, foco visível, Esc fecha painel, retorno do foco. Teste zoom de 200%, contraste, leitor de tela e ausência de overflow.
- Confira performance, carregamento de imagens, metadados, ausência de segredos e vazamento de dados. Valide contatos, registros profissionais, horários, textos médicos e autorizações com a clínica.
- Não declare integração, conformidade legal ou testes concluídos sem evidência. Relate falhas e pendências.

## Personalizar

Vale para qualquer mudança, agora ou depois.

### As três perguntas

1. Confirme se a Clínica Médica Santa Izabel é uma clínica real ou uma demo e quais dados estão autorizados para publicação.
2. Que material já existe (logo, identidade, especialidades, médicos, registros, fotos, contatos, horários, convênios e sistema de agenda) e o que falta?
3. O que manter do design anterior (arquitetura modular, revelação de títulos, transições, profundidade, seções sobrepostas) e quais funcionalidades a clínica realmente precisa?

### O que muda e onde

| O quê | Onde | Material necessário |
|---|---|---|
| Nome e logo | `public/logo.svg`, `CLINICA`, títulos das páginas, gerador e rodapé | Logo e identidade autorizados |
| Hero | `hero.html`, `hero.js`, `hero.css` | Foto e mensagem institucional |
| Especialidades | `src/dados/especialidades.js`, `especialidades.html`, gerador | Lista e textos revisados |
| Corpo clínico | `src/dados/profissionais.js`, `corpo-clinico.html` | Fotos, nomes, CRM/UF e RQE aplicável |
| Agendamento | `agendamento.html`, `agendamento.js`, painel e integração | Regras, canais e sistema autorizado |
| Convênios | `CONVENIOS`, `convenios.html` | Lista atualizada e condições |
| Números | `numeros.html`, `data-conta` | Dados reais verificáveis; omitir se ausentes |
| Estrutura e sobre | `estrutura.html`, `sobre.html` | Fotos e informações reais |
| Depoimentos | `DEPOIMENTOS`, `depoimentos.html` | Autorizações e revisão das regras médicas |
| FAQ | `FAQ`, `faq.html` | Respostas administrativas e conteúdo revisado |
| Contato e rodapé | `CLINICA`, `contato.html`, `rodape.html` | Endereço, telefone, horários e registros aplicáveis |
| Cores e fontes | `tokens.css` e imports das folhas de página | Identidade visual e fontes licenciadas |
| Privacidade | Página de privacidade e formulários | Política aprovada e fluxo real dos dados |

### Material da clínica

- Não reaproveite fotos de roupas, montanhas ou modelos da demo original. Use material próprio autorizado ou imagens ilustrativas licenciadas, claramente identificadas quando puderem ser confundidas com a equipe ou instalações reais.
- Hero: fotografia profissional em enquadramento adequado ao desktop e celular; recorte com alfa (PNG/WebP, referência 1024 × 1536) somente se a composição exigir fundo independente. Preserve enquadramento em eventuais transições.
- Cartões: proporção 4:5 (referência 720 × 900); detalhes 900 × 1125 quando necessário. Estrutura pode usar 16:9. Ajuste resolução ao uso real, sem distorção.
- Não gere retratos de médicos fictícios como se fossem profissionais reais. Não exponha pacientes, documentos, exames ou telas com dados identificáveis.

### Regras ao trocar

- Dados ausentes ficam `[preencher]` nos arquivos de configuração ou documentação, nunca no título do hero ou em informação pública enganosa. Oculte seções incompletas em produção.
- Mesmo slug nos dados, cartões e links; preserve URLs existentes quando possível e trate redirecionamentos necessários.
- Mantenha o que dá qualidade ao projeto: enquadramentos consistentes, transições sincronizadas, texto por marco, componentes reutilizáveis, tokens, responsividade e animação progressiva. Adapte os efeitos ao contexto médico.
- Remova referências a Nix, roupas, preços, tamanhos, frete, cupom, sacola, estoque, checkout, neve e montanha, inclusive em metadados, dados, imagens e scripts não utilizados.
- Depois de trocar, rode todos os fluxos, confira celular e acessibilidade, e revise segurança e conteúdo.
- Termine com a lista de materiais provisórios, dados faltantes, integrações não realizadas, testes executados e pendências para publicação. Informe decisões assumidas sem orientação do usuário.
