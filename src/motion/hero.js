// Hero: o selo do logo oficial ganha vida e o slogan se liga a ele.
//  Entrada (por tempo, depois da abertura ou direto): o risco do rótulo se desenha, as três linhas do slogan sobem das
//  máscaras, o selo abre, o anel em degradê se desenha, as ondas da marca sobem, o S se escreve pela linha central;
//  o ponto final do slogan acende e dele sai um fio que bate como um pulso e entra no "i", que se escreve; o pingo cai.
//  Vida (contínua, leve, pausa fora da tela): as ondas correm, o degradê do anel gira, um ponto orbita o selo, o chip
//  flutua e, a cada poucos segundos, o ponto do slogan bate (lub-dub), um pulso corre pelo fio e o pingo do i responde.
//  Mouse (só desktop com mouse): o selo inclina e acompanha o cursor; o botão principal é magnético.
//  ?pronto: tudo já no lugar, com a vida. Movimento reduzido: tudo no lugar, parado.
import { gsap, ScrollTrigger, REDUZIDO, TOQUE, desktop } from './ease.js';
import { divideLinhas } from './revela.js';

// posição de layout (sem transforms) de um elemento em relação a outro
function posicao(el, ate) {
  let x = 0, y = 0;
  for (let e = el; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
  for (let e = ate; e; e = e.offsetParent) { x -= e.offsetLeft; y -= e.offsetTop; }
  return { x, y };
}
const r1 = (v) => Math.round(v * 10) / 10;

// o fio: do ponto final do slogan até o topo do "i" do selo, com um batimento no meio
function criaFio(h) {
  const svg = h.querySelector('[data-hero-fio]');
  const linha = svg.querySelector('[data-fio-linha]'), pulso = svg.querySelector('[data-fio-pulso]'), grad = svg.querySelector('[data-fio-g]');
  const pt = h.querySelector('[data-hero-pt]'), selo = h.querySelector('[data-selo]');
  const I = { x: 28.5 + 39.6 * 0.67, y: 13 + 30 * 0.67 }; // topo do traço do i, no viewBox 0 0 100 100 do selo
  const fio = { ativo: false, comprimento: 0, linha, pulso };
  let base = null, ultimo = '';

  function caminho(x0, y0, ex, ey) {
    const dx = ex - x0;
    const w = Math.min(140, Math.max(72, dx * 0.34)), A = Math.min(48, Math.max(22, w * 0.36));
    const sx = x0 + Math.max(16, dx * 0.14), e = sx + w;
    let d = `M${r1(x0)} ${r1(y0)}H${r1(sx)}`;
    // onda P pequena, pausa, QRS (sobe, desce fundo, volta) e onda T: o desenho de um batimento
    for (const [a, b] of [[0.09, -0.18], [0.09, 0.18], [0.1, 0], [0.07, -1], [0.1, 1.85], [0.08, -1.2], [0.07, 0.35]]) d += `l${r1(w * a)} ${r1(A * b)}`;
    // sobe até o topo do i como a ligação de uma letra cursiva: chega de baixo, pela esquerda, subindo para a direita
    // (o traço do i então desce pelo mesmo ponto, como na escrita à mão)
    const k = Math.min(70, Math.max(30, (ex - e) * 0.3));
    d += `H${r1(e)}C${r1(e + (ex - e) * 0.5)} ${r1(y0)} ${r1(ex - k * 0.8)} ${r1(ey + k * 0.55)} ${r1(ex)} ${r1(ey)}`;
    return d;
  }

  fio.mede = () => {
    fio.ativo = getComputedStyle(svg).display !== 'none';
    if (!fio.ativo) { base = null; return; }
    svg.setAttribute('viewBox', `0 0 ${h.offsetWidth} ${h.offsetHeight}`);
    const fs = parseFloat(getComputedStyle(pt).fontSize), r = fs * 0.085;
    const p = posicao(pt, h), s = posicao(selo, h), lado = selo.offsetWidth;
    base = {
      x0: p.x + r * 2 + fs * 0.12, y0: p.y + pt.offsetHeight - fs * 0.13 - r,
      ex: s.x + (I.x / 100) * lado, ey: s.y + (I.y / 100) * lado, lado,
    };
    if (base.ex - base.x0 < 160) { fio.ativo = false; base = null; linha.removeAttribute('d'); pulso.removeAttribute('d'); return; }
    ultimo = '';
    fio.segue(0, 0, 0, 0);
  };
  // o selo anda com o mouse: a ponta do fio vai junto (deslocamento do selo + do símbolo dentro dele)
  fio.segue = (sx, sy, mx, my) => {
    if (!base) return;
    const ex = base.ex + sx + (mx * base.lado) / 100, ey = base.ey + sy + (my * base.lado) / 100;
    const chave = `${r1(ex)},${r1(ey)}`;
    if (chave === ultimo) return;
    ultimo = chave;
    const d = caminho(base.x0, base.y0, ex, ey);
    linha.setAttribute('d', d);
    pulso.setAttribute('d', d);
    grad.setAttribute('x1', r1(base.x0)); grad.setAttribute('y1', r1(base.y0));
    grad.setAttribute('x2', r1(ex)); grad.setAttribute('y2', r1(ey));
    fio.comprimento = linha.getTotalLength();
  };
  return fio;
}

// botão magnético: puxa de leve na direção do cursor
function ima(btn) {
  if (!btn || TOQUE || REDUZIDO) return;
  const x = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'n-out' }), y = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'n-out' });
  btn.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = btn.getBoundingClientRect();
    x((e.clientX - r.left - r.width / 2) * 0.16); y((e.clientY - r.top - r.height / 2) * 0.3);
  });
  btn.addEventListener('pointerleave', () => { x(0); y(0); });
}

// a vida do hero depois de montado
function vida(h, fio) {
  if (REDUZIDO) return;
  const q = (s) => h.querySelector(s);
  const pt = q('[data-hero-pt]'), pontoI = q('[data-ponto-i]'), chip = q('[data-chip]'), selo = q('[data-selo]'), mov = q('[data-simbolo-mov]');
  const [ondaA, ondaB] = h.querySelectorAll('[data-onda]');
  const grad = q('[data-anel-g]'), giro = { a: 0 };
  gsap.set(pontoI, { transformOrigin: '50% 50%' });
  const loops = [
    gsap.fromTo(ondaA, { x: 0 }, { x: -100, duration: 15, ease: 'none', repeat: -1 }),
    gsap.fromTo(ondaB, { x: -100 }, { x: 0, duration: 22, ease: 'none', repeat: -1 }),
    gsap.to(q('[data-ondas]'), { y: -1.8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
    gsap.to(q('[data-orbita]'), { rotation: 360, svgOrigin: '50 50', duration: 40, ease: 'none', repeat: -1 }),
    gsap.to(giro, { a: 360, duration: 24, ease: 'none', repeat: -1, onUpdate: () => grad.setAttribute('gradientTransform', `rotate(${giro.a.toFixed(1)} 50 50)`) }),
    gsap.to(chip, { y: -8, duration: 2.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
  ];

  // batimento: o ponto do slogan bate duas vezes, uma onda sai dele, o pulso corre o fio e o pingo do i responde
  const SEG = 64;
  const bate = gsap.timeline({ repeat: -1, repeatDelay: 2.8, repeatRefresh: true, delay: 0.6 })
    .to(pt, { '--bate': 1.5, duration: 0.11, ease: 'n-out' }, 0)
    .to(pt, { '--bate': 1, duration: 0.2, ease: 'n-in' }, 0.11)
    .to(pt, { '--bate': 1.32, duration: 0.11, ease: 'n-out' }, 0.36)
    .to(pt, { '--bate': 1, duration: 0.34, ease: 'n-out' }, 0.47)
    .fromTo(pt, { '--onda-o': 0.75, '--onda-s': 1 }, { '--onda-o': 0, '--onda-s': 2.8, duration: 1.1, ease: 'n-out' }, 0.02);
  const chegada = fio.ativo ? 1.55 : 0.45;
  if (fio.ativo) {
    bate.fromTo(fio.pulso,
      { opacity: 1, strokeDasharray: () => `${SEG} ${fio.comprimento + SEG}`, strokeDashoffset: SEG },
      { strokeDashoffset: () => -fio.comprimento, duration: 1.6, ease: 'n-io', immediateRender: false }, 0.08)
      .to(fio.pulso, { opacity: 0, duration: 0.2 }, chegada);
  }
  bate.to(pontoI, { scale: 1.32, duration: 0.16, ease: 'n-out' }, chegada)
    .to(pontoI, { scale: 1, duration: 0.7, ease: 'back.out(3)' }, chegada + 0.16);
  loops.push(bate);

  // fora da tela, para tudo (economia de bateria; a página não fica "animando para ninguém")
  ScrollTrigger.create({ trigger: h, start: 'top bottom', end: 'bottom top', onToggle: (s) => loops.forEach((t) => (s.isActive ? t.resume() : t.pause())) });

  // mouse: o selo inclina e segue o cursor, o símbolo anda um pouco mais (profundidade); o fio acompanha
  if (TOQUE) return;
  gsap.set(selo, { transformPerspective: 1100 });
  const o = { duration: 1.2, ease: 'n-out' };
  const sx = gsap.quickTo(selo, 'x', o), sy = gsap.quickTo(selo, 'y', o), rx = gsap.quickTo(selo, 'rotationX', o), ry = gsap.quickTo(selo, 'rotationY', o);
  const mx = gsap.quickTo(mov, 'x', { duration: 1.5, ease: 'n-out' }), my = gsap.quickTo(mov, 'y', { duration: 1.5, ease: 'n-out' });
  h.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !desktop()) return;
    const r = h.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    sx(nx * 24); sy(ny * 18); ry(nx * 7); rx(-ny * 7); mx(nx * 2.4); my(ny * 2.4);
  });
  h.addEventListener('pointerleave', () => { sx(0); sy(0); rx(0); ry(0); mx(0); my(0); });
  gsap.ticker.add(() => fio.segue(gsap.getProperty(selo, 'x'), gsap.getProperty(selo, 'y'), gsap.getProperty(mov, 'x'), gsap.getProperty(mov, 'y')));
}

export function hero() {
  const h = document.querySelector('.hero');
  const nada = { entrada() {} };
  if (!h) return nada;
  const html = document.documentElement;
  const q = (s) => h.querySelector(s);
  const titulo = q('[data-hero-titulo]');
  divideLinhas(titulo);
  const fio = criaFio(h);
  fio.mede();
  document.fonts.ready.then(fio.mede);
  let largura = innerWidth, espera = 0;
  addEventListener('resize', () => { if (innerWidth === largura) return; largura = innerWidth; clearTimeout(espera); espera = setTimeout(fio.mede, 120); });
  ima(q('[data-ima]'));

  const anima = !html.classList.contains('pronto') && !REDUZIDO;
  if (!anima) {
    titulo.classList.add('is-dentro');
    h.classList.add('is-aberto', 'is-assentado');
    vida(h, fio);
    return nada;
  }

  const blocos = [...h.querySelectorAll('[data-hero]')].sort((a, b) => a.dataset.hero - b.dataset.hero);
  const risco = q('.hero__risco'), selo = q('[data-selo]'), anel = q('[data-anel]'), orbita = q('[data-orbita]');
  const ondas = h.querySelectorAll('[data-onda]'), mkS = q('[data-mk-s]'), mkI = q('[data-mk-i]'), pontoI = q('[data-ponto-i]');
  const chip = q('[data-chip]'), pt = q('[data-hero-pt]');
  let feito = false;

  return {
    entrada() {
      if (feito) return;
      feito = true;
      fio.mede();
      const lS = mkS.getTotalLength(), lI = mkI.getTotalLength(), lA = anel.getTotalLength();
      gsap.set(blocos, { opacity: 0, y: 26 });
      gsap.set(risco, { scaleX: 0 });
      gsap.set(selo, { opacity: 0, scale: 0.86 });
      gsap.set(anel, { strokeDasharray: lA, strokeDashoffset: lA });
      gsap.set(ondas, { y: 30 });
      gsap.set(orbita, { opacity: 0 });
      // traço com ponta redonda: um traço "vazio" ainda pinta a bolinha da ponta; empurra o traço todo para fora
      gsap.set(mkS, { strokeDasharray: `${lS} ${lS + 30}`, strokeDashoffset: lS + 14 });
      gsap.set(mkI, { strokeDasharray: `${lI} ${lI + 30}`, strokeDashoffset: lI + 14 });
      gsap.set(pontoI, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(chip, { opacity: 0, y: 24 });
      gsap.set(pt, { '--bate': 0 });
      if (fio.ativo) gsap.set(fio.linha, { strokeDasharray: `${fio.comprimento} ${fio.comprimento + 10}`, strokeDashoffset: fio.comprimento + 4 });
      h.classList.add('is-aberto');

      const tI = fio.ativo ? 2.05 : 1.55; // o i começa quando o fio chega
      gsap.timeline({
        defaults: { ease: 'n-out' },
        onComplete: () => {
          gsap.set([...blocos, risco, anel, mkS, mkI, fio.linha], { clearProps: 'all' });
          gsap.set(selo, { clearProps: 'opacity,scale' });
          h.classList.add('is-assentado');
          vida(h, fio);
        },
      })
        .to(blocos[0], { opacity: 1, y: 0, duration: 0.9 }, 0)
        .to(risco, { scaleX: 1, duration: 0.9, ease: 'n-io' }, 0.05)
        .call(() => titulo.classList.add('is-dentro'), null, 0.1)
        .to(selo, { opacity: 1, scale: 1, duration: 1.5 }, 0.2)
        .to(anel, { strokeDashoffset: 0, duration: 1.7, ease: 'n-io' }, 0.3)
        .to(ondas, { y: 0, duration: 1.8, stagger: 0.14 }, 0.45)
        .to(blocos.slice(1), { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.5)
        .to(mkS, { strokeDashoffset: 0, duration: 1.2, ease: 'n-io' }, 0.65)
        .to(pt, { '--bate': 1, duration: 0.7, ease: 'back.out(3)' }, 1.0)
        .to(fio.ativo ? fio.linha : {}, { strokeDashoffset: 0, duration: 1.05, ease: 'n-io' }, 1.1)
        .to(mkI, { strokeDashoffset: 0, duration: 0.65, ease: 'n-out' }, tI)
        .to(pontoI, { scale: 1, duration: 0.8, ease: 'back.out(2.6)' }, tI + 0.42)
        .to(orbita, { opacity: 1, duration: 1.2 }, tI)
        .to(chip, { opacity: 1, y: 0, duration: 1 }, tI + 0.2);
    },
  };
}
