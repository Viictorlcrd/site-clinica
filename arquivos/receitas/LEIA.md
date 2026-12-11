# Material visual: origem, tamanhos e pendências

## Estado atual

| Peça | Arquivo | Origem | Situação |
|---|---|---|---|
| Logo principal (selo redondo) | `arquivos/marca/Logo_Principal_Santa_Izabel.pdf` | Enviado pelo usuário em 2026-12-08. O PDF contém só uma **imagem** de 572 × 578 px (sem vetor) e um selo "Content Credentials" (C2PA), do tipo que ferramentas de geração e edição de imagem anexam. A imagem extraída está em `logo-principal-extraido.png` | Referência da marca. Se a clínica tiver o arquivo vetorial (AI, SVG, EPS ou PDF vetorial), ele substitui o vetor abaixo |
| Símbolo S + i | `public/logo.svg` | **Vetorizado da imagem do logo oficial** com `arquivos/marca/vetoriza.py` (contornos traçados com precisão de subpixel, sem redesenho). Conferido por sobreposição com o original | S em `currentColor` (segue o contexto: petróleo no claro, `--suave` no escuro). O i e o ponto ficam em `--marca-lavanda` (#b095e1, a lavanda do logo). Topo, rodapé, abertura, passagem e o selo do hero leem o mesmo arquivo. A abertura desenha o contorno de `.logo__s` e `.logo__i` e depois enche de cor. Mantenha as classes num SVG novo |
| Selo vivo do hero | `src/sections/hero.html` (`.hero__selo`) | O selo do logo oficial redesenhado em SVG: anel em degradê (secundária → lavanda da marca), o símbolo vetorizado e as duas ondas do pé. As máscaras `hero-mk-s` e `hero-mk-i` são as linhas centrais que "escrevem" o S e o i | Troque os `d` do símbolo junto com `public/logo.svg`. Se o símbolo mudar, refaça as linhas centrais das máscaras e o ponto `I` em `motion/hero.js` (topo do traço do i, onde o fio entra) |
| Favicon | `public/favicon.svg` | O símbolo vetorizado num quadrado branco arredondado, nas cores do logo | Pronto |
| Ícones | `src/sections/icones.html` | Desenhados para o projeto (traço 1,5, 24 × 24) | Prontos para uso |
| Foto da biorressonância | `public/img/biorressonancia.webp` (1536 × 1024) | Enviada pelo usuário em 2026-12-09 (terceira versão): paciente na poltrona clara, parede com o nome "Biorressonância Quântica", profissional no notebook. A sinalização perfeita e o acabamento sugerem imagem gerada ou editada: confirmar com a clínica | Aparece em faixa larga na página da biorressonância (campo `foto` em `src/dados/especialidades.js`). Antes de publicar, guarde a autorização de uso de imagem da paciente e da profissional |
| Outras fotografias | — | Nenhuma | O hero é uma composição gráfica. Nenhum médico, paciente ou ambiente foi gerado pelo projeto |

## Quando chegarem fotos autorizadas

- **Hero**: hoje o protagonista é o selo vivo da marca, e ele não precisa de foto. Se a clínica quiser uma foto, use uma fotografia profissional com luz natural e tons neutros, quadrada (1200 × 1200, WebP, com `srcset` de 600 e 900). Ela entra dentro do círculo do selo, no lugar do fundo branco, com as ondas e o anel por cima. O símbolo então passa para o selo pequeno de canto.
- **Profissionais**: 4:5, 720 × 900, WebP, fundo neutro e enquadramento igual para todos. Registrar em `src/dados/profissionais.js`.
- **Estrutura**: 16:9, 1600 × 900, WebP. Só ambientes reais da clínica, sem pacientes nem telas com dados.
- Sempre `width`/`height` explícitos, `loading="lazy"` fora da primeira tela e `alt` descritivo.
- Anote aqui a origem de cada foto (fotógrafo, banco de imagens com licença, autorização de imagem).
