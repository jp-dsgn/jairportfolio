(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const C = window.CORREDOR || {};
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let L = 0; // 0 = português, 1 = inglês

  // guarda o português que já está no HTML
  const PT = { title: document.title, desc: $('meta[name=description]').content, alt: $('.retrato').alt };
  $$('[data-i]').forEach(e => PT[e.dataset.i] = e.textContent.trim());
  const tx = k => (L ? EN : PT)[k];

  /* ---------- efeitos de texto ---------- */
  const GL = 'ABCDEFGHKLMNPRSTUVXYZ0123456789/#';
  function decodifica(el, texto, ms = 650) {
    cancelAnimationFrame(el._d);
    if (calmo.matches) { el.textContent = texto; return; }
    const t0 = performance.now();
    (function q(t) {
      const n = lim((t - t0) / ms) * texto.length | 0;
      if (t - t0 >= ms) { el.textContent = texto; return; }
      let s = texto.slice(0, n);
      for (let i = n; i < texto.length; i++) s += /[\s,.;–/]/.test(texto[i]) ? texto[i] : GL[Math.random() * GL.length | 0];
      el.textContent = s; el._d = requestAnimationFrame(q);
    })(t0);
  }
  function divide(el, texto) {
    el.innerHTML = '';
    texto.split(' ').forEach((p, i) => {
      if (i) el.append(' ');
      const a = document.createElement('span'), b = document.createElement('span');
      a.className = 'pl'; b.textContent = p; a.append(b); el.append(a);
    });
    let y = null, l = -1;
    [...el.children].forEach(s => { if (s.offsetTop !== y) { y = s.offsetTop; l++; } s.style.setProperty('--l', l); });
  }
  const ve = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); ve.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });

  /* ---------- textos fixos ---------- */
  function fixos(anima) {
    document.documentElement.lang = L ? 'en' : 'pt-BR';
    document.title = tx('title'); $('meta[name=description]').content = tx('desc'); $('.retrato').alt = tx('alt');
    $('#destaques').setAttribute('aria-label', tx('n2'));
    const b = $('#idioma'); b.lang = L ? 'pt-BR' : 'en'; $('#idioma-txt').textContent = L ? 'MUDAR IDIOMA' : 'CHANGE LANGUAGE';
    $$('[data-i]').forEach(e => {
      const t = tx(e.dataset.i);
      if (e.dataset.split !== undefined) {
        const r = e.getBoundingClientRect(), perto = r.top < innerHeight && r.bottom > 0;
        e.classList.remove('on'); divide(e, t); void e.offsetWidth;
        if (perto && anima) requestAnimationFrame(() => e.classList.add('on')); else ve.observe(e);
      } else if (e.dataset.ler !== undefined) {
        e.innerHTML = t.split(' ').map(p => `<span>${p}</span>`).join(' ');
      } else if (anima && t.length < 60) decodifica(e, t, 450);
      else e.textContent = t;
    });
  }

  /* ---------- partes montadas ---------- */
  const abertos = { setor: 'agro', frente: 0 };
  function monta() {
    const u = k => UI[k][L];
    $('#slides').innerHTML = DESTAQUES.map((d, i) => {
      const p = PROJETOS[d.n - 1][L], tec = p.s[2][0].replace(/\.$/, '').split(', ').slice(0, 4).join(', ');
      const l = [[u('periodo'), p.per], [u('funcao'), p.role], [u('stack'), tec], [d.k[L], d.v[L]]];
      return `<article class="slide"><div class="cx"><div class="num">${String(i + 1).padStart(2, '0')}</div><p class="emp">${p.co.split(' / ')[0]}</p></div>
        <div class="meio"><h3 data-t="${d.t[L]}"></h3><p>${p.s[0][0]}</p><button class="bt" type="button" data-p="${d.n}">${u('ver')}</button></div>
        <dl>${l.map(x => `<div><dt>${x[0]}</dt><dd data-t="${x[1]}">${x[1]}</dd></div>`).join('')}</dl></article>`;
    }).join('');
    $$('.slide h3').forEach(h => divide(h, h.dataset.t));
    $('#passos').innerHTML = DESTAQUES.map((d, i) => { const n = PROJETOS[d.n - 1][L].co.split(' / ')[0]; return `<button type="button" data-n="0${i + 1}" data-s="${i}">${n}</button>`; }).join('');
    $('#nums').innerHTML = NUMEROS.map(n => `<div><dt>${n[1][L]}</dt><dd data-t="${n[0][L]}">${n[0][L]}</dd></div>`).join('');
    $$('#nums dd').forEach(d => vn.observe(d));
    $('#eras').innerHTML = ERAS.map((e, i) => `<li><button type="button" data-e="${i}"><span>${e[0]}</span><span>${e[1][L]}</span></button></li>`).join('');
    $('#papel').innerHTML = ERAS.map(e => `<section><div class="ano">${e[0]}</div><h3>${e[1][L]}</h3><p>${e[2][L]}</p></section>`).join('');
    $('#setores').innerHTML = Object.keys(NOMES_SETOR).map(k => {
      const on = abertos.setor === k;
      return `<div class="setor${on ? ' on' : ''}" data-k="${k}"><button type="button" aria-expanded="${on}"><strong>${NOMES_SETOR[k][L]}</strong><em>${SETORES[k].length} ${u('proj')}</em></button>
        <div class="gaveta"><ul>${SETORES[k].map(n => { const p = PROJETOS[n - 1][L]; return `<li><button type="button" data-p="${n}"><b>${p.co}</b><span>${p.t}</span><i>${p.per.replace(/ \(.*/, '')}</i></button></li>`; }).join('')}</ul></div></div>`;
    }).join('');
    $('#frentes').innerHTML = FRENTES.map((f, i) => {
      const on = abertos.frente === i;
      return `<div class="frente${on ? ' on' : ''}"><button type="button" aria-expanded="${on}">${f[0][L]}<span class="mais"></span></button><div class="gaveta"><div class="tres">${[1, 2, 3].map(j => `<div><h4>${UI.frente[L][j - 1]}</h4><p>${f[j][L]}</p></div>`).join('')}</div></div></div>`;
    }).join('');
    $('#comps').innerHTML = COMPETENCIAS.map(c => `<div><dt>${c[0][L]}</dt><dd>${c[1][L]}</dd></div>`).join('');
    ativo = era = -1;
  }
  const vn = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { vn.unobserve(e.target); decodifica(e.target, e.target.dataset.t, 900); } }), { rootMargin: '0px 0px -10% 0px' });

  /* ---------- rolagem ---------- */
  let ativo = -1, era = -1;
  const dest = $('#destaques'), traj = $('#trajetoria'), hero = $('#inicio'), cont = $('#contato'), ret = $('.retrato'), papel = $('#papel'), saida = $('.saida'), cab = $('#cabeca'), fala = $('.fala');
  const prog = s => { const r = s.getBoundingClientRect(); return lim(-r.top / (r.height - innerHeight)); };
  const naTela = s => { const r = s.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  const CAM = [{ x: -.55, yaw: .22 }, { x: .6, yaw: -.3 }, { x: 0, yaw: 0 }, { x: -.8, yaw: .46 }, { x: .35, yaw: -.12 }];

  function rola() {
    const y = scrollY, vh = innerHeight;
    const h = naTela(hero), d = naTela(dest), c = naTela(cont);
    C.visivel = d || c;
    if (h) {
      if (innerWidth > 960 && !calmo.matches) ret.style.transform = `translateY(${y * .12}px)`; else ret.style.transform = '';
    }
    if (d) {
      const i = vez;
      C.z = 6 + i * 5; C.x = CAM[i].x; C.yaw = CAM[i].yaw; C.luz = 1.5;
      if (i !== ativo) {
        ativo = i;
        $$('.slide').forEach((s, k) => {
          const on = k === i; s.classList.toggle('on', on); s.inert = !on;
          if (on) $$('dd', s).forEach((e, m) => decodifica(e, e.dataset.t, 500 + m * 180));
        });
        $$('#passos button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i); });
      }
    }
    if (c && !d && !h) { C.z = 60 + y * .001; C.x = 0; C.yaw = 0; C.luz = .9; }

    if (naTela(fala)) {
      const r = fala.getBoundingClientRect(), k = lim((vh * .82 - r.top) / (r.height + vh * .3)), sp = fala.children;
      for (let i = 0; i < sp.length; i++) sp[i].classList.toggle('lido', calmo.matches || i / sp.length < k);
    }
    if (naTela(traj)) {
      const p = prog(traj), secs = papel.children, n = secs.length, a = p * n, i = Math.min(n - 1, a | 0);
      const f = lim((a - i) / .62), suave = f * f * (3 - 2 * f);
      const s = secs[i], impresso = s.offsetTop + (i ? 0 : 60) + (s.offsetHeight - (i ? 0 : 60)) * suave;
      papel.style.transform = `translateY(${-impresso}px)`;
      const lin = impresso / 34, z = Math.abs((lin % 2) - 1); // a cabeça vai e volta a cada linha
      cab.style.transform = `translateX(${z * (saida.clientWidth - 60)}px)`;
      if (i !== era) { era = i; $$('#eras button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i); }); }
    }
    $('.topo').classList.toggle('cheio', !h && !d);
    let sec = '';
    $$('.topo nav a').forEach(a => { if ($(a.hash).getBoundingClientRect().top < vh * .45) sec = a.hash; });
    $$('.topo nav a').forEach(a => a.classList.toggle('aqui', a.hash === sec));
  }
  let pede = true;

  /* destaques: passam sozinhos enquanto visíveis; clicar ou deslizar o dedo assume o controle */
  const TEMPO = 8000; let vez = 0, corrido = 0, auto = !calmo.matches, antes = 0;
  const mostra = (i, manual) => { vez = (i + DESTAQUES.length) % DESTAQUES.length; corrido = 0; if (manual) auto = false; pede = true; };
  function passa(t) {
    const dt = Math.min(100, t - antes); antes = t;
    const r = dest.getBoundingClientRect(), vista = r.top < innerHeight * .5 && r.bottom > innerHeight * .5;
    const parado = dest.matches(':hover') || dest.matches(':focus-within') || ficha.open;
    if (auto && vista && !parado) { corrido += dt; if (corrido >= TEMPO) mostra(vez + 1); }
    $('#barra').style.transform = `scaleX(${(vez + (auto ? corrido / TEMPO : 1)) / DESTAQUES.length})`;
  }
  let tx0 = 0, ty0 = 0;
  dest.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
  dest.addEventListener('touchend', e => { const a = e.changedTouches[0].clientX - tx0, b = e.changedTouches[0].clientY - ty0; if (Math.abs(a) > 50 && Math.abs(a) > Math.abs(b) * 1.5) { mostra(vez + (a < 0 ? 1 : -1), true); $('#arraste').classList.add('visto'); } }, { passive: true });
  addEventListener('scroll', () => pede = true, { passive: true });
  let larg = innerWidth;
  addEventListener('resize', () => { pede = true; if (innerWidth !== larg) { larg = innerWidth; $$('[data-split]').forEach(e => { const on = e.classList.contains('on'); divide(e, tx(e.dataset.i)); e.classList.toggle('on', on); }); $$('.slide h3').forEach(h => divide(h, h.dataset.t)); } });
  requestAnimationFrame(function anda(t) { if (pede) { pede = false; rola(); } passa(t || 0); if (C.quadro) C.quadro(t || 0); requestAnimationFrame(anda); });

  const vai = (s, i, n) => { const h = s.offsetHeight - innerHeight; scrollTo({ top: s.offsetTop + h * (i + .72) / n }); };

  /* ---------- ficha do projeto ---------- */
  const ficha = $('#ficha'); let atual = 1;
  function pinta() {
    const p = PROJETOS[atual - 1][L], S = UI.secoes[L];
    $('#ficha-n').textContent = `${atual} ${UI.de[L]} ${PROJETOS.length}`;
    $('#ficha-c').innerHTML = `<h2 id="ficha-t">${p.co}</h2><p class="sub">${p.t}</p><dl><dt>${UI.periodo[L]}</dt><dd>${p.per}</dd><dt>${UI.funcao[L]}</dt><dd>${p.role}</dd></dl>` +
      p.s.map((s, i) => `<h3>${S[i]}</h3>` + s.map(x => `<p${i === 2 ? ' class="tec"' : ''}>${x}</p>`).join('')).join('');
    $('#ficha-c').scrollTop = 0;
  }
  const troca = d => { atual = (atual - 1 + d + PROJETOS.length) % PROJETOS.length + 1; pinta(); };
  $('#ant').onclick = () => troca(-1); $('#prox').onclick = () => troca(1); $('#fecha').onclick = () => ficha.close();
  ficha.addEventListener('click', e => { if (e.target === ficha) ficha.close(); });
  ficha.addEventListener('keydown', e => { if (e.key === 'ArrowRight') troca(1); if (e.key === 'ArrowLeft') troca(-1); });

  document.addEventListener('click', e => {
    const p = e.target.closest('[data-p]'); if (p) { atual = +p.dataset.p; pinta(); ficha.showModal(); $('#ficha-c').focus(); return; }
    const s = e.target.closest('[data-s]'); if (s) return mostra(+s.dataset.s, true);
    const r = e.target.closest('[data-e]'); if (r) return vai(traj, +r.dataset.e, ERAS.length);
    const g = e.target.closest('.setor>button,.frente>button');
    if (g) {
      const cx = g.parentNode, on = !cx.classList.contains('on'), y0 = g.getBoundingClientRect().top, t0 = performance.now();
      [...cx.parentNode.children].forEach(o => { const a = o === cx && on; o.classList.toggle('on', a); o.firstElementChild.setAttribute('aria-expanded', a); });
      if (cx.dataset.k) abertos.setor = on ? cx.dataset.k : ''; else abertos.frente = on ? [...cx.parentNode.children].indexOf(cx) : -1;
      am.classList.remove('on');
      // segura o título clicado no lugar enquanto a gaveta de cima fecha
      let para = false; const solta = () => para = true;
      addEventListener('wheel', solta, { once: true, passive: true }); addEventListener('touchstart', solta, { once: true, passive: true });
      (function segura() { const d = g.getBoundingClientRect().top - y0; if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' }); if (!para && performance.now() - t0 < 700) requestAnimationFrame(segura); })();
    }
  });

  /* ---------- folha que segue o cursor nos setores ---------- */
  const am = $('#amostra');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calmo.matches) {
    let ax = 0, ay = 0, bx = 0, by = 0;
    $('#setores').addEventListener('pointermove', e => {
      const b = e.target.closest('.setor>button'), k = b && b.parentNode;
      if (!k || k.classList.contains('on')) return am.classList.remove('on');
      bx = Math.min(e.clientX + 26, innerWidth - 300); by = Math.min(e.clientY - 60, innerHeight - 260);
      if (am.dataset.k !== k.dataset.k + L) { am.dataset.k = k.dataset.k + L; am.innerHTML = [...new Set(SETORES[k.dataset.k].map(n => PROJETOS[n - 1][L].co.split(' / ')[0]))].map(n => `<div>${n}</div>`).join(''); }
      if (!am.classList.contains('on')) { ax = bx; ay = by; am.classList.add('on'); }
    });
    $('#setores').addEventListener('pointerleave', () => am.classList.remove('on'));
    addEventListener('scroll', () => am.classList.remove('on'), { passive: true });
    (function s() { if (am.classList.contains('on')) { ax += (bx - ax) * .14; ay += (by - ay) * .14; am.style.transform = `translate(${ax}px,${ay}px)`; } requestAnimationFrame(s); })();
  }

  /* ---------- menu, contato, idioma ---------- */
  const menu = $('#menu'), am2 = $('#abre-menu');
  const poeMenu = v => { menu.classList.toggle('on', v); am2.setAttribute('aria-expanded', v); am2.textContent = v ? tx('d3') : 'Menu'; };
  am2.onclick = () => poeMenu(!menu.classList.contains('on'));
  menu.addEventListener('click', () => poeMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') poeMenu(false); });

  $('#copiar').onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText('jair.santos@gmail.com'); } catch { const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); getSelection().removeAllRanges(); getSelection().addRange(r); return; }
    b.textContent = UI.copiado[L]; setTimeout(() => b.textContent = tx('f3'), 1800);
  };
  $('#form').addEventListener('submit', e => {
    e.preventDefault(); const f = new FormData(e.target), emp = f.get('empresa');
    const corpo = `${f.get('msg')}\n\n${f.get('nome')}${emp ? '\n' + emp : ''}`;
    location.href = `mailto:jair.santos@gmail.com?subject=${encodeURIComponent(UI.assunto[L] + ': ' + f.get('nome'))}&body=${encodeURIComponent(corpo)}`;
  });

  function idioma(n, anima) {
    // mantém o leitor no mesmo ponto da página, mesmo que os textos mudem de tamanho
    const secs = $$('main>section'), s = secs.filter(x => x.getBoundingClientRect().top <= innerHeight * .3).pop() || secs[0];
    const r = s.getBoundingClientRect(), f = -r.top / r.height;
    L = n; fixos(anima); monta();
    if (anima) { scrollTo({ top: s.offsetTop + f * s.offsetHeight, behavior: 'instant' }); try { localStorage.setItem('idioma', n ? 'en' : 'pt'); } catch {} }
    if (ficha.open) pinta();
    poeMenu(false);
    pede = true;
  }
  $('#idioma').onclick = () => idioma(L ? 0 : 1, true);

  let ini = new URLSearchParams(location.search).get('lang');
  if (!ini) try { ini = localStorage.getItem('idioma'); } catch {}
  const comeca = () => idioma(ini === 'en' ? 1 : 0, false);
  comeca();
  // as linhas dos títulos dependem da fonte: recalcula quando ela chega
  if (document.fonts) document.fonts.ready.then(() => $$('[data-split]').forEach(e => { let y = null, l = -1; [...e.children].forEach(s => { if (s.offsetTop !== y) { y = s.offsetTop; l++; } s.style.setProperty('--l', l); }); }));
})();
