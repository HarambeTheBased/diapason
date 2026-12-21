/* ===== INTERFAZ 4: sesión diaria, modo bus, ajustes y arranque ===== */
const RATE = () => {
  const x = { mat: puesto().mat };
  return `<div class="rate"><button data-v="0">${pua('triste', 34, { x })}Cuesta</button><button data-v="1">${pua('normal', 34, { x })}Bien</button><button data-v="2">${pua('feliz', 34, { x })}Fácil</button></div>`;
};
// Monta la sesión del día. Rota con periodos distintos para que no se repita
const minus = x => x.charAt(0).toLowerCase() + x.slice(1),
  lista = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]);
function sess(off = 0) {
  const S = St.S,
    t = St.iso();
  if (!off && S.sess && S.sess.d == t && S.sess.mes == S.mes && S.sess.min == S.set.min) return S.sess;
  const m = mes(),
    n = Object.keys(S.days).filter(d => d >= S.mIni && S.days[d].x > 0 && d < t).length + off,
    A = (a, k = 0) => a[(n + k) % a.length];
  const sc7 = m.sc.find(s => T.sdeg(s).length == 7) || 'ionian',
    ex = n % 4 == 3 ? 'R' + ((n >> 2) % EX.rh.length) : n % 7 == 5 ? 'A' + (n % EX.ar.length) : 'H' + A(m.han),
    M = { 10: [2, 1, 3, 2, 2, 0], 12: [2, 2, 3, 2, 3, 0], 15: [2, 2, 3, 3, 3, 2] }[S.set.min] || [2, 2, 3, 2, 3, 0];
  const va = A(m.va),
    ks = A(m.ks),
    so = LS.find(l => l.id == m.so),
    ps = Math.min(6, Math.floor(n / 2) % 7),
    tp = A(m.tp),
    zo = m.st.length > 3 ? m.st : Cd.zona().slice(-2),
    fixK = ['aaba', 'fri', 'doro', 'folia', 'vacas'].includes(va);
  const b = [
    {
      k: 'tec',
      t: 'Calentar',
      s:
        ex[0] == 'R'
          ? `${exName(ex)}: ${EX.rh[ex.slice(1)]}`
          : `${exName(ex)} en ${lat(ks)} ${ex[0] == 'H' ? T.SC[sc7][1].toLowerCase() : ''}, forma ${A(m.sh)}`.replace(' ,', ','),
      m: M[0],
      id: ex,
      root: ks,
      sh: A(m.sh),
      sc: sc7
    },
    {
      k: 'mas',
      t: 'Mástil',
      s:
        zo.length > 5
          ? 'Las seis cuerdas: doce notas con metrónomo'
          : `${zo.length > 1 ? 'Cuerdas' : 'Cuerda'} ${lista(zo)}: doce notas con metrónomo`,
      m: M[1],
      st: zo
    },
    {
      k: 'imp',
      t: 'Improvisar',
      s: `${PR[va].t} en ${lat(fixK ? PR[va].k : ks)}`,
      m: M[2],
      pr: va,
      kk: fixK ? PR[va].k : ks,
      sh: A(m.sh, 1),
      cons: (n * 5 + S.mes) % CONS.length
    },
    { k: 'arm', t: 'Acordes en la mano', s: `${TP[tp].t}. Ritmo: ${minus(CPR[m.cp].t)}`, m: M[3], tp, kk: A(m.ks, 1), cp: m.cp },
    { k: 'tema', t: so ? so.t : m.ch ? CH[m.ch].t : PR[m.va[0]].t, s: PASOS[ps], m: M[4], so: m.so, ch: m.ch, va: m.va[0], ps, n }
  ];
  if (M[5]) b.push({ k: 'com', t: 'Componer', s: RETO[(n * 3) % RETO.length][0], m: M[5], id: (n * 3) % RETO.length });
  const r = { d: t, mes: S.mes, min: S.set.min, b };
  if (!off) {
    const v = S.sess;
    if (v && v.d == t && v.mes == S.mes)
      b.forEach(x => {
        const y = v.b.find(y => y.k == x.k && y.ok);
        if (y) {
          x.ok = 1;
          x.v = y.v;
        }
      });
    S.sess = r;
    if (S.t) St.save();
  }
  return r;
}
V.sesion = {
  n: 'Sesión',
  full: 1,
  f(a) {
    const s = sess(),
      i =
        a != null && a !== ''
          ? +a
          : Math.max(
              0,
              s.b.findIndex(b => !b.ok)
            ),
      all = s.b.every(b => b.ok);
    if (all && a == null) return fin(s);
    const b = s.b[i];
    return {
      t: `${i + 1} de ${s.b.length}`,
      r: `<span class="clk" id="ck">${b.m}:00</span>`,
      h: `<div class="ss"><div class="sp">${s.b.map((x, j) => `<button data-j="${j}" class="${x.ok ? 'ok' : ''} ${j == i ? 'on' : ''}" aria-label="${x.t}"></button>`).join('')}</div><div class="ssb" id="sb"><h2>${esc(b.t)}</h2><p class="dim">${b.s}</p><div id="x"></div></div>${RATE()}</div>`,
      on(e) {
        awake(true);
        const x = $('#x', e);
        let tb, ci;
        const t0 = Date.now();
        clearInterval(App.clk);
        App.clk = setInterval(() => {
          const c = $('#ck');
          if (!c || !document.contains(x)) return clearInterval(App.clk);
          const l = Math.round(b.m * 60 - (Date.now() - t0) / 1000);
          c.textContent = `${l < 0 ? '+' : ''}${Math.floor(Math.abs(l) / 60)}:${String(Math.abs(l) % 60).padStart(2, '0')}`;
          c.classList.toggle('ov', l <= 0);
        }, 500);
        if (b.k == 'tec') uiEx(x, { id: b.id, root: b.root, sh: b.sh, sc: b.sc, sel: 0, tb: t => (tb = t) });
        else if (b.k == 'mas') ci = uiCirc(x, { st: b.st });
        else if (b.k == 'imp') uiPista(x, { pr: b.pr, k: b.kk, sh: b.sh, cons: CONS[b.cons] });
        else if (b.k == 'arm') uiArm(x, b);
        else if (b.k == 'tema') {
          if (b.so) {
            const cp = CPR[mes().cp];
            x.innerHTML = `<div class="note"><b>Hoy</b> ${['Sin guitarra: oído y vista.', 'Digítala en una sola zona del mástil.', 'Quita «Melodía» y toca solo raíces en 1 y 3.', `${cp.t}. ${cp.w}`, 'Melodía en cuerdas 1–2; el shell, en los huecos.', CONS[(b.n * 3) % CONS.length], 'Cierra los ojos una vuelta entera.'][b.ps]}</div><div id="y"></div>`;
            uiCancion($('#y', x), { id: b.so, sg: b.ps > 0 && LS.find(l => l.id == b.so).mk ? 0 : 'todo' });
          } else if (b.ch) {
            x.innerHTML =
              '<div class="sheet" id="pt"></div><div class="tg"><button class="chip" id="pl">Escuchar el himno</button></div><div id="y"></div>';
            const c = CH[b.ch],
              R = Sc.chant($('#pt', x), chSyl(c), { flat: c.fl });
            $('#pl', x).onclick = () =>
              Au.play({ gen: () => chEv(c), bpm: 96, loops: 1, onEv: (v, o) => v.ix.forEach(q => Sc.on(R, q, o)) });
            uiPista($('#y', x), { pr: 'doro', sh: 'A' });
          } else uiPista(x, { pr: b.va, k: PR[b.va].k, sh: 'E', cons: PASOS[b.ps] });
        } else
          ((x.innerHTML = `<div class="note"><b>Idea</b> ${b.s}</div><div class="btns"><button class="btn pri" id="idb">Escribirla</button><button class="btn" data-go="leccion" data-arg="${LEO.coral.find(l => (St.S.les[l] || 0) < 2) || 'c16'}">Mi lección coral</button><button class="btn" data-go="componer">Mis obras</button></div>`),
            ($('#idb', x).onclick = () => idea(b.id)));
        $$('[data-j]', e).forEach(q => (q.onclick = () => go('sesion', q.dataset.j, 1)));
        $$('.rate button', e).forEach(
          q =>
            (q.onclick = () => {
              const v = +q.dataset.v;
              if (b.k == 'tec' && tb) rateEx(b.id, tb.bpm, v);
              const f = !b.ok;
              b.ok = 1;
              b.v = v;
              St.mins(Math.min(b.m * 2, (Date.now() - t0) / 6e4));
              if (f) {
                xp(15);
                gana(5);
              }
              if (ci) ci.flush(v);
              const nx = s.b.findIndex(z => !z.ok);
              if (nx < 0) {
                const S = St.S;
                if (f) {
                  S.ses = (S.ses || 0) + 1;
                  gana(20);
                  xp(30);
                }
                const r = St.repara();
                awake(false);
                go('sesion', null, 1);
                fiesta(34);
                rachaHoy();
                mira();
                if (r) toast(`Racha recuperada: ${r} días`, 3200);
              } else go('sesion', nx, 1);
            })
        );
      }
    };
  }
};
const dato = (c, t, v) => `<div class="dato" style="--k:var(--${c})"><small>${t}</small><b>${v}</b></div>`;
function fin(s) {
  const k = St.streak(),
    nx = sess(1),
    d = St.day();
  return {
    t: 'Sesión completa',
    r: ' ',
    h: `<div class="ss"><div class="ssb mid">${pua('feliz', 150, { a: 'baila', toc: 1 })}<h2>${k == 1 ? '¡Primer día!' : '¡Hecho!'}</h2><div class="datos">${dato('oro', 'Puntos', d.x)}${dato('azul', 'Minutos', d.m < 1 ? '<1' : Math.round(d.m))}${dato('ko', 'Racha', k + (k == 1 ? ' día' : ' días'))}</div><p class="hoyco">Hoy has ganado ${corch(d.k || 0)}</p>${week()}<div class="grp lft"><div class="pad"><b>Mañana</b><p>${nx.b[0].s}. ${nx.b[2].s}, con esta consigna: ${minus(CONS[nx.b[2].cons])}</p></div></div><div class="btns col"><button class="btn pri" data-go="hoy">Terminar</button><button class="btn" data-go="bus">Una vuelta de retos</button><button class="btn" data-go="componer">Componer un rato</button></div></div></div>`
  };
}
// Acordes en la mano: ejemplo del tema, transportado, con banda sin piano y ritmo escrito
function uiArm(e, o) {
  const t = TP[o.tp],
    x = t.ej.find(z => z.c) || TP.shell.ej[0],
    xi0 = x;
  let k = o.kk,
    lib = x.lib || 'shell',
    cp = o.cp,
    xi = x;
  const draw = () => {
    const iv = T.ivl(xi.k || 'C', k),
      cs = xi.c.map(c => T.trC(c, iv)),
      V2 = T.chain(cs, lib),
      seq = cs.length == 3 ? [0, 1, 2, 2] : cs.map((_, i) => i),
      pr = seq.map(i => [{ s: cs[i], t: 0, d: 4 }]);
    e.innerHTML = `<p class="lead"><b>${t.t}</b> en ${lat(k)}</p><div class="bxs wrap" id="bx">${V2.map((v, i) => `<button data-x="${i}">${Sc.box(v, { n: T.ctext(v.c || cs[i], St.S.set.cif), c: v.c || cs[i], deg: 1, z: 1.15 })}</button>`).join('')}</div><div class="sheet" id="rh"></div><p class="cap">${CPR[cp].t}. ${CPR[cp].w}</p><div id="tb"></div><div class="opts">${sel('ak', KEYS, k, 'Tono')}${sel(
      'ar',
      Object.keys(CPR).map(c => [c, CPR[c].t]),
      cp,
      'Ritmo'
    )}</div><div class="tg"><button class="chip" id="gu">Guitarra guía</button><button class="chip" id="ot">Otra forma</button></div>`;
    Sc.engrave($('#rh', e), Cd.rhy(CPR[cp].m + '|' + CPR[cp].m), { scale: 0.8 });
    let gu = 0;
    const bx = $$('#bx button', e);
    bx.forEach((b, i) => (b.onclick = () => Au.one(T.frm(V2[i]), 'gtr', 2, 0.03)));
    const bo = cp == 'bo';
    const tb = tbar($('#tb', e), {
      bpm: o.bpm || 88,
      change: b => (o.bpm = b),
      play: (b, h) =>
        Au.play({
          nom: t.t,
          gen: q => {
            const g = Band.make(pr, { style: bo ? 'bossa' : 'swing', parts: { c: 0 }, seed: q + 1 });
            const ev = gu
              ? pr.flatMap((_, i) => CPR[cp].r.flatMap(([t, d]) => T.frm(V2[seq[i]]).map(m => ({ t: i * 4 + t, d, i: 'gtr', m, v: 0.55 }))))
              : [];
            return { len: g.len, ev: [...g.ev, ...ev].sort((a, b) => a.t - b.t) };
          },
          bpm: b,
          count: 4,
          loops: 0,
          sw: bo ? 0 : 1,
          ...h,
          onBeat: q => {
            tb.beat(q);
            const i = seq[Math.floor(q / 4) % seq.length];
            bx.forEach((c, j) => c.classList.toggle('on', j == i));
          }
        })
    });
    $('#gu', e).onclick = z => {
      gu ^= 1;
      z.target.classList.toggle('on', !!gu);
      if (tb.on) {
        tb.stop();
        tb.start();
      }
    };
    $('#ot', e).onclick = () => {
      tb.stop();
      const L = t.ej.filter(z => z.c);
      if (L.length > 1) xi = L[(L.indexOf(xi) + 1) % L.length];
      lib = L.length > 1 ? xi.lib || 'shell' : lib == 'shell' ? 'four' : 'shell';
      draw();
    };
    $('#ak', e).onchange = z => {
      tb.stop();
      k = z.target.value;
      draw();
    };
    $('#ar', e).onchange = z => {
      tb.stop();
      cp = z.target.value;
      draw();
    };
  };
  draw();
}

// Mástil vertical con casillas grandes para tocar con el dedo
const vneck = () => {
  const st = St.S.set.left ? [1, 2, 3, 4, 5, 6] : [6, 5, 4, 3, 2, 1];
  return `<div class="vn">${[...Array(13)].map((_, f) => `<i>${[3, 5, 7, 9, 12].includes(f) ? f : ''}</i>${st.map(s => `<button data-tap="${s}.${f}" class="${f ? '' : 'al'} ${f % 12 == 0 && f ? (s == 5 || s == 2 ? 'in' : '') : [3, 5, 7, 9].includes(f) && s == (St.S.set.left ? 3 : 4) ? 'mk' : ''}" aria-label="${s}ª cuerda, traste ${f}"><u style="width:${[0, 1, 1.3, 1.7, 2.1, 2.7, 3.4][s]}px;--q:var(--s${s})"></u></button>`).join('')}`).join('')}</div>`;
};

V.mano = {
  n: 'En la mano',
  f(id) {
    const m = mes();
    return {
      t: 'En la mano',
      h: '<div id="x"></div>',
      on(e) {
        uiArm($('#x', e), { tp: id || m.tp[0], kk: m.ks[0], cp: m.cp });
      }
    };
  }
};

// ---- MODO BUS ----
// La vuelta: cada acierto es un compás que toca la banda. Doce cierran una rueda y encienden un tono del círculo
const TON = ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'F#', 'B', 'E', 'A', 'D', 'G'];
const Vu = {
  get v() {
    return St.S.vu || Vu.nueva();
  },
  nueva() {
    const S = St.S,
      ok = p => PR[p] && !PR[p].ts && 12 % Band.prog(PR[p].ch).length == 0,
      a = [...new Set([...mes().va, 'cjam', 'bl12', 'bljazz', 'blmin', 'shuf'])].filter(ok);
    if (TON.every(k => (S.tn || {})[k])) S.tn = {};
    const k = TON.find(k => !(S.tn || {})[k]),
      b = a.length > 1 ? a.filter(p => p != S.vu?.p) : a;
    return (S.vu = { n: 0, k, p: b[Math.floor(Math.random() * b.length)], s: 1 + Math.floor(Math.random() * 90) });
  },
  rueda(v) {
    const p = PR[v.p],
      r = Band.trProg(Band.prog(p.ch), T.ivl(p.k, v.k));
    return [...Array(12)].map((_, i) => r[i % r.length]);
  },
  nom: v => `${PR[v.p].t} en ${lat(v.k)}`,
  op(v) {
    const p = PR[v.p];
    return {
      bpm: Math.round(p.bpm * (p.st == 'balada' ? 1.2 : 1.12)),
      loops: 1,
      sw: ['swing', 'balada', 'shuffle'].includes(p.st) ? 1 : 0,
      vu: 1
    };
  },
  compas(v, i, capas) {
    const g = Band.make(Vu.rueda(v), { style: PR[v.p].st, seed: v.s, parts: { b: 1, d: capas > 1, c: capas > 2 }, k: v.k, sc: PR[v.p].sc })
      .ev.filter(e => e.t >= i * 4 && e.t < i * 4 + 4)
      .map(e => ({ ...e, t: e.t - i * 4 }));
    Au.play({ gen: () => ({ ev: g, len: 4 }), ...Vu.op(v) });
  },
  entera(v) {
    const r = Vu.rueda(v),
      g = Band.make(r, { style: PR[v.p].st, seed: v.s, k: v.k, sc: PR[v.p].sc }),
      c = r[0][0].s,
      b = Band.near(T.pc(T.note(T.parse(c).r)), 43, 36, 50),
      f = [
        { t: 48, d: 3, i: 'bass', m: b, v: 0.85 },
        { t: 48, d: 0.2, i: 'kk', m: 0, v: 0.4 },
        { t: 48, d: 0.2, i: 'rd', m: 0, v: 0.5 },
        ...Band.comp(c, null, null).map(m => ({ t: 48, d: 3.2, i: 'ep', m, v: 0.5 }))
      ];
    Au.play({ gen: () => ({ ev: [...g.ev, ...f], len: 52 }), ...Vu.op(v) });
  },
  tira() {
    const v = Vu.v,
      n = Math.min(v.n, 12),
      r = Vu.rueda(v);
    return `<div class="vt"><b>${Vu.nom(v)}</b><span>${n ? `c. ${n} · ${C(r[n - 1][0].s)}` : '12 aciertos = una vuelta'}</span></div><div class="vl" role="img" aria-label="${n} de 12 compases">${r.map((_, i) => `<i class="${i < n ? 'on' : ''} ${i == n - 1 ? 'ul' : ''}"></i>`).join('')}</div>`;
  }
};
// Círculo de quintas con los tonos conseguidos
const circ = (tn, k) => {
  const P = i => [110 + 84 * Math.sin((i * Math.PI) / 6), 110 - 84 * Math.cos((i * Math.PI) / 6)],
    o = [0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(i => TON[i]),
    n = TON.filter(t => tn[t]).length;
  return `<div class="circ"><svg viewBox="0 0 220 220" role="img" aria-label="${n} de 12 tonos">${o
    .map((t, i) => {
      const [x, y] = P(i);
      return `<g class="${tn[t] ? 'on' : ''} ${t == k ? 'ul' : ''}"><circle cx="${x}" cy="${y + 3}" r="21" class="e"/><circle cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${y + 5.5}">${lat(t)}</text></g>`;
    })
    .join('')}</svg><div>${pua('feliz', 84, { din: 1 })}<b>${n} de 12</b></div></div>`;
};
V.bus = {
  n: 'Bus',
  full: 1,
  f(a) {
    const ty = a ? a.split(',').filter(t => Cd.G[t]) : null;
    return {
      t: ty ? 'Práctica' : 'En el bus',
      r: `<button class="nb" id="mu">${St.S.set.mute ? 'Con sonido' : 'Sin sonido'}</button>`,
      h: `<div class="vu" id="vu">${Vu.tira()}</div><div class="fl" id="fl"></div>`,
      on(e) {
        feed($('#fl', e), ty);
      }
    };
  }
};
function feed(fl, ty) {
  const S = St.S,
    hist = [],
    bad = [];
  let n = 0,
    okc = 0,
    combo = 0,
    act = null,
    t0 = Date.now(),
    tv = Date.now(),
    ult = 0,
    pend = null;
  const tope = () => S.set.top && (St.day().v || 0) >= S.set.top,
    tarde = () => {
      const h = new Date().getHours();
      return h >= 23 || h < 6;
    };
  const spend = () => {
      St.mins(Math.min(30, (Date.now() - tv) / 1000) / 60);
      tv = Date.now();
    },
    tira = ok => {
      const u = $('#vu');
      if (u) {
        u.innerHTML = Vu.tira();
        u.classList.remove('si');
        if (ok) {
          void u.offsetWidth;
          u.classList.add('si');
        }
      }
    };
  const add = c => {
    let b;
    if (!c) {
      if (n - ult >= 20) {
        ult = n;
        c = { stop: 1 };
      } else if ((b = bad.find(b => n - b.n >= 5))) {
        bad.splice(bad.indexOf(b), 1);
        c = Cd.make(b.id);
      } else c = Cd.next({ types: ty, hist });
    }
    if (c.id) hist.push(c.id);
    const d = document.createElement('section');
    d.className = 'cd';
    d._c = c;
    d._b = b;
    fl.appendChild(d);
    paint(d, c);
    io.observe(d);
    // las tarjetas viejas se vacían sin quitarlas: así el scroll no salta
    const v = fl.children[fl.children.length - 14];
    if (v && v._c) {
      io.unobserve(v);
      v._c = null;
      v.innerHTML = '<div class="ci"><p class="dim mid" style="margin:auto">Ya vista</p></div>';
    }
  };
  const cambia = (d, c) => {
    const s = d.nextElementSibling;
    if (s) {
      io.unobserve(s);
      if (s._c?.id && hist[hist.length - 1] == s._c.id) hist.pop();
      if (s._b) bad.push(s._b);
      s.remove();
    }
    add(c);
  };
  const nxt = d => {
    const s = d.nextElementSibling;
    if (s) s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  const ci = h => `<div class="ci">${h}</div>`;
  function alto(d, c) {
    const pri = (a, t) => `<button class="btn pri" ${a}>${t}</button>`,
      sec = (a, t) => `<button class="btn" ${a}>${t}</button>`,
      casa = sec('data-go="hoy"', 'Parar');
    if (c.stop == 2) {
      const v = c.vu,
        t = tope(),
        k = Vu.v.k,
        doce = TON.every(x => c.tn[x]);
      d.innerHTML = ci(
        `${circ(c.tn, v.k)}<h2>${doce ? '¡Círculo completo!' : `Vuelta en ${lat(v.k)}`}</h2>${c.co ? `<p class="hoyco">${corch('+' + c.co)}</p>` : ''}<p>${okc} de ${n} bien. ${t ? `Con ${St.day().v} vueltas hoy ya está: lo demás se fija mejor mañana. A partir de aquí no suben puntos.` : tarde() ? 'Es tarde. Mañana sigue.' : 'Escúchala entera y toca encima si tienes la guitarra.'}</p><div class="btns col">${t ? pri('data-go="sesion"', 'Coger la guitarra') : tarde() ? pri('data-go="hoy"', 'Parar') : pri('data-nx', 'Siguiente: ' + lat(k))}${sec(`data-go="pista" data-arg="${v.p}@${v.k}"`, 'Tocar encima')}${t ? casa + sec('data-nx', 'Seguir sin puntos') : tarde() ? sec('data-nx', 'Siguiente: ' + lat(k)) : casa}</div>`
      );
    } else if (c.stop == 3)
      d.innerHTML = ci(
        `<div class="mid" style="margin-top:auto">${pua('sueno', 136, { a: 'duerme' })}</div><h2>Por hoy ya está</h2><p>Has cerrado ${St.day().v} vueltas. Lo que queda vuelve mañana, cuando toca repasarlo.</p><div class="btns col">${pri('data-go="sesion"', 'Coger la guitarra')}${casa}${sec('data-nx', 'Seguir sin puntos')}</div>`
      );
    else
      d.innerHTML = ci(
        `<div class="mid" style="margin-top:auto">${pua(okc / n > 0.6 ? 'normal' : 'triste', 136)}</div><h2>${okc} de ${n} bien</h2><p>${okc / n > 0.6 ? 'Buen ritmo. Descansa la vista un momento.' : 'Hoy cuesta. Ve más lento o coge la guitarra: ahí se aprende mejor.'}</p><div class="btns col">${pri('data-nx', 'Seguir')}${sec('data-go="sesion"', 'Ir a la sesión')}${casa}</div>`
      );
    const b = $('[data-nx]', d);
    if (b) b.onclick = () => nxt(d);
  }
  function paint(d, c) {
    if (c.stop) return alto(d, c);
    if (c.gift) {
      d.innerHTML = ci(
        `<span class="tagx">${c.tag}</span><div class="gift">${/Escucha|Suena/.test(c.tag) ? pua('feliz', 104, 'cascos') : pua('normal', 92)}<p>${c.q}</p>${c.s ? `<button class="chip spk" data-s>Escuchar</button>` : ''}</div><div class="btns">${c.go ? `<button class="btn" data-go="${c.go[0]}" data-arg="${c.go[1]}">${c.s ? 'Ver partitura' : 'Ver entero'}</button>` : '<button class="btn" data-lk>Más como esta</button>'}<button class="btn pri" data-nx>Siguiente</button></div>`
      );
      $('[data-nx]', d).onclick = () => nxt(d);
      const lk = $('[data-lk]', d),
        es = $('[data-s]', d);
      if (es) es.onclick = () => (Au.on ? Au.stop() : c.s());
      if (lk)
        lk.onclick = b => {
          S.like.dat = Math.min(3, (S.like.dat || 0) + 1);
          b.target.textContent = 'Anotado';
          b.target.disabled = true;
        };
      return;
    }
    d.innerHTML = ci(
      `<div class="ct"><span class="tagx">${c.tag}</span><button class="lk ${(S.like[c.ty] || 0) > 0 ? 'on' : ''}" data-lk aria-label="Más de este tipo" aria-pressed="${(S.like[c.ty] || 0) > 0}">${ico.cor}</button></div><div class="cq">${c.q}</div><div class="cmw"><div class="cm"></div>${c.s ? `<button class="chip spk" data-s>${c.auto ? 'Escuchar otra vez' : 'Escuchar'}</button>` : ''}</div>${c.tap ? vneck() : `<div class="co ${c.o.length < 4 ? 'one' : ''}">${c.o.map((o, i) => `<button data-o="${i}">${o}</button>`).join('')}</div>`}<div class="cw" aria-live="polite"></div>`
    );
    const m = $('.cm', d);
    if (c.md) {
      const w = document.createElement('div');
      w.className = /svg|neck|box/.test(c.md + '') && !/Cp\.draw|Sc\.(chant|melody)/.test(c.md + '') ? 'nkw' : 'sheet';
      m.appendChild(w);
      c.md(w);
    }
    if (c.s)
      $('[data-s]', d).onclick = () => {
        pend = null;
        c.s();
      };
    if (c.os)
      $$('[data-o]', d).forEach((b, i) => {
        const p = document.createElement('button');
        p.className = 'mini';
        p.innerHTML = ico.play;
        p.setAttribute('aria-label', 'Escuchar este final');
        p.onclick = x => {
          x.stopPropagation();
          c.os[i]();
        };
        b.after(p);
      });
    $('[data-lk]', d).onclick = b => {
      const v = (S.like[c.ty] || 0) > 0;
      S.like[c.ty] = v ? 0 : 1.5;
      St.save();
      const q = $('[data-lk]', d);
      q.classList.toggle('on', !v);
      q.setAttribute('aria-pressed', !v);
      toast(v ? 'Quitado' : 'Verás más de estas');
    };
    const end = ok => {
      if (d._d) return;
      d._d = 1;
      n++;
      const pts = !tope();
      if (ok) {
        S.ok = (S.ok || 0) + 1;
        S.mx = Math.max(S.mx || 0, combo + 1);
      }
      S.ac = [...(S.ac || []), ok ? 1 : 0].slice(-20);
      St.ans(c.id, ok, Date.now() - t0 < 9e3);
      let pr = ok ? 'Bien' : 'No';
      if (ok) {
        okc++;
        combo++;
        if (pts) xp(5 + Math.min(5, combo));
        const v = Vu.v,
          i = v.n++;
        pr = combo == 2 ? 'Entra la batería' : combo == 3 ? 'Entra el piano' : combo > 3 ? combo + ' seguidas' : 'Bien';
        const suena = () => {
          if (pend == suena) pend = null;
          Vu.compas(v, i, combo);
        };
        pend = suena;
        tira(1);
        if (v.n >= 12) {
          const dy = St.day();
          S.tn = { ...S.tn, [v.k]: ((S.tn || {})[v.k] || 0) + 1 };
          S.vt = (S.vt || 0) + 1;
          dy.v = (dy.v || 0) + 1;
          if (pts) {
            xp(20);
            gana(10, 1);
          }
          if (TON.every(k => S.tn[k])) {
            S.cir = (S.cir || 0) + 1;
          }
          const tn = { ...S.tn };
          Vu.nueva();
          cambia(d, { stop: 2, vu: v, tn, co: pts ? 10 : 0, auto: 1, s: () => Vu.entera(v) });
          ult = n;
        }
      } else {
        combo = 0;
        pend = null;
        bad.push({ id: c.id, n });
        if (pts) St.xp(1);
      }
      St.save();
      spend();
      $('.cw', d).innerHTML =
        `<div class="fb ${ok ? 'si' : 'no'}">${pua(ok ? 'feliz' : 'triste', 50, { din: 1, a: ok ? 'salta' : 'niega' })}<p><b>${pr}</b> ${c.why}${ok ? '' : ' <small>Volverá en un rato.</small>'}</p><button class="btn pri" data-nx>Siguiente</button></div>`;
      $('[data-nx]', d).onclick = () => nxt(d);
      $('.ci', d).scrollTop = 1e4;
      if (S.set.mute) {
        pend = null;
        try {
          navigator.vibrate?.(ok ? 14 : [25, 45, 25]);
        } catch (e) {}
      } else if (!c.auto && c.s) {
        c.s();
        if (ok) {
          const yo = pend,
            f = () => {
              if (pend != yo || !document.contains(d)) return;
              if (Au.on) return setTimeout(f, 90);
              yo();
            };
          setTimeout(f, 200);
        }
      } else if (ok) pend();
      else Au.click(0);
      if (c.tap) {
        const b = $(`[data-tap="${c.sol.join('.')}"]`, d);
        if (b) b.classList.add('yes');
      }
    };
    if (c.tap)
      $('.vn', d).onclick = x => {
        const t = x.target.closest('[data-tap]');
        if (!t || d._d) return;
        const [s, f] = t.dataset.tap.split('.').map(Number),
          ok = c.tap(s, f);
        Au.init();
        if (ok) c.sol = [s, f];
        else t.classList.add('no');
        end(ok);
      };
    else
      $$('[data-o]', d).forEach(
        b =>
          (b.onclick = () => {
            if (d._d) return;
            const i = +b.dataset.o;
            b.classList.add(i == c.k ? 'yes' : 'no');
            $(`[data-o="${c.k}"]`, d).classList.add('yes');
            $('.co', d).classList.add('ya');
            end(i == c.k);
          })
      );
  }
  const io = new IntersectionObserver(
    es =>
      es.forEach(x => {
        if (!x.isIntersecting || x.target == act || !x.target._c) return;
        const p = act;
        act = x.target;
        t0 = Date.now();
        // el compás ganado sigue sonando mientras lees la siguiente
        if (pend && !S.set.mute && !act._c.stop) pend();
        else {
          pend = null;
          if (!Au.cur?.o.vu) Au.stop();
        }
        if (p && !p._d && p._c?.ty && !p._c.gift && p.compareDocumentPosition(act) & 4)
          S.like[p._c.ty] = Math.max(-3, (S.like[p._c.ty] || 0) - 0.4);
        if (act._c.gift && !S.seen[act._c.id]) {
          S.seen[act._c.id] = 1;
          if (!tope()) St.xp(2);
        }
        if (act._c.stop == 2) fiesta(TON.every(t => act._c.tn[t]) ? 60 : 20);
        else if (p?._c?.stop == 2) {
          tira();
          rachaHoy();
          mira();
          arranca();
        }
        if (!act.nextElementSibling) add();
        if (act._c.auto && !S.set.mute && !act._d) {
          const yo = act,
            f = () => {
              if (act != yo || !document.contains(yo) || yo._d) return;
              if (Au.on || Ce.on) return setTimeout(f, 150);
              yo._c.s();
            };
          setTimeout(f, 350);
        }
      }),
    { root: fl, threshold: 0.6 }
  );
  fl.tabIndex = 0;
  fl.onkeydown = k => {
    if (k.key == 'ArrowDown' && act) {
      k.preventDefault();
      nxt(act);
    }
    const i = +k.key - 1;
    if (i >= 0 && i < 4) $(`[data-o="${i}"]`, act)?.click();
  };
  $('#mu').onclick = b => {
    S.set.mute ^= 1;
    St.save();
    b.target.textContent = S.set.mute ? 'Con sonido' : 'Sin sonido';
    pend = null;
    Au.stop();
    toast(S.set.mute ? 'Sin tarjetas de oído' : 'Con tarjetas de oído');
  };
  add(!ty && tope() ? { stop: 3 } : null);
}

// ---- AJUSTES ----
V.ajustes = {
  n: 'Ajustes',
  f() {
    const s = St.S.set,
      sw = (k, t, d) =>
        `<label class="row"><span class="rt"><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></span><input type="checkbox" class="swi" data-w="${k}" ${s[k] ? 'checked' : ''}></label>`;
    return {
      t: 'Ajustes',
      h: `<h3 class="gh">Duración de la sesión</h3>${seg(
        'min',
        [
          [10, '10 min'],
          [12, '12 min'],
          [15, '15 min + componer']
        ],
        s.min
      )}<h3 class="gh">Tope del modo bus</h3>${seg(
        'top',
        [
          [3, '3 vueltas'],
          [5, '5 vueltas'],
          [0, 'Sin tope']
        ],
        s.top
      )}<p class="gf">Pasado el tope, los retos no dan puntos.</p><h3 class="gh">Nombres de notas</h3>${seg(
        'lat',
        [
          [1, 'Do Re Mi'],
          [0, 'C D E']
        ],
        s.lat
      )}<h3 class="gh">Cifrado</h3>${seg(
        'cif',
        [
          [0, 'maj7 · m7♭5'],
          [1, 'Δ · ø (Real Book)']
        ],
        s.cif
      )}<h3 class="gh">Aspecto y sonido</h3><div class="grp">${sw('tab', 'Tablatura bajo los ejercicios')}${sw('left', 'Zurdo', 'Voltea el mástil')}${sw('mute', 'Modo bus sin sonido', 'Sin tarjetas de oído')}${sw('fx', 'Premios y animaciones', 'Pantallas de logro, confeti y baile')}${sw('bg', 'Seguir con la pantalla apagada', 'Pistas y metrónomo no se paran al bloquear el móvil')}<div class="row"><span class="rt"><b>Volumen</b></span><input type="range" id="vo" min="0" max="1" step=".05" value="${s.vol}" aria-label="Volumen"></div></div><h3 class="gh">Mezcla de las pistas</h3>${uiMez()}<p class="gf">En iPhone, si no suena, quita el modo silencio del lateral.</p>${grp('Cómo elige el modo bus', '<div class="pad txt"><p><b>Repaso.</b> Cada dato tiene una fuerza en días. Si aciertas, tarda más en volver; si fallas, vuelve a las cinco tarjetas.</p><p><b>Dificultad.</b> Busca que aciertes alrededor del 85 %. Si fallas mucho, vuelve lo conocido; si lo clavas todo, sube lo nuevo.</p><p><b>Gustos.</b> Pesa lo que marcas con el corazón y lo que te saltas. Las sorpresas salen a suertes.</p><p><b>Freno.</b> Cada vuelta de 12 aciertos es un buen sitio para parar, y hay un tope diario.</p></div>')}${grp('Tus datos', [`<div class="pad"><b>Guardado en este dispositivo</b><p class="dim">Tu progreso, tus obras y tus fotos están solo aquí. Si borras los datos del navegador, se pierden: guarda una copia de vez en cuando.</p></div>`, row('Guardar una copia', 'Un archivo con todo, fotos incluidas', 'id="bk1"'), row('Restaurar una copia', 'Se mezcla con lo que ya tienes', 'id="bk2"')])}${grp('La app', [Inst.puede() ? row('Instalar en el móvil', 'Icono propio y funciona sin conexión', 'id="ins"') : '', row('Compartir la app', 'Manda el enlace a quien quieras', 'id="cpt"'), row('Para saber más', 'De dónde salen las ideas del método', 'data-go="saber"'), Inst.repo() ? `<a class="row" href="${Inst.repo()}" target="_blank" rel="noopener"><span class="rt"><span><b>Código de la app</b><small>En GitHub</small></span></span><i class="cv"></i></a>` : ''].filter(Boolean))}`,
      on(e) {
        [
          ['min', Number],
          ['lat', Number],
          ['cif', Number],
          ['top', Number]
        ].forEach(([k, f]) =>
          bindSeg(e, k, v => {
            s[k] = f(v);
            St.save();
          })
        );
        $$('[data-w]', e).forEach(
          c =>
            (c.onchange = () => {
              s[c.dataset.w] = c.checked ? 1 : 0;
              St.save();
            })
        );
        $('#vo', e).oninput = x => {
          s.vol = +x.target.value;
          Au.vol = s.vol;
          St.save();
        };
        $('#vo', e).onchange = () => Au.one([52, 59, 64], 'gtr', 1, 0.08);
        onMez(e);
        const ib = $('#ins', e);
        if (ib) ib.onclick = () => Inst.pide();
        $('#cpt', e).onclick = () => Inst.comparte();
        $('#bk1', e).onclick = async () => entrega(await St.copia(), `diapason-${St.iso()}.json`, 1);
        $('#bk2', e).onclick = () =>
          modal(
            'Restaurar',
            `<label class="btn pri lab">Elegir el archivo<input type="file" accept=".json,application/json,text/plain" id="rf" hidden></label><p class="dim mid">O pega aquí el texto de la copia.</p><textarea class="ta" id="rs" rows="4"></textarea><p class="err" id="re"></p><button class="btn" id="ok">Restaurar lo pegado</button>`,
            x => {
              const ya = async t => {
                try {
                  await St.restaura(t);
                  closeM();
                  aplica();
                  render();
                  toast('Copia restaurada');
                } catch (q) {
                  $('#re', x).textContent = 'Eso no es una copia de Diapasón.';
                }
              };
              $('#rf', x).onchange = async f => {
                const a = f.target.files[0];
                if (a) ya(await a.text());
              };
              $('#ok', x).onclick = () => ya($('#rs', x).value);
            }
          );
      }
    };
  }
};
V.saber = {
  n: 'Saber más',
  f() {
    return {
      t: 'Para saber más',
      h: `${grp('Estudio y técnica', '<div class="pad txt"><p><b>Pasajes.</b> En 17 pianistas, lo que acompañó a tocar bien al día siguiente fue el porcentaje de intentos correctos, no el tiempo ni las repeticiones. Es una correlación. Por eso se sube con tres seguidas bien.</p><p><b>Alternar pasajes.</b> Indicio débil: en diez clarinetistas salió algo mejor que repetir en bloque, sin ser concluyente.</p><p><b>Apoyatura larga.</b> Mitad del valor de la nota; dos tercios si lleva puntillo. Es la regla de Quantz y C. P. E. Bach.</p><p><b>Técnica.</b> Trémolo en seco, acentos que rotan o acordes con un dedo por encima del resto: ideas de uso común, aquí por niveles.</p></div>')}${grp(
        'Estudios',
        SRC2.map(
          ([t, u]) => `<a class="row" href="${u}" target="_blank" rel="noopener"><span class="rt"><b>${t}</b></span><i class="cv"></i></a>`
        )
      )}${grp(
        'Partituras y programas',
        SRC.map(
          ([t, u]) => `<a class="row" href="${u}" target="_blank" rel="noopener"><span class="rt"><b>${t}</b></span><i class="cv"></i></a>`
        )
      )}`
    };
  }
};

// ---- INSTALAR, COMPARTIR Y PONERSE AL DÍA ----
const Inst = (() => {
  let ev = null;
  const suelta = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
    ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1),
    casa = () => location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    ev = e;
    if (cur().v == 'hoy' || cur().v == 'ajustes') render();
  });
  addEventListener('appinstalled', () => {
    ev = null;
    toast('Instalada. Búscala entre tus apps.', 3200);
  });
  return {
    puede: () => !suelta() && (!!ev || ios),
    suelta,
    repo() {
      const m = /^([\w-]+)\.github\.io$/.exec(location.hostname),
        c = location.pathname.split('/')[1];
      return m ? `https://github.com/${m[1]}/${c || location.hostname}` : '';
    },
    async pide() {
      if (ev) {
        ev.prompt();
        const r = await ev.userChoice.catch(() => null);
        if (r?.outcome == 'accepted') ev = null;
        return;
      }
      modal(
        'Instalar en iPhone o iPad',
        '<div class="pad txt"><p><b>1.</b> Abre esta página en Safari.</p><p><b>2.</b> Pulsa Compartir, el cuadrado con la flecha.</p><p><b>3.</b> Elige «Añadir a pantalla de inicio».</p></div>'
      );
    },
    async comparte() {
      const d = {
        title: 'Diapasón',
        text: 'Diapasón: guitarra y composición, un rato cada día. Se abre y se instala desde aquí:',
        url: casa()
      };
      if (navigator.share)
        try {
          return await navigator.share(d);
        } catch (e) {
          if (e.name == 'AbortError') return;
        }
      copy(d.url, 'Enlace copiado');
    },
    // funciona sin conexión; si hay versión nueva, avisa y la pone con un toque
    arranca() {
      const w = navigator.serviceWorker;
      if (!w || !/^https:|^http:\/\/(localhost|127\.)/.test(location.href)) return;
      w.register('sw.js')
        .then(() => w.ready)
        .then(r => setTimeout(() => r.active?.postMessage('revisa'), 4000))
        .catch(() => {});
      w.addEventListener('message', e => {
        if (e.data != 'nueva') return;
        const t = $('#to');
        toast('Hay una versión nueva. <u>Ponerla</u>', 12e3);
        t.classList.add('toc');
        t.onclick = () => location.reload();
      });
    }
  };
})();

// ---- ARRANQUE ----
$('.tabs').innerHTML = [
  ['hoy', 'Hoy'],
  ['estudio', 'Estudio'],
  ['mastil', 'Mástil'],
  ['armonia', 'Armonía'],
  ['tocar', 'Tocar'],
  ['componer', 'Componer']
]
  .map(([k, t]) => `<button data-go="${k}">${ico[k]}${t}</button>`)
  .join('');
document.addEventListener('click', x => {
  const g = x.target.closest('[data-go]');
  if (g) {
    Au.init();
    go(g.dataset.go, g.dataset.arg ?? g.dataset.i ?? null);
    return;
  }
  if (x.target.closest('[data-close]') || x.target.id == 'mo') closeM();
});
$('#bk').onclick = back;
document.addEventListener('keydown', k => {
  if (k.key == 'Escape' && $('#ce').hidden) {
    if (!$('#mo').hidden) closeM();
    else if (App.stack.length > 1) back();
  }
});
let hoyD = St.iso();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && hoyD != St.iso()) {
    hoyD = St.iso();
    St.roll();
    St.save();
    if (V[cur().v].tab) render(1);
  }
  if (document.hidden) {
    if (!(St.S.set.bg && Au.cur?.o.nom)) Au.stop();
    awake(false);
  } else if (cur().v == 'sesion' || foVivo()) awake(true);
});
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (V[h]?.tab && cur().v != h) go(h);
});
window.vfOK = () => {
  if ($('#v').innerHTML) render();
};
// el grabador de partituras pesa casi un mega: se carga aparte, sin frenar el arranque
{
  const g = document.createElement('script');
  g.src = 'vexflow.js';
  g.onload = vfOK;
  g.onerror = () => {
    window.vfErr = 1;
    vfOK();
  };
  document.head.append(g);
}
Au.aviso = n =>
  n > 0
    ? toast('Afinando los instrumentos…', 9e3)
    : n < 0
      ? toast('No encuentro los sonidos. Conéctate una vez para que se guarden.', 4e3)
      : $('#to').classList.remove('on');
{
  St.load();
  const S = St.S;
  Au.vol = S.set.vol;
  for (const k in S.set.mez || {}) Au.mezcla(k, S.set.mez[k]);
  aplica();
  const h = location.hash.slice(1);
  if (V[h]?.tab) App.stack = [{ v: h }];
  render(1);
  Fo.carga();
  Fotos.carga().then(() => {
    if (['estudio', 'obra', 'hoja', 'pasaje'].includes(cur().v)) render();
  });
  let lle = 0;
  St.on(w => {
    if (w == 'lleno' && Date.now() - lle > 6e4) {
      lle = Date.now();
      toast('No queda sitio para guardar. Haz una copia en Ajustes y borra obras antiguas.', 5e3);
    }
  });
  // los instrumentos se preparan tras el primer toque, sin estorbar
  addEventListener(
    'pointerup',
    () => {
      Au.init();
      setTimeout(() => Au.prepara(), 600);
    },
    { once: true }
  );
  Inst.arranca();
}
