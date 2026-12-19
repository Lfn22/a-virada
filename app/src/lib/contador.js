/*
 * Contador da sobrancelha de A Grande Virada.
 * É o bloco enviado pelo cliente (contador-grande-virada.html), só adaptado para módulo:
 * - a função de montagem é exportada, em vez de rodar sozinha em todos os [data-gv-contador];
 * - a fonte da página (Archivo, já carregada localmente) entra antes de Montserrat na pilha,
 *   para a barra não depender de uma fonte externa. O componente passa data-fonte="nao".
 * O restante (visual, animação das placas, textos, acessibilidade) está como veio.
 */

var CSS = [
  ':host{all:initial;display:block}',
  '.bar{box-sizing:border-box;width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 22px;padding:8px 16px;background:#000;color:#fff;',
  'font:800 13px/1 Archivo,Montserrat,"Plus Jakarta Sans","Segoe UI",system-ui,-apple-system,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;-webkit-font-smoothing:antialiased;--w:30px;--h:40px;--r:6px}',
  '.bar *{box-sizing:border-box}',
  '.txt{white-space:nowrap}',
  '.clock{display:flex;align-items:flex-start;gap:7px}',
  '.sep{height:var(--h);display:flex;flex-direction:column;justify-content:center;gap:calc(var(--h)*.2)}',
  '.sep i{display:block;width:calc(var(--h)*.1);height:calc(var(--h)*.1);border-radius:1px;background:#565A66}',
  '.grp{display:flex;flex-direction:column;align-items:center;gap:5px}',
  '.tiles{display:flex;gap:3px}',
  '.lab{font-size:9px;font-weight:700;letter-spacing:.2em;color:#c9c9c9}',
  '.tile{position:relative;width:var(--w);height:var(--h)}',
  '.f{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;border-radius:var(--r);color:#FDD12E;',
  'font-size:calc(var(--h)*.86);letter-spacing:0;font-variant-numeric:tabular-nums;transform-origin:50% 50%}',
  '.f b{font-weight:800}',
  '.f i{position:absolute;top:0;right:0;bottom:0;left:0;background:#000;opacity:0}',
  '.up{background:#17191F;clip-path:inset(0 0 50% 0 round var(--r) var(--r) 0 0)}',
  '.down{background:#111217;clip-path:inset(50% 0 0 0 round 0 0 var(--r) var(--r))}',
  '.gold .f{color:#000}.gold .up{background:#FDD12E}.gold .down{background:#F4C722}',
  '.seam{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(#000 50%,rgba(244,227,160,.5) 50%)}',
  '.gold .seam{background:linear-gradient(rgba(0,0,0,.8) 50%,rgba(255,255,255,.45) 50%)}',
  '.btn{display:inline-block;padding:11px 16px;background:#FDD12E;color:#000;font:inherit;letter-spacing:.06em;text-decoration:none;white-space:nowrap;border-radius:2px}',
  '.btn:hover{background:#FFE066}.btn:focus-visible{outline:2px solid #fff;outline-offset:2px}',
  '.bar[data-t="m"] .depois,.bar[data-t^="p"] .depois{display:none}',
  '.bar[data-t^="p"]{--w:24px;--h:32px;--r:5px;gap:9px 10px;padding:9px 12px;font-size:10px}',
  '.bar[data-t="pp"]{--w:22px;--h:30px}',
  '.bar[data-t^="p"] .clock{gap:5px}.bar[data-t^="p"] .lab{font-size:8px}',
  '.bar[data-t^="p"] .btn{flex-basis:100%;text-align:center;padding:8px 12px;font-size:11px}'
].join('');
var NOMES = { d: ['DIA', 'DIAS'], h: ['HORA', 'HORAS'], m: ['MIN', 'MIN'], s: ['SEG', 'SEG'] };
var DUR = 520;   // ms de cada virada

// A queda de uma aba, de 0..1 para 0..180 graus: sai devagar, chega rápido no batente e dá um pequeno rebote.
function queda(p) {
  if (p <= 0) return 0;
  if (p >= 1) return 180;
  var q = p / 0.78, r = (p - 0.78) / 0.22;
  return p < 0.78 ? 180 * (0.12 * q + 0.88 * q * q) : 180 - 13 * Math.sin(Math.PI * r) * (1 - r);
}
function el(tag, cls, texto) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texto != null) e.textContent = texto;
  return e;
}

export function montarContador(host) {
  if (host.gvParar || !host.attachShadow) return;
  var d = host.dataset, alvo = Date.parse(d.alvo || '2027-01-12T20:00:00-03:00');
  if (isNaN(alvo)) return;
  var un = /^(dhms|dhm|d)$/.test(d.unidades || '') ? d.unidades : 'dhms';
  var link = (d.link || '').trim();
  if (!/^(https?:\/\/|\/|#|\.\.?\/)/i.test(link)) link = '';
  var txt = { antes: d.antes || 'FALTAM', depois: d.depois || 'PARA A GRANDE VIRADA', botao: d.botao || 'FAÇA SUA INSCRIÇÃO', fim: d.fim || 'A GRANDE VIRADA COMEÇOU' };
  var calmo = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if (d.fonte !== 'nao' && !document.getElementById('gv-fonte')) {
    var fonte = el('link');
    fonte.id = 'gv-fonte';
    fonte.rel = 'stylesheet';
    fonte.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&display=swap';
    document.head.appendChild(fonte);
  }

  // A barra vive num shadow DOM: o CSS da página não mexe nela, e o dela não vaza para a página.
  var raiz = host.attachShadow({ mode: 'open' });
  var estilo = el('style');
  estilo.textContent = CSS;
  var barra = el('div', 'bar'), antes = el('span', 'txt antes', txt.antes), relogio = el('span', 'clock'), depois = el('span', 'txt depois', txt.depois);
  relogio.setAttribute('role', 'timer');
  var dias0 = Math.ceil(Math.max(0, alvo - Date.now()) / 864e5);
  var grupos = un.split('').map(function (k, gi, todos) {
    var g = el('span', 'grp'), linha = el('span', 'tiles'), n = k === 'd' ? Math.max(2, String(dias0).length) : 2, placas = [];
    if (gi) {   // os dois pontos entre um grupo e o próximo
      var sep = el('span', 'sep');
      sep.setAttribute('aria-hidden', 'true');
      sep.appendChild(el('i')); sep.appendChild(el('i'));
      relogio.appendChild(sep);
    }
    for (var i = 0; i < n; i++) {
      // quatro camadas por placa: o topo do próximo número espera atrás, a base do atual fica, o topo do atual cai, a base do próximo pousa
      var p = el('span', 'tile' + (gi === todos.length - 1 && i === n - 1 ? ' gold' : '')), L = [];
      ['up', 'down', 'up', 'down'].forEach(function (lado) {
        var c = el('span', 'f ' + lado), b = el('b'), s = el('i');
        c.appendChild(b); c.appendChild(s); p.appendChild(c);
        L.push({ c: c, b: b, s: s });
      });
      p.appendChild(el('span', 'seam'));
      p.setAttribute('aria-hidden', 'true');
      linha.appendChild(p);
      placas.push({ L: L, de: null, para: null, t0: 0 });
    }
    var rot = el('span', 'lab', NOMES[k][1]);
    rot.setAttribute('aria-hidden', 'true');
    g.appendChild(linha); g.appendChild(rot); relogio.appendChild(g);
    return { k: k, placas: placas, rot: rot };
  });
  barra.appendChild(antes); barra.appendChild(relogio); barra.appendChild(depois);
  if (link) {
    var botao = el('a', 'btn', txt.botao);
    botao.setAttribute('href', link);
    barra.appendChild(botao);
  }
  raiz.appendChild(estilo); raiz.appendChild(barra);

  function poe(l, on, ch, graus, sombra) {
    l.c.style.opacity = on ? 1 : 0;
    l.c.style.transform = on && Math.abs(graus) > 0.01 ? 'perspective(160px) rotateX(' + graus.toFixed(2) + 'deg)' : 'none';
    if (l.b.textContent !== ch) l.b.textContent = ch;
    l.s.style.opacity = on ? sombra.toFixed(3) : 0;
  }
  function pinta(pl, a) {   // a: quanto a aba que cai já girou, 0..180
    var rad = a * Math.PI / 180, sin = Math.sin(rad), cos = Math.cos(rad), prox = pl.para === null ? pl.de : pl.para;
    poe(pl.L[0], a > 0, prox, 0, 0.3 * Math.max(0, cos));
    poe(pl.L[1], true, pl.de, 0, 0.35 * Math.max(0, -cos));
    poe(pl.L[2], a < 90, pl.de, -a, 0.55 * sin);
    poe(pl.L[3], a >= 90, prox, 180 - a, 0.5 * sin);
  }
  var vivas = [], quadro = 0;
  function passo(agora) {
    quadro = 0;
    for (var i = vivas.length - 1; i >= 0; i--) {
      var pl = vivas[i], p = (agora - pl.t0) / DUR;
      if (p >= 1) { pl.de = pl.para; pl.para = null; vivas.splice(i, 1); pinta(pl, 0); }
      else pinta(pl, queda(Math.max(0, p)));
    }
    if (vivas.length) quadro = requestAnimationFrame(passo);
  }
  function vira(pl, ch, espera) {
    if (pl.para !== null) {   // uma virada ainda em curso pousa de uma vez
      pl.de = pl.para; pl.para = null;
      var i = vivas.indexOf(pl);
      if (i >= 0) vivas.splice(i, 1);
    }
    if (pl.de === null || calmo || document.hidden) { pl.de = ch; pinta(pl, 0); return; }
    pl.para = ch; pl.t0 = performance.now() + espera;
    vivas.push(pl);
    if (!quadro) quadro = requestAnimationFrame(passo);
  }

  function partes(resta) {
    if (un === 'd') return [Math.ceil(resta / 864e5)];
    if (un === 'dhm') { var m = Math.ceil(resta / 6e4); return [Math.floor(m / 1440), Math.floor(m % 1440 / 60), m % 60]; }
    var s = Math.floor(resta / 1e3);
    return [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  }
  function frase(min) {   // para leitores de tela, dita uma vez por minuto
    var a = Math.floor(min / 1440), b = Math.floor(min % 1440 / 60), c = min % 60;
    return a + (a === 1 ? ' dia, ' : ' dias, ') + b + (b === 1 ? ' hora e ' : ' horas e ') + c + (c === 1 ? ' minuto' : ' minutos');
  }
  var relogioTimer = 0, rotuloEm = -1;
  function acaba() {
    clearTimeout(relogioTimer);
    if (d.aoTerminar === 'ocultar') { host.style.display = 'none'; folga(0); return; }
    relogio.style.display = 'none'; depois.style.display = 'none';
    antes.textContent = txt.fim;
    folga(host.offsetHeight);
  }
  function bate() {
    clearTimeout(relogioTimer);
    var resta = alvo - Date.now();
    if (!(resta > 0)) { acaba(); return; }
    var v = partes(resta), mudou = 0;
    for (var g = grupos.length - 1; g >= 0; g--) {
      var G = grupos[g], s = String(v[g]);
      while (s.length < G.placas.length) s = '0' + s;
      s = s.slice(-G.placas.length);
      for (var i = G.placas.length - 1; i >= 0; i--) {
        var pl = G.placas[i], atual = pl.para === null ? pl.de : pl.para;
        if (atual !== s.charAt(i)) vira(pl, s.charAt(i), mudou++ * 55);   // da direita para a esquerda, uma depois da outra
      }
      G.rot.textContent = NOMES[G.k][v[g] === 1 ? 0 : 1];
    }
    var min = Math.ceil(resta / 6e4);
    if (min !== rotuloEm) { rotuloEm = min; relogio.setAttribute('aria-label', frase(min)); }
    var cada = un === 'dhms' ? 1e3 : un === 'dhm' ? 6e4 : 864e5;
    relogioTimer = setTimeout(bate, Math.min(resta % cada || cada, 3e4) + 20);
  }

  // Barra fixa no topo: abre no body uma folga da altura dela, para não cobrir a página.
  var fixo = d.fixo === 'sim', corpo = document.body, pad0 = fixo ? parseFloat(getComputedStyle(corpo).paddingTop) || 0 : 0;
  function folga(h) { if (fixo) corpo.style.paddingTop = (pad0 + h) + 'px'; }
  if (fixo) { host.style.position = 'fixed'; host.style.top = '0'; host.style.left = '0'; host.style.right = '0'; host.style.zIndex = '2147483000'; }
  function mede() {
    var w = host.getBoundingClientRect().width;
    barra.setAttribute('data-t', w >= 940 ? 'g' : w >= 600 ? 'm' : w >= 350 ? 'p' : 'pp');
    folga(host.offsetHeight);
  }
  var ro = window.ResizeObserver ? new ResizeObserver(mede) : null;
  if (ro) ro.observe(host); else window.addEventListener('resize', mede);
  function aoVoltar() { if (!document.hidden) bate(); }
  document.addEventListener('visibilitychange', aoVoltar);

  host.gvParar = function () {
    clearTimeout(relogioTimer);
    if (quadro) cancelAnimationFrame(quadro);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', mede);
    document.removeEventListener('visibilitychange', aoVoltar);
    if (fixo) corpo.style.paddingTop = pad0 ? pad0 + 'px' : '';
  };
  mede();
  bate();
}
