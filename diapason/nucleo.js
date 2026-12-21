/* ===== ESTADO: progreso, repaso espaciado y guardado en este dispositivo ===== */
const St = (() => {
  const KEY = 'diapason.v1',
    DAY = 864e5;
  let S,
    cb = () => {},
    ob = {};
  const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (s, n) => {
    const [y, m, d] = s.split('-').map(Number);
    return iso(new Date(y, m - 1, d + n, 12));
  };
  const blank = () => ({
    v: 1,
    t: 0,
    fresh: 1,
    born: iso(),
    xp: 0,
    days: {},
    it: {},
    ex: {},
    goal: {},
    like: {},
    seen: {},
    set: { min: 12, gtr: 'clasica', lat: 1, cif: 0, left: 0, vol: 0.9, tab: 1, mute: 0, top: 5, fx: 1, bg: 1 },
    vu: null,
    tn: {},
    vt: 0,
    ac: [],
    rota: null,
    co: 60,
    tie: { own: {}, on: {} },
    lo: {},
    pg: {},
    ses: 0,
    ok: 0,
    mx: 0,
    cir: 0,
    cel: '',
    mes: 0,
    mIni: iso(),
    wild: 1,
    sess: null,
    song: {},
    les: {},
    ruedas: [],
    fo: [],
    fv: { n: 0, m: 0 },
    cl: { dw: null, t: [], h: [] },
    te: {},
    fs: null,
    fq: null,
    pdo: 0
  });
  const ls = {
    get(k) {
      try {
        return JSON.parse(localStorage.getItem(k));
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {
        cb('lleno');
      }
    }
  };
  // fusiona dos copias (la de ahora y una guardada): gana lo más reciente y no se pierde nada hecho
  function merge(a, b) {
    if (!a) return b;
    if (!b) return a;
    const nw = !!a.fresh != !!b.fresh,
      [n, o] = nw ? (a.fresh ? [b, a] : [a, b]) : a.t >= b.t ? [a, b] : [b, a];
    const r = {
      ...blank(),
      ...o,
      ...n,
      fresh: a.fresh && b.fresh ? 1 : 0,
      t: Math.max(a.t || 0, b.t || 0),
      set: { ...o.set, ...n.set },
      xp: nw ? (a.xp || 0) + (b.xp || 0) : Math.max(a.xp || 0, b.xp || 0),
      days: { ...o.days },
      it: { ...o.it },
      ex: { ...o.ex },
      goal: { ...o.goal },
      song: { ...o.song, ...n.song },
      les: { ...o.les, ...n.les }
    };
    for (const d in n.days || {}) {
      const x = r.days[d],
        y = n.days[d];
      r.days[d] = x
        ? {
            x: Math.max(x.x || 0, y.x || 0),
            m: Math.max(x.m || 0, y.m || 0),
            c: Math.max(x.c || 0, y.c || 0),
            v: Math.max(x.v || 0, y.v || 0),
            k: Math.max(x.k || 0, y.k || 0),
            w: x.w || y.w || 0
          }
        : y;
    }
    for (const k in n.it || {}) if (!r.it[k] || (n.it[k][4] || 0) >= (r.it[k][4] || 0)) r.it[k] = n.it[k];
    for (const k in n.ex || {}) if (!r.ex[k] || (n.ex[k].l || '') >= (r.ex[k].l || '')) r.ex[k] = n.ex[k];
    const vis = new Set(),
      cla = s => s.d + s.h + s.m + s.q;
    r.fo = [...(o.fo || []), ...(n.fo || [])]
      .filter(s => !(n.fb || []).includes(cla(s)) && !vis.has(cla(s)) && vis.add(cla(s)))
      .sort((x, y) => (x.d < y.d ? -1 : x.d > y.d ? 1 : 0));
    r.te = { ...o.te };
    for (const k in n.te || {}) {
      const x = r.te[k],
        y = n.te[k];
      r.te[k] = x && (x.e || 0) > (y.e || 0) ? x : y;
    }
    r.pdo = Math.max(o.pdo || 0, n.pdo || 0);
    for (const k in n.goal || {}) r.goal[k] = (n.goal[k] || []).map((v, i) => v || o.goal?.[k]?.[i] || 0);
    return r;
  }
  // vuelca b en a sin cambiar los objetos que la pantalla abierta ya está usando
  const vuelca = (a, b) => {
    for (const k in a) if (!(k in b)) delete a[k];
    for (const k in b) {
      const x = a[k],
        y = b[k];
      if (x && y && typeof x == 'object' && typeof y == 'object' && Array.isArray(x) == Array.isArray(y)) {
        if (Array.isArray(y)) x.length = y.length;
        vuelca(x, y);
      } else a[k] = y;
    }
    return a;
  };
  function load() {
    S = merge(ls.get(KEY), null) || blank();
    S = { ...blank(), ...S, set: { ...blank().set, ...S.set } };
    ob = ls.get(KEY + '.ob') || {};
    roll();
    return S;
  }
  const active = d => S.days[d] && (S.days[d].x > 0 || S.days[d].w);
  const hasta = d => {
    let n = 0;
    while (active(d)) {
      if (S.days[d].x > 0) n++;
      d = plus(d, -1);
    }
    return n;
  };
  const streak = () => {
    const t = iso();
    return hasta(active(t) ? t : plus(t, -1));
  };
  // Racha: los días sin tocar gastan comodín solo si cubren el hueco entero; si no, queda recuperable con una sesión completa
  function roll() {
    const t = iso();
    if (S.rota && S.rota.g.every(active)) S.rota = null;
    const d = Object.keys(S.days)
      .filter(k => k < t && active(k))
      .sort()
      .pop();
    if (!d) return;
    const n = hasta(d),
      g = [];
    for (let k = plus(d, 1); k < t && g.length < 5; k = plus(k, 1)) g.push(k);
    if (!g.length || active(t)) return;
    if (g.length <= S.wild) {
      S.wild -= g.length;
      g.forEach(k => (S.days[k] = { x: 0, m: 0, c: 0, w: 1 }));
    } else if (n >= 3 && g.length <= 3) S.rota = { n, g, h: t };
    else S.rota = null;
  }
  const rota = () => (S.rota && S.rota.h >= plus(iso(), -1) ? S.rota : null);
  function repara() {
    const r = rota();
    if (!r) return 0;
    r.g.forEach(k => (S.days[k] = { ...S.days[k], x: S.days[k]?.x || 0, m: S.days[k]?.m || 0, c: 0, w: 1 }));
    S.rota = null;
    save();
    return streak();
  }
  function save() {
    S.t = Date.now();
    S.fresh = 0;
    ls.set(KEY, S);
  }
  function saveOb(p) {
    p.up = Date.now();
    ob[p.id] = p;
    ls.set(KEY + '.ob', ob);
  }
  function delOb(id) {
    (ob[id]?.pgs || []).forEach(g => Fotos.borra(g.as));
    delete ob[id];
    ls.set(KEY + '.ob', ob);
  }
  // si la app está abierta en dos pestañas, la que no se ve se pone al día
  addEventListener('storage', e => {
    if (e.key == KEY && document.hidden) location.reload();
  });
  // ---- copia de seguridad: un solo archivo con el progreso, las obras y las fotos ----
  async function copia() {
    const fotos = {};
    for (const p of Object.values(ob))
      for (const g of p.pgs || []) {
        const b = await Fotos.lee(g.as);
        if (b)
          fotos[g.as] = await new Promise(k => {
            const r = new FileReader();
            r.onload = () => k(r.result);
            r.onerror = () => k('');
            r.readAsDataURL(b);
          });
      }
    return new Blob([JSON.stringify({ app: 'diapason', v: 2, f: iso(), S, ob, fotos })], { type: 'application/json' });
  }
  async function restaura(tx) {
    const d = JSON.parse(tx);
    if (!d || typeof d.S != 'object' || !d.S || !d.S.set) throw Error('copia');
    const m = merge(S, d.S);
    m.set = { ...d.S.set, ...m.set };
    vuelca(S, { ...blank(), ...m, set: { ...blank().set, ...m.set } });
    for (const [k, u] of Object.entries(d.fotos || {}))
      if (/^data:image\//.test(u))
        try {
          await Fotos.mete(k, await (await fetch(u)).blob());
        } catch (e) {}
    Object.values(d.ob || {}).forEach(o => {
      if (!o || !o.id) return;
      delete o.nube;
      if (o.pgs) o.pgs = o.pgs.filter(g => Fotos.U[g.as]);
      const y = ob[o.id];
      if (!y || (o.up || 0) > (y.up || 0)) ob[o.id] = o;
    });
    ls.set(KEY + '.ob', ob);
    roll();
    save();
  }
  // ---- puntos, día y niveles ----
  const LV = [
    [0, 'Escolano'],
    [120, 'Cantor'],
    [320, 'Vihuelista'],
    [650, 'Músico de combo'],
    [1150, 'Acompañante'],
    [1900, 'Arreglista'],
    [3000, 'Solista'],
    [4600, 'Maestro de capilla'],
    [7000, 'Líder de big band'],
    [10500, 'Maestro']
  ];
  const level = () => {
    let i = 0;
    while (i + 1 < LV.length && S.xp >= LV[i + 1][0]) i++;
    const a = LV[i][0],
      b = LV[i + 1]?.[0];
    return { i, n: LV[i][1], nx: LV[i + 1]?.[1], pc: b ? (S.xp - a) / (b - a) : 1, left: b ? b - S.xp : 0 };
  };
  const day = () => S.days[iso()] || (S.days[iso()] = { x: 0, m: 0, c: 0 });
  function xp(n) {
    const l = level().i,
      d = day(),
      was = streak();
    d.x += n;
    S.xp += n;
    const s = streak();
    if (s > was && s % 7 == 0 && S.wild < 2) S.wild++;
    save();
    return level().i > l ? level() : null;
  }
  // premio único por clave: marcar y desmarcar no paga dos veces
  const una = k => {
    const g = S.pg || (S.pg = {});
    return g[k] ? 0 : (g[k] = 1);
  };
  const mins = m => {
    day().m = +((day().m || 0) + m).toFixed(2);
    save();
  };
  // ---- repaso espaciado: [fuerza en días, vence (ms), aciertos, fallos, última (ms)] ----
  function ans(id, ok, fast = 1) {
    const n = Date.now(),
      i = S.it[id] || [0, 0, 0, 0, 0];
    let s = i[0];
    if (ok) s = s < 0.05 ? 0.4 : Math.min(90, s * (i[1] > n ? 1.25 : fast ? 2.4 : 1.8));
    else s = Math.max(0.01, s * 0.22);
    S.it[id] = [+s.toFixed(3), Math.round(n + (ok ? s * DAY : 6e5)), i[2] + (ok ? 1 : 0), i[3] + (ok ? 0 : 1), n];
  }
  const mast = id => {
    const i = S.it[id];
    if (!i || !i[2]) return 0;
    const s = i[0];
    return s < 0.3 ? 0.15 : s < 1.2 ? 0.34 : s < 4 ? 0.6 : s < 12 ? 0.85 : 1;
  };
  const due = id => {
    const i = S.it[id];
    return i ? i[1] <= Date.now() : null;
  };
  return {
    una,
    load,
    save,
    copia,
    restaura,
    iso,
    plus,
    streak,
    active,
    roll,
    rota,
    repara,
    level,
    xp,
    mins,
    day,
    ans,
    mast,
    due,
    saveOb,
    delOb,
    LV,
    get S() {
      return S;
    },
    get ob() {
      return ob;
    },
    on(f) {
      cb = f;
    },
    DAY,
    _merge: merge,
    vuelca
  };
})();
// ---- fotos de partituras: en la base de datos del navegador, con su dirección lista para pintar ----
const Fotos = (() => {
  let db = null;
  const U = {};
  const abre = () =>
      db ||
      (db = new Promise((ok, no) => {
        const r = indexedDB.open('diapason', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('fotos');
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      }).catch(e => {
        db = null;
        throw e;
      })),
    op = async (m, f) => {
      const d = await abre();
      return new Promise((ok, no) => {
        const t = d.transaction('fotos', m),
          q = f(t.objectStore('fotos'));
        t.oncomplete = () => ok(q.result);
        t.onerror = t.onabort = () => no(t.error || q.error);
      });
    };
  const pon = (id, b) => {
    if (U[id]) URL.revokeObjectURL(U[id]);
    U[id] = URL.createObjectURL(b);
  };
  return {
    U,
    async carga() {
      try {
        const [k, v] = await Promise.all([op('readonly', s => s.getAllKeys()), op('readonly', s => s.getAll())]);
        k.forEach((id, i) => pon(id, v[i]));
      } catch (e) {}
    },
    async mete(id, b) {
      await op('readwrite', s => s.put(b, id));
      pon(id, b);
      try {
        navigator.storage?.persist?.();
      } catch (e) {}
    },
    lee: id => op('readonly', s => s.get(id)).catch(() => null),
    async borra(id) {
      if (!id) return;
      if (U[id]) URL.revokeObjectURL(U[id]);
      delete U[id];
      try {
        await op('readwrite', s => s.delete(id));
      } catch (e) {}
    }
  };
})();

/* ===== TARJETAS: generadores de retos y algoritmo del modo bus ===== */
const Cd = (() => {
  const R = Math.random,
    pick = a => a[Math.floor(R() * a.length)],
    shuf = a => {
      a = a.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(R() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
  const KM = ['C', 'G', 'D', 'A', 'F', 'Bb', 'Eb', 'Ab', 'E', 'Db'];
  const N = (n, l) => T.name(typeof n == 'string' ? T.note(n) : n, l ?? St.S.set.lat);
  const C = c => T.chtml(c, St.S.set.cif),
    CT = c => T.ctext(c, St.S.set.cif);
  const op = (ok, bad, n = (St.S.ac || []).length >= 8 && acc() < 0.72 ? 3 : 4) => {
    const o = shuf([ok, ...shuf([...new Set(bad.filter(b => b !== ok))]).slice(0, n - 1)]);
    return { o, k: o.indexOf(ok) };
  };
  const list = ns => ns.map(z => N(z.n || z)).join(' – ');
  const trPz = (p, to) => {
    const iv = T.ivl(p.k, to);
    return { ...p, k: to, v: p.v.map(v => ({ ...v, a: v.a.map(n => (n.p ? { ...n, p: T.pstr(T.trP(T.P(n.p), iv)) } : n)) })) };
  };
  const rt = q => pick([...KM, 'B', 'F#', 'C#', 'G#'].filter(r => T.tones(r + q).every(z => Math.abs(z.n.a) < 2)));
  const blk = (c, b = 52) => {
    const ts = T.tones(c).map(z => T.pc(z.n));
    let m = b;
    while (T.mod(m, 12) != ts[0]) m++;
    const o = [m];
    ts.slice(1).forEach(x => {
      let q = o[o.length - 1] + 1;
      while (T.mod(q, 12) != x) q++;
      o.push(q);
    });
    return o;
  };
  // Sonidos de las tarjetas: todos pasan por el secuenciador, así se cortan al cambiar de tarjeta
  const frase = (...g) => {
    let t = 0;
    const ev = [];
    g.forEach(([m, d, gap = 0, i = 'gtr', v = 0.75, largo]) => {
      m.forEach((x, k) => ev.push({ t: t + k * gap, d: largo || d, i, m: x, v: m.length > 3 ? v * 0.8 : v }));
      t += d;
    });
    return Au.play({ gen: () => ({ ev, len: t }), bpm: 60, loops: 1, np: 1 });
  };
  const son = (m, i = 'gtr', d = 1.2, gap = 0, v = 0.75) => frase([m, d + gap * (m.length - 1), gap, i, v, d]);
  const dos = (a, b) => () => frase([a, 1, 0.02], [b, 1.6, 0.02]);
  const arp = c => () => {
    const m = blk(c);
    return frase([m, m.length * 0.2 + 0.25, 0.2, 'gtr', 0.75, 0.7], [m, 1.6, 0.015]);
  };
  const enh = p => (R() < 0.5 ? T.FL[p] : T.SHN[p]);
  const QS = ['maj7', '7', 'm7', 'm7b5', 'dim7'];
  const MD = ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian'],
    MC = {
      dorian: ['6ª mayor', 'b7'],
      phrygian: ['2ª menor'],
      lydian: ['4ª aumentada'],
      mixolydian: ['7ª menor'],
      aeolian: ['6ª menor'],
      locrian: ['5ª disminuida'],
      ionian: ['7ª mayor']
    };
  const IV = [
    [3, '3ª menor'],
    [4, '3ª mayor'],
    [5, '4ª justa'],
    [6, 'Tritono'],
    [7, '5ª justa'],
    [8, '6ª menor'],
    [9, '6ª mayor'],
    [10, '7ª menor'],
    [11, '7ª mayor'],
    [12, '8ª']
  ];
  const FIN = [
    {
      k: 'C',
      m: 'ionian',
      a: 'e4/4 f4 g4 e4|a4 g4 f4 d4',
      ok: 'e4/4 d4 c4/2',
      no: ['e4/4 f4 d4/2', 'g4/4 f4 e4/2'],
      w: 'Baja por grados a la tónica: cierre completo. Acabar en la 3ª suena a coma; en la 2ª, a pregunta.'
    },
    {
      k: 'D',
      m: 'dorian',
      a: 'd4/4 f4 g4 a4|b4 a4 g4 f4',
      ok: 'e4/4 c4 d4/2',
      no: ['g4/4 a4 e4/2', 'f4/4 g4 a4/2'],
      w: 'La subtónica Do lleva a Re: cadencia modal, sin sensible.'
    },
    {
      k: 'G',
      m: 'ionian',
      a: 'b4/4 d5 c5 b4|a4 c5 b4 a4',
      ok: 'g4/4 f#4 g4/2',
      no: ['b4/4 a4 b4/2', 'c5/4 b4 a4/2'],
      w: 'La sensible Fa♯ resuelve en Sol.'
    },
    {
      k: 'A',
      m: 'aeolian',
      a: 'a4/4 c5 b4 a4|e5 d5 c5 b4',
      ok: 'c5/4 b4 a4/2',
      no: ['c5/4 d5 e5/2', 'd5/4 c5 b4/2'],
      w: '3–2–1: la línea descansa.'
    },
    {
      k: 'G',
      m: 'mixolydian',
      a: 'g4/4 a4 c5 c5|d5 c5 b4 a4',
      ok: 'g4/4 f4 g4/2',
      no: ['c5/4 b4 c5/2', 'b4/4 c5 d5/2'],
      w: 'Modo VIII: Fa natural y vuelta a Sol.'
    },
    {
      k: 'E',
      m: 'phrygian',
      a: 'e4/4 g4 a4 c5|b4 a4 g4 a4',
      ok: 'g4/4 f4 e4/2',
      no: ['g4/4 a4 b4/2', 'a4/4 b4 c5/2'],
      w: 'Fa–Mi: el semitono de arriba cierra el frigio.'
    }
  ];
  const draw =
    (o, x = {}) =>
    e =>
      Cp.draw(e, o, { width: e.clientWidth, scale: 0.8, ...x });
  const pl = (p, b) => () => {
    const e = Cp.events(p);
    Au.play({ gen: () => e, bpm: b || p.bpm || 84, loops: 1 });
  };
  // Cuerdas abiertas: las del mes y, en cuanto aciertas el 70 % de una, la siguiente
  const zona = () => {
    const st = new Set();
    MES.slice(0, St.S.mes + 1).forEach(x => x.st.forEach(s => st.add(s)));
    const vis = s => [...Array(13)].filter((_, f) => (St.S.it[`n:${s}:${f}`] || [])[2] > 0).length / 13;
    for (const s of [6, 5, 4, 3, 2, 1]) {
      st.add(s);
      if (vis(s) < 0.7) break;
    }
    return [...st].sort((a, b) => b - a);
  };
  // Microlecciones: párrafos de los temas y lecciones del curso hasta hoy
  const lecs = () => {
    const o = [];
    for (let i = St.S.mes; i >= 0; i--) {
      MES[i].tp.forEach(t => TP[t].x.forEach((_, j) => o.push(`p:${t}:${j}`)));
      MES[i].co.forEach(l => LE[l].x.forEach((_, j) => o.push(`p:${l}:${j}`)));
    }
    return o;
  };
  // Ocho compases de un estándar, con banda
  const tune = l => {
    const off = l.pu ? 4 : 0,
      g = Band.make(Band.prog(l.ch).slice(0, 8), { style: l.st, seed: 2 }),
      z = g.len + off,
      m = MN.events(MN.parse(l.m), { shift: -12, v: 0.85 })
        .ev.filter(v => v.t < z)
        .map(v => ({ ...v, d: Math.min(v.d, z - v.t) }));
    Au.play({
      gen: () => ({ len: z, ev: [...g.ev.map(v => ({ ...v, t: v.t + off })), ...m].sort((a, b) => a.t - b.t) }),
      bpm: l.bpm,
      loops: 1,
      sw: l.st == 'bossa' ? 0 : 1
    });
  };
  const G = {
    lec: {
      tag: 'Lección',
      ids: lecs,
      mk: id => {
        const [, k, j] = id.split(':'),
          t = TP[k] || LE[k];
        return { gift: 1, tag: t.t, q: t.x[j], go: [TP[k] ? 'tema' : 'leccion', k] };
      }
    },
    nota: {
      tag: 'Mástil',
      ids: () => zona().flatMap(s => [...Array(13)].map((_, f) => `n:${s}:${f}`)),
      mk: id => {
        const [, s, f] = id.split(':').map(Number),
          p = T.mod(T.fm(s, f), 12),
          nm = enh(p),
          s2 = s - 2,
          f2 = f + (s > 4 ? 2 : 3);
        const why = `${s}ª cuerda, traste ${f}: <b>${N(nm)}</b>.` + (s > 2 && f2 <= 15 ? ` Su 8ª: ${s2}ª cuerda, traste ${f2}.` : '');
        if (R() < 0.5) {
          const lo = Math.max(0, Math.min(8, f - 2 - Math.floor(R() * 2))),
            hi = lo + 5;
          const { o, k } = op(
            N(nm),
            [p + 1, p - 1, p + 2, p - 2, p + 5].map(q => N(enh(T.mod(q, 12))))
          );
          return {
            q: '¿Qué nota es?',
            md: e => (e.innerHTML = Sc.neck({ lo: lo || 0, hi, left: St.S.set.left, dots: [{ s, f, t: '?', c: '#1f5fae' }] })),
            o,
            k,
            why,
            s: () => son([T.fm(s, f)])
          };
        }
        return {
          q: `Toca <b>${N(nm)}</b> en la ${s}ª cuerda`,
          tap: (a, b) => a == s && T.mod(T.fm(a, b), 12) == p,
          sol: [s, f],
          why,
          s: () => son([T.fm(s, f)])
        };
      }
    },
    sim: {
      tag: 'Cifrado',
      ids: () => ['maj7', '7', 'm7', 'm7b5', 'dim7', '6', 'm6', 'sus4', 'add9', '9'].map(q => 's:' + q),
      mk: id => {
        const q = id.slice(2),
          r = rt(q),
          al = { maj7: ['maj7', 'Δ', 'M7'], m7: ['m7', '–7', 'min7'], m7b5: ['m7♭5', 'ø'], dim7: ['°7', 'dim7'] }[q] || [T.pretty(q)];
        const f = k => T.Q[k].split(' ').map(T.gname).join(' ');
        const { o, k } = op(f(q), ['maj7', '7', 'm7', 'm7b5', 'dim7', '6', 'm6', 'sus4', '9'].map(f));
        return {
          q: `¿Qué contiene <b class="ch">${T.pretty(r)}<sup>${pick(al)}</sup></b>?`,
          o,
          k,
          why: `${CT(r + q)}: ${list(T.tones(r + q))}`,
          s: arp(r + q)
        };
      }
    },
    qual: {
      tag: 'Acordes',
      ids: () => [...QS, 'm6', 'mMaj7', '6'].map(q => 'q:' + q),
      mk: id => {
        const q = id.slice(2),
          r = rt(q),
          c = r + q;
        if (R() < 0.5) {
          const { o, k } = op(
            list(T.tones(c)),
            [...QS, 'm6', '6'].filter(x => x != q).map(x => list(T.tones(r + x)))
          );
          return { q: `Notas de ${C(c)}`, o, k, why: `${T.QN[q]}: ${T.Q[q].split(' ').map(T.gname).join(' ')}`, s: arp(c) };
        }
        const { o, k } = op(
          C(c),
          [...QS, 'm6'].filter(x => x != q).map(x => C(r + x))
        );
        return { q: `<b>${list(T.tones(c))}</b><br>¿Qué acorde es?`, o, k, why: `${CT(c)}, ${T.QN[q]}.`, s: arp(c) };
      }
    },
    oido: {
      tag: 'Oído',
      ear: 1,
      ids: () =>
        ['maj7', '7', 'm7', ...(St.S.mes > 0 || St.S.xp > 300 ? ['m7b5', 'dim7'] : []), ...(St.S.mes > 3 ? ['mMaj7', 'm6'] : [])].map(
          q => 'o:' + q
        ),
      mk: id => {
        const q = id.slice(2),
          r = rt(q),
          pool = G.oido.ids().map(x => x.slice(2));
        const { o, k } = op(
          T.qsym(q, 0),
          pool.map(x => T.qsym(x, 0))
        );
        return { q: 'Escucha. ¿Qué tipo de acorde suena?', auto: 1, o, k, why: `${CT(r + q)}: ${T.QN[q]}.`, s: arp(r + q) };
      }
    },
    grado: {
      tag: 'Función',
      ids: () => [1, 2, 3, 4, 5, 6, 7].map(i => 'g:' + i),
      mk: id => {
        const i = +id.slice(2) - 1,
          k0 = pick(KM),
          Qd = ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5'],
          Rn = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viiø'],
          ds = ['1', '2', '3', '4', '5', '6', '7'],
          cs = ds.map((d, j) => T.nstr(T.up(k0, d)) + Qd[j]);
        const { o, k } = op(C(cs[i]), [...cs.filter((_, j) => j != i).map(C)]);
        return { q: `En <b>${N(k0)} mayor</b>, ¿cuál es el <b>${Rn[i]}</b>?`, o, k, why: `${cs.map(CT).join(' · ')}`, s: arp(cs[i]) };
      }
    },
    guia: {
      tag: 'Notas guía',
      ids: () => ['maj7', '7', 'm7'].map(q => 'h:' + q),
      mk: id => {
        const q = id.slice(2),
          r = pick(KM),
          t = T.tones(r + q);
        const f = x => {
          const z = T.tones(x);
          return N(z[1].n) + ' y ' + N(z[3].n);
        };
        const { o, k } = op(
          f(r + q),
          ['maj7', '7', 'm7']
            .filter(x => x != q)
            .map(x => f(r + x))
            .concat(f(T.nstr(T.simp(T.up(r, '5'))) + q), f(T.nstr(T.simp(T.up(r, '4'))) + q))
        );
        return {
          q: `3ª y 7ª de ${C(r + q)}`,
          o,
          k,
          why: 'Con esas dos notas ya se oye el acorde.',
          s: () =>
            son(
              [1, 3].map(i => {
                let m = 55;
                while (T.mod(m, 12) != T.pc(t[i].n)) m++;
                return m;
              }),
              'gtr',
              1.5,
              0.02
            )
        };
      }
    },
    ii5: {
      tag: 'ii–V–I',
      ids: () => KM.map(k => '2:' + k),
      mk: id => {
        const r = id.slice(2),
          f = k => [T.nstr(T.up(k, '2')) + 'm7', T.nstr(T.up(k, '5')) + '7', k + 'maj7'];
        const a = f(r);
        if (R() < 0.5) {
          const bad = [
            [a[0].replace('m7', '7'), a[1], a[2]],
            [T.nstr(T.simp(T.up(r, 'b2'))) + 'm7', T.nstr(T.simp(T.up(r, 'b5'))) + '7', a[2]],
            [T.nstr(T.up(r, '4')) + 'm7', a[1], a[2]]
          ];
          const { o, k } = op(
            a.map(C).join(' '),
            bad.map(b => b.map(C).join(' '))
          );
          return {
            q: `ii–V–I en <b>${N(r)}</b>`,
            o,
            k,
            why: 'ii = 2º grado, menor séptima. V = una 4ª más arriba.',
            s: () =>
              Au.play({
                gen: () =>
                  Band.make(
                    [
                      [
                        { s: a[0], t: 0, d: 2 },
                        { s: a[1], t: 2, d: 2 }
                      ],
                      [{ s: a[2], t: 0, d: 4 }]
                    ],
                    { style: 'balada', parts: { d: 0 } }
                  ),
                bpm: 96,
                loops: 1
              })
          };
        }
        const { o, k } = op(
          C(a[2]),
          [T.up(r, '4'), T.up(r, '5'), T.up(r, 'b7'), T.up(r, '2')].map(n => C(T.nstr(T.simp(n)) + 'maj7'))
        );
        return { q: `${C(a[0])} ${C(a[1])} → ¿dónde resuelve?`, o, k, why: `V–I: una 5ª abajo. ${CT(a[1])} → ${CT(a[2])}.`, s: arp(a[2]) };
      }
    },
    ii5m: {
      tag: 'ii–V–i menor',
      ids: () => ['C', 'G', 'D', 'A', 'E', 'F', 'Bb'].map(k => '3:' + k),
      mk: id => {
        const r = id.slice(2),
          a = [T.nstr(T.up(r, '2')) + 'm7b5', T.nstr(T.up(r, '5')) + '7b9', r + 'm6'];
        const { o, k } = op(C(a[0]), [
          C(T.nstr(T.up(r, '2')) + 'm7'),
          C(T.nstr(T.up(r, '2')) + 'dim7'),
          C(T.nstr(T.up(r, '4')) + 'm7b5'),
          C(T.nstr(T.simp(T.up(r, 'b2'))) + 'maj7')
        ]);
        return {
          q: `¿Qué acorde abre el ii–V–i de <b>${N(r)} menor</b>?`,
          o,
          k,
          why: `${a.map(CT).join(' – ')}. El ii lleva la 5ª disminuida (${N(T.up(r, 'b6'))}).`,
          s: () =>
            Au.play({
              gen: () =>
                Band.make(
                  [
                    [
                      { s: a[0], t: 0, d: 2 },
                      { s: a[1], t: 2, d: 2 }
                    ],
                    [{ s: a[2], t: 0, d: 4 }]
                  ],
                  { style: 'balada', parts: { d: 0 } }
                ),
              bpm: 92,
              loops: 1
            })
        };
      }
    },
    dsec: {
      tag: 'Dominantes',
      ids: () => ['2', '3', '4', '5', '6'].map(i => 'e:' + i),
      mk: id => {
        const i = id.slice(2),
          k0 = pick(KM),
          Rn = { 2: 'ii', 3: 'iii', 4: 'IV', 5: 'V', 6: 'vi' },
          tg = T.up(k0, i),
          d = T.nstr(T.simp(T.up(tg, '5'))) + '7',
          tq = T.nstr(tg) + (i == '4' || i == '5' ? '' : 'm');
        if (R() < 0.5) {
          const { o, k } = op(
            C(d),
            Object.keys(Rn)
              .filter(j => j != i)
              .map(j => C(T.nstr(T.simp(T.up(T.up(k0, j), '5'))) + '7'))
          );
          return {
            q: `En <b>${N(k0)} mayor</b>, V7/${Rn[i]} es…`,
            o,
            k,
            why: `${Rn[i]} es ${CT(tq)}; su dominante está una 5ª por encima: ${CT(d)}.`,
            s: dos(blk(d), blk(tq))
          };
        }
        const { o, k } = op(Rn[i], Object.values(Rn));
        return {
          q: `En <b>${N(k0)} mayor</b> aparece ${C(d)}. ¿A qué grado apunta?`,
          o,
          k,
          why: `Su 3ª (${N(T.tones(d)[1].n)}) sube medio tono a ${N(tg)}.`,
          s: arp(d)
        };
      }
    },
    trit: {
      tag: 'Tritono',
      ids: () => KM.slice(0, 8).map(k => 't:' + k),
      mk: id => {
        const r = id.slice(2),
          s = T.nstr(T.simp(T.up(r, 'b5'))) + '7';
        const { o, k } = op(
          C(s),
          ['b2', '4', 'b7', '5', 'b3'].map(g => C(T.nstr(T.simp(T.up(r, g))) + '7'))
        );
        return {
          q: `Sustituto de tritono de ${C(r + '7')}`,
          o,
          k,
          why: `Comparten 3ª y 7ª: ${N(T.tones(r + '7')[1].n)} y ${N(T.tones(r + '7')[3].n)}.`,
          s: dos(blk(r + '7'), blk(s))
        };
      }
    },
    modo: {
      tag: 'Modos',
      ids: () => ['dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian'].map(m => 'm:' + m),
      mk: id => {
        const m = id.slice(2),
          nm = T.SC[m][1],
          r = pick(['C', 'D', 'E', 'F', 'G', 'A']);
        const s = () => {
          const ms = T.sdeg(m).map(g => {
            let x = 60;
            while (T.mod(x, 12) != T.pc(T.note(r))) x--;
            return x + T.deg(g).st;
          });
          son([...ms, ms[0] + 12], 'gtr', 0.5, 0.22);
        };
        if (R() < 0.5) {
          const { o, k } = op(
            MC[m][0],
            Object.values(MC).map(x => x[0])
          );
          return {
            q: `¿Qué nota delata al <b>${nm.toLowerCase()}</b>?`,
            o,
            k,
            why: `${N(r)} ${nm.toLowerCase()}: ${list(T.sdeg(m).map(g => T.up(r, g)))}.`,
            s
          };
        }
        const { o, k } = op(
          nm,
          MD.map(x => T.SC[x][1])
        );
        return { q: `<b>${list(T.sdeg(m).map(g => T.up(r, g)))}</b><br>¿Qué modo es?`, o, k, why: `Se reconoce por la ${MC[m][0]}.`, s };
      }
    },
    modoo: {
      tag: 'Oído modal',
      ear: 1,
      ids: () => ['dorian', 'phrygian', 'lydian', 'mixolydian'].map(m => 'w:' + m),
      mk: id => {
        const m = id.slice(2),
          r = pick([48, 50, 52, 53]);
        const { o, k } = op(
          T.SC[m][1],
          MD.map(x => T.SC[x][1])
        );
        return {
          q: 'Escucha la escala sobre el pedal. ¿Qué modo es?',
          auto: 1,
          o,
          k,
          why: `Busca la ${MC[m][0]}.`,
          s: () => {
            const d = T.sdeg(m).map(g => T.deg(g).st),
              seq = [...d, 12, ...d.slice().reverse()];
            Au.play({
              gen: () => ({
                len: 10,
                ev: [
                  { t: 0, d: 9.5, i: 'org', m: r - 12, v: 0.5 },
                  { t: 0, d: 9.5, i: 'org', m: r - 5, v: 0.3 },
                  ...seq.map((x, i) => ({ t: 0.5 + i * 0.5, d: 0.6, i: 'gtr', m: r + x, v: 0.7 }))
                ]
              }),
              bpm: 84,
              loops: 1
            });
          }
        };
      }
    },
    forma: {
      tag: 'CAGED',
      ids: () => ['C', 'A', 'G', 'E', 'D'].map(s => 'c:' + s),
      mk: id => {
        const sh = id.slice(2),
          q = pick(['', 'm']),
          r = pick(['C', 'D', 'F', 'G', 'A', 'Bb']);
        let f = T.rootFret(r, sh);
        const rel = T.V.caged[q][sh],
          fr = rel.map(x => (x == null ? null : x + f));
        const fs = fr.filter(x => x != null),
          lo = Math.max(1, Math.min(...fs) - 1),
          hi = Math.max(...fs) + 1;
        const { o, k } = op(sh, ['C', 'A', 'G', 'E', 'D']);
        return {
          q: 'Fundamentales en rojo. ¿Qué forma CAGED es?',
          md: e =>
            (e.innerHTML = Sc.neck({
              lo: Math.min(...fs) == 0 ? 0 : lo,
              hi: Math.max(hi, lo + 4),
              left: St.S.set.left,
              dots: fr
                .map((x, i) => (x == null ? null : { s: 6 - i, f: x, g: T.mod(T.fm(6 - i, x) - T.pc(T.note(r)), 12) == 0 ? '1' : '5' }))
                .filter(Boolean)
            })),
          o: o.map(x => 'Forma ' + x),
          k,
          why: `Raíz en la ${T.SH[sh].rs}ª cuerda: ${CT(r + q)} con forma ${sh}.`,
          s: () => son(T.frm(fr), 'gtr', 1.8, 0.05)
        };
      }
    },
    shell: {
      tag: 'Shells',
      ids: () => [6, 5].flatMap(s => ['maj7', '7', 'm7'].map(q => `l:${s}:${q}`)),
      mk: id => {
        const [, s, q] = id.split(':'),
          r = pick(['C', 'D', 'F', 'G', 'A', 'Bb', 'Eb']),
          c = r + q,
          v = T.voice(c, 'shell', +s);
        const { o, k } = op(
          C(c),
          ['maj7', '7', 'm7']
            .filter(x => x != q)
            .map(x => C(r + x))
            .concat(C(T.nstr(T.simp(T.up(r, '2'))) + q), C(T.nstr(T.simp(T.up(r, '5'))) + q))
        );
        return {
          q: '¿Qué acorde es este shell?',
          md: e => (e.innerHTML = '<div class="mid">' + Sc.box(v, { c, z: 1.6 }) + '</div>'),
          o,
          k,
          why: `Raíz en ${s}ª: ${s == '6' ? 'R–7–3' : 'R–3–7'}. Rojo raíz, azul 3ª, ámbar 7ª.`,
          s: () => son(T.frm(v), 'gtr', 1.8, 0.02)
        };
      }
    },
    inv: {
      tag: 'Inversiones',
      ids: () => ['3', '5', 'b7'].map(i => 'i:' + i),
      mk: id => {
        const g = id.slice(2),
          r = pick(KM),
          c = r + (g == 'b7' ? '7' : ''),
          b = T.nstr(T.up(r, g));
        const nm = { 3: '1ª inversión (6)', 5: '2ª inversión (6/4)', b7: '3ª inversión (4/2)' };
        const { o, k } = op(nm[g], [...Object.values(nm), 'Estado fundamental (5/3)']);
        return {
          q: `${C(c + '/' + b)} está en…`,
          o,
          k,
          why: `${N(b)} es la ${{ 3: '3ª', 5: '5ª', b7: '7ª' }[g]} de ${CT(c)}.`,
          s: () => {
            const m = blk(c);
            let x = 40;
            while (T.mod(x, 12) != T.pc(T.note(b))) x++;
            son([x, ...m], 'gtr', 1.8, 0.03);
          }
        };
      }
    },
    dim: {
      tag: 'Disminuidos',
      ids: () => ['a', 'b'].map(i => 'd:' + i),
      mk: id => {
        const r = pick(['C', 'D', 'F', 'G', 'A', 'Bb']);
        if (id == 'd:a') {
          const d = T.nstr(T.simp(T.up(r, '3'))) + 'dim7';
          const { o, k } = op(
            C(r + '7b9'),
            ['2', '4', 'b3', '6'].map(g => C(T.nstr(T.simp(T.up(r, g))) + '7b9'))
          );
          return {
            q: `${C(d)} es una dominante sin fundamental. ¿Cuál?`,
            o,
            k,
            why: `${CT(r + '7b9')} = ${list(T.tones(r + '7b9'))}. Quita ${N(r)}.`,
            s: arp(d)
          };
        }
        const d = T.nstr(T.simp(T.up(r, '7'))) + 'dim7';
        const { o, k } = op(
          C(d),
          ['2', 'b3', '4', '1'].map(g => C(T.nstr(T.simp(T.up(r, g))) + 'dim7'))
        );
        return {
          q: `¿Qué °7 empuja por semitono hacia ${C(r + 'm')}?`,
          o,
          k,
          why: 'El disminuido un semitono por debajo.',
          s: dos(blk(d), blk(r + 'm'))
        };
      }
    },
    camb: {
      tag: 'Prestados',
      ids: () => ['iv', 'bVII', 'bVI'].map(i => 'b:' + i),
      mk: id => {
        const i = id.slice(2),
          k0 = pick(KM.slice(0, 8)),
          g = { iv: ['4', 'm6'], bVII: ['b7', '7'], bVI: ['b6', 'maj7'] }[i],
          c = T.nstr(T.simp(T.up(k0, g[0]))) + g[1];
        const { o, k } = op(C(c), [
          C(T.nstr(T.up(k0, '4')) + 'maj7'),
          C(T.nstr(T.up(k0, '5')) + '7'),
          C(T.nstr(T.up(k0, '6')) + 'm7'),
          C(T.nstr(T.up(k0, '2')) + 'm7')
        ]);
        return {
          q: `En <b>${N(k0)} mayor</b>, el ${T.pretty(i)}${i == 'iv' ? ' menor' : ''} prestado es…`,
          o,
          k,
          why: `Viene de ${N(k0)} menor.`,
          s: dos(blk(c), blk(k0 + 'maj7'))
        };
      }
    },
    ext: {
      tag: 'Tensiones',
      ids: () => ['9', '13', 'b9', '#11'].map(i => 'x:' + i),
      mk: id => {
        const g = id.slice(2),
          r = pick(KM.slice(0, 8)),
          n = T.simp(T.up(r, g));
        const { o, k } = op(
          N(n),
          ['b9', '9', '11', '#11', 'b13', '13'].filter(x => x != g).map(x => N(T.simp(T.up(r, x))))
        );
        return {
          q: `La <b>${{ 9: '9ª', 13: '13ª', b9: '♭9', '#11': '♯11' }[g]}</b> de ${C(r + '7')}`,
          o,
          k,
          why: g == '13' ? 'La 13 es la 6ª, una 8ª arriba.' : g == '9' ? 'La 9 es la 2ª, una 8ª arriba.' : 'Tensión alterada.',
          s: () => {
            const m = blk(r + '7');
            son([...m, m[0] + T.deg(g).st], 'gtr', 1.8, 0.12);
          }
        };
      }
    },
    blues: {
      tag: 'Blues',
      ids: () => [1, 5, 7, 9, 10].map(b => 'u:' + b),
      mk: id => {
        const b = +id.slice(2),
          r = pick(['C', 'F', 'G', 'A', 'Bb', 'E']),
          d = { 1: '1', 5: '4', 7: '1', 9: '5', 10: '4' }[b],
          c = g => C(T.nstr(T.up(r, g)) + '7');
        const { o, k } = op(c(d), ['1', '4', '5', '2'].map(c));
        return {
          q: `Blues básico en <b>${N(r)}</b>. ¿Qué suena en el compás <b>${b}</b>?`,
          o,
          k,
          why: 'I I I I · IV IV I I · V IV I V',
          s: () => {
            const iv = T.ivl('C', r);
            Au.play({
              gen: () => Band.make(Band.trProg(Band.prog(PR.bl12.ch), iv).slice(b - 1, b + 1), { style: 'swing' }),
              bpm: 120,
              loops: 1,
              sw: 1
            });
          }
        };
      }
    },
    error: {
      tag: 'Coro',
      ids: () => ['5', '8', 't', 'ok'].map(i => 'r:' + i),
      mk: id => {
        const w = id.slice(2),
          U = ['g4', 'a4', 'b4', 'c5', 'd5', 'e5'],
          B = ['c3', 'd3', 'e3', 'f3', 'g3', 'a3'];
        let p,
          ok = 0;
        for (let z = 0; z < 3000 && !ok; z++) {
          const s = [pick(U)],
            b = [pick(B)];
          for (let i = 0; i < 3; i++) {
            const ns = U.indexOf(s[i]) + pick([-1, 1, -2, 2, ...(w == 't' ? [-3, 3] : [])]),
              nb = B.indexOf(b[i]) + pick([-1, 1, -2, 2]);
            s.push(U[ns]);
            b.push(B[nb]);
          }
          if (s.includes(undefined) || b.includes(undefined)) continue;
          p = Cp.piece({
            ty: 'coro',
            sp: 'dos',
            k: 'C',
            m: 'ionian',
            v: [
              { n: 'S', a: s.map(x => ({ p: x, d: 4 })) },
              { n: 'B', a: b.map(x => ({ p: x, d: 4 })) }
            ]
          });
          const r = Cp.check(p, { part: 1 }),
            h = t => r.iss.some(i => t.test(i.m)),
            dis = Cp.slices(p).some(x => [1, 2, 5, 6, 10, 11].includes(T.mod(x.n[0].q.m - x.n[1].q.m, 12)));
          const q = h(/^Quintas par/),
            o = h(/^Octavas par/),
            t = h(/tritono/);
          ok = !dis && (w == '5' ? q && !o && !t : w == '8' ? o && !q && !t : w == 't' ? t && !q && !o : !r.iss.length);
        }
        if (!ok) return G.qual.mk('q:7');
        const nm = { 5: 'Quintas paralelas', 8: 'Octavas paralelas', t: 'Salto de tritono', ok: 'Está limpio' };
        const { o, k } = op(nm[w], Object.values(nm));
        return {
          q: 'Dos voces. ¿Qué pasa aquí?',
          md: draw(p),
          o,
          k,
          why: {
            5: 'Las dos voces se mueven juntas a distancia de 5ª.',
            8: 'Van en 8ª paralelas: una voz desaparece.',
            t: 'Fa–Si (o Si–Fa) en una misma voz: 4ª aumentada.',
            ok: 'Consonancias y movimiento variado.'
          }[w],
          s: pl(p, 88)
        };
      }
    },
    greg: {
      tag: 'Gregoriano',
      ids: () => Object.keys(CH).map(c => 'k:' + c),
      mk: id => {
        const c = CH[id.slice(2)],
          g = GM[c.mo];
        const f = i => `Modo ${GM[i][0]}`;
        const { o, k } = op(f(c.mo), [1, 2, 3, 4, 5, 6, 7, 8].filter(i => i != c.mo && GM[i][2] != g[2]).map(f));
        return {
          q: `${c.t}: mira la nota final. ¿Qué modo es?`,
          md: e => Sc.chant(e, chSyl(c), { flat: c.fl, width: e.clientWidth, scale: 0.72 }),
          o,
          k,
          why: `Final <b>${N(g[2], 1)}</b>, tenor ${g[3]}: ${g[1].toLowerCase()}.`,
          s: () => Au.play({ gen: () => chEv(c), bpm: 112, loops: 1 })
        };
      }
    },
    cadencia: {
      tag: 'Cadencias',
      ids: () => [0, 1, 2, 3].map(i => 'a:' + i),
      mk: id => {
        const L = LE.c10.ej.ps,
          i = +id.slice(2),
          b = mk(L[i]),
          p = trPz(b, i == 3 ? pick(['A', 'G', 'D']) : pick(['C', 'D', 'Bb', 'G', 'F'])),
          nm = ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Frigia (iv6–V)'];
        const { o, k } = op(nm[i], nm);
        return {
          q: '¿Qué cadencia es?',
          md: draw(p),
          o,
          k,
          why: [
            'El bajo salta de 5ª a tónica y la sensible sube.',
            'IV–I: el «amén».',
            'Esperas I y llega vi.',
            'El bajo baja por semitono hasta V.'
          ][i],
          s: pl(p, 66)
        };
      }
    },
    interv: {
      tag: 'Oído',
      ear: 1,
      ids: () => IV.map(i => 'y:' + i[0]),
      mk: id => {
        const s = +id.slice(2),
          b = 50 + Math.floor(R() * 12),
          n = IV.find(i => i[0] == s)[1];
        const { o, k } = op(
          n,
          IV.filter(i => Math.abs(i[0] - s) < 4).map(i => i[1])
        );
        return { q: '¿Qué intervalo suena?', auto: 1, o, k, why: `${n}: ${s} semitonos.`, s: () => son([b, b + s], 'gtr', 1.4, 0.6) };
      }
    },
    final: {
      tag: 'Componer',
      ids: () => FIN.map((_, i) => 'f:' + i),
      mk: id => {
        const f = FIN[+id.slice(2)],
          tx = x =>
            MN.parse(x)
              .flat()
              .map(n => N(T.P(n.p[0])))
              .join('–');
        const { o, k } = op(f.ok, f.no);
        const go = x => {
          const a = MN.events(MN.parse(f.a + (x ? '|' + x : '')), { shift: -12 });
          Au.play({ gen: () => a, bpm: 112, loops: 1 });
        };
        return {
          q: `Termina la frase en ${N(f.k)} ${T.SC[f.m][1].toLowerCase()}. ¿Cuál cierra del todo?`,
          md: e => Sc.melody(e, { k: T.sig(f.k, f.m), m: f.a }, { width: e.clientWidth, scale: 0.8 }),
          o: o.map(tx),
          k,
          why: f.w,
          s: () => go(''),
          os: o.map(x => () => go(x))
        };
      }
    },
    ritmo: {
      tag: 'Comping',
      ear: 1,
      ids: () => ['fg', 'ch', 'rg', 'r2', 'bo'].map(i => 'z:' + i),
      mk: id => {
        const r = id.slice(2);
        const { o, k } = op(
          CPR[r].t,
          Object.keys(CPR)
            .filter(x => x != 'bal')
            .map(x => CPR[x].t),
          3
        );
        return {
          q: '¿Qué ritmo de acompañamiento suena?',
          auto: 1,
          o,
          k,
          why: CPR[r].w,
          md2: e => Sc.engrave(e, rhy(CPR[r].m), { width: 200, scale: 0.8 }),
          s: () => {
            const v = T.frm(T.voice('C7', 'shell', 5));
            Au.play({
              gen: () => ({
                len: 8,
                ev: [0, 4].flatMap(o => CPR[r].r.flatMap(([t, d]) => v.map(m => ({ t: o + t, d, i: 'gtr', m, v: 0.6 }))))
              }),
              bpm: 112,
              loops: 1,
              sw: r != 'bo',
              click: 0.35,
              count: 0
            });
          }
        };
      }
    },
    joy: {
      tag: 'Suena',
      ids: () => LS.map(l => 'v:' + l.id),
      mk: id => {
        const l = LS.find(x => x.id == id.slice(2));
        return { gift: 1, tag: 'Suena', q: `<b>${l.t}</b><small>${l.au}, ${l.yr}</small>${l.w}`, s: () => tune(l), go: ['cancion', l.id] };
      }
    },
    dat: {
      tag: 'Regalo',
      ids: () => DAT.map((_, i) => 'j:' + i),
      mk: id => {
        const d = DAT[+id.slice(2)];
        return { gift: 1, tag: d[0], q: d[1] };
      }
    }
  };
  const rhy = m => {
    const B = MN.parse(m).map(b => b.map(n => ({ ...n, slash: !!n.p })));
    return { staves: [{ clef: '', lines: 1, stem: 1, voices: [B] }], key: 'C', ts: [4, 4], n: B.length };
  };
  // Qué tipos entran en cada mes
  const UN = [
    ['nota', 'sim', 'qual', 'shell', 'guia', 'forma', 'blues', 'greg', 'oido', 'interv', 'final', 'dat'],
    ['grado', 'ii5', 'cadencia', 'ritmo'],
    ['modo', 'modoo'],
    ['ii5m', 'error'],
    ['dsec'],
    ['inv'],
    ['dim'],
    ['camb'],
    ['trit', 'ext'],
    [],
    [],
    []
  ];
  const types = () => {
    const a = [],
      mas = (St.S.ac || []).length >= 20 && acc() > 0.92 ? 1 : 0;
    for (let i = 0; i <= Math.min(11, St.S.mes + mas); i++) a.push(...UN[i]);
    return a;
  };
  const make = id => {
    const ty = Object.keys(G).find(t => (G[t]._p ? G[t]._p == id.split(':')[0] : 0)) || PF[id.split(':')[0]];
    const c = G[ty].mk(id);
    return { id, ty, tag: c.tag || G[ty].tag, ...c };
  };
  const PF = {
      n: 'nota',
      s: 'sim',
      q: 'qual',
      o: 'oido',
      g: 'grado',
      h: 'guia',
      2: 'ii5',
      3: 'ii5m',
      e: 'dsec',
      t: 'trit',
      m: 'modo',
      w: 'modoo',
      c: 'forma',
      l: 'shell',
      i: 'inv',
      d: 'dim',
      b: 'camb',
      x: 'ext',
      u: 'blues',
      r: 'error',
      k: 'greg',
      a: 'cadencia',
      y: 'interv',
      f: 'final',
      z: 'ritmo',
      j: 'dat',
      p: 'lec',
      v: 'joy'
    },
    REG = ['dat', 'lec', 'joy'];
  const WT = { nota: 0.32, interv: -0.16, greg: -0.12, blues: -0.12, final: -0.06, sim: -0.05, guia: 0.08 };
  /* Algoritmo del modo bus. Mezcla lo que toca repasar, lo que falla, lo nuevo en dosis pequeñas y lo que te gusta.
   Regula la dificultad para que aciertes alrededor del 85 %: si fallas mucho vuelve lo conocido; si aciertas todo, sube lo nuevo. */
  const acc = () => {
    const a = (St.S.ac || []).slice(-14);
    return a.length < 5 ? 0.85 : a.reduce((x, y) => x + y, 0) / a.length;
  };
  function next(o = {}) {
    const S = St.S,
      now = Date.now(),
      H = o.hist || [],
      ty = (o.types || types()).filter(t => !(S.set.mute && G[t].ear) && !REG.includes(t));
    if (!ty.length) ty.push('qual');
    const tp = h => PF[h.split(':')[0]],
      lastT = H.slice(-2).map(tp),
      nNew = H.slice(-6).filter(h => !REG.includes(tp(h)) && (!S.it[h] || S.it[h][2] + S.it[h][3] <= 1)).length;
    // sorpresas: nunca antes de tres retos; después, a suertes
    let lejos = 0;
    for (let i = H.length - 1; i >= 0 && !REG.includes(tp(H[i])); i--) lejos++;
    if (!o.types && lejos >= 3 && R() < 0.27) {
      const r = R(),
        les = lecs().filter(i => !S.seen[i]),
        nv = t => {
          const L = G[t].ids(),
            u = L.filter(i => !S.seen[i]);
          return pick(u.length ? u : L);
        };
      return make(r < 0.5 && les.length ? les[0] : r < 0.75 && !S.set.mute ? nv('joy') : nv('dat'));
    }
    const dif = Math.max(-1, Math.min(1, (acc() - 0.85) * 5)),
      nMax = dif < -0.5 ? 0 : dif < -0.2 ? 1 : dif > 0.2 ? 4 : 3;
    let b = null,
      bs = -1e9;
    ty.forEach(t => {
      const like = (S.like[t] || 0) * 0.18,
        rep = ty.length > 2 ? (lastT[lastT.length - 1] == t ? 1.3 : 0) + (lastT[0] == t && lastT.length > 1 ? 0.5 : 0) : 0;
      G[t].ids().forEach(id => {
        if (H.slice(-7).includes(id)) return;
        const i = S.it[id],
          duro = i ? 1 - (i[2] + 1) / (i[2] + i[3] + 2) : 0.5;
        let s = R() * 0.9 + like - rep + (WT[t] || 0) + dif * (dif < 0 ? 2.6 : 1.8) * (duro - 0.3);
        if (!i) s += nNew < nMax ? 0.75 : dif < -0.2 ? -0.5 : 0.1;
        else {
          const od = (now - i[1]) / (Math.max(0.05, i[0]) * St.DAY);
          s += od > 0 ? 1.1 + Math.min(1, od * 0.4) : -0.9 + (duro < 0.4 ? Math.max(0, -dif) * 1.5 : 0);
          if (i[3] > i[2] * 0.5) s += dif < -0.2 ? 0 : 0.35;
        }
        if (H.length < 2 && i && duro < 0.35) s += 1; // empieza por algo que ya sabes
        if (s > bs) {
          bs = s;
          b = id;
        }
      });
    });
    return make(b || pick(G[ty[0]].ids()));
  }
  return { zona, G, make, next, acc, types, rhy, blk, arp, trPz, shuf, pick, N, C, CT };
})();

/* ===== PÚA: la mascota. Cuerpo, gestos, ropa y baile ===== */
// Materiales del cuerpo: b base, e canto, m manchas, h brillo, l brazos y piernas, k trazo de la boca
const MAT = {
  carey: { b: '#E98032', e: '#9A4513', m: '#B9591C', h: '#FFB877', l: '#8A3E12', k: '#5A2408' },
  madera: { b: '#D19A5B', e: '#85572A', m: '#B67E40', h: '#EBC08A', l: '#74491F', k: '#4A2C10', t: 'veta' },
  rosa: { b: '#FF93B5', e: '#C9587E', m: '#FF7BA3', h: '#FFD0DF', l: '#B5476C', k: '#6E1E3A' },
  neon: { b: '#C4F04A', e: '#7BA91A', m: '#AEDF2C', h: '#EBFFB0', l: '#5F8710', k: '#33490A' },
  nacar: { b: '#F4F0F8', e: '#B4A8C4', m: '#D9E9F0', m2: '#EBD6EC', h: '#FFFFFF', l: '#8F83A3', k: '#4C4260' },
  metal: { b: '#CDD5DF', e: '#7C8798', m: '#AEB9C7', h: '#FFFFFF', l: '#647084', k: '#333C4A', t: 'brillo' },
  gala: { b: '#43367F', e: '#1F1748', m: '#5C4AA6', h: '#8F7BE0', l: '#2B2160', k: '#FFFFFF', t: 'estrellas' }
};
const PB = 'M50 3c23 0 42 4 46 19 4 14-11 45-29 68-7 9-12 13-17 13s-10-4-17-13C15 67 0 36 4 22 8 7 27 3 50 3z';
// Ropa. d: detrás del cuerpo, f: delante. Coordenadas del cuerpo: 0–100 de ancho, 3–103 de alto
const ROPA = {
  // cabeza
  navi: {
    f: '<path d="M14 2C22-24 52-40 82-30c20 7 28 22 26 38l-10 1C95-4 88-11 78-13l10 15z" fill="#D63F2E"/><path d="M78-13c10 2 17 9 20 22l10-1c1-10-2-20-9-28z" fill="#A82C1C"/><rect x="7" y="-5" width="86" height="18" rx="9" fill="#fff" stroke="#D5DAE3" stroke-width="2"/><circle cx="103" cy="15" r="9.5" fill="#fff" stroke="#D5DAE3" stroke-width="2"/>'
  },
  boina: {
    f: '<path d="M-2 5C-8-14 20-26 52-24s56 14 50 28C88 13 12 13-2 5z" fill="#2E3440"/><path d="M8 5c24 7 60 7 84 1" stroke="#171B24" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M52-24q0-7 5-9" stroke="#2E3440" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M14-9q14-9 30-9" stroke="#596274" stroke-width="4" stroke-linecap="round" fill="none"/>'
  },
  lana: {
    f: '<path d="M8 8C6-34 94-34 92 8z" fill="#1877C2"/><path d="M24 4C24-14 30-22 38-25M50 4v-31M76 4C76-14 70-22 62-25" stroke="#115A95" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="2" y="-3" width="96" height="17" rx="8.5" fill="#FFC02E"/><path d="M18-1v13M34-1v13M50-1v13M66-1v13M82-1v13" stroke="#DB9A0B" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="-32" r="10" fill="#FFC02E"/>'
  },
  cascos: {
    d: '<path d="M3 46C-6-20 106-20 97 46" fill="none" stroke="#2E3440" stroke-width="9"/>',
    f: '<rect x="-9" y="32" width="18" height="32" rx="9" fill="#D63F2E"/><rect x="-9" y="32" width="8" height="32" rx="4" fill="#A82C1C"/><rect x="91" y="32" width="18" height="32" rx="9" fill="#D63F2E"/><rect x="101" y="32" width="8" height="32" rx="4" fill="#A82C1C"/>'
  },
  jazz: {
    f: '<path d="M22 3C18-26 34-34 50-27c16-7 32 1 28 30z" fill="#4A5262"/><path d="M21 3c0-5 0-8 .6-12h56.8c.6 4 .6 7 .6 12z" fill="#D63F2E"/><ellipse cx="50" cy="5" rx="58" ry="9" fill="#363D4A"/><path d="M-7 4q57 12 114 0" stroke="#4A5262" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M34-18q4-7 12-7" stroke="#6C7588" stroke-width="4" stroke-linecap="round" fill="none"/>'
  },
  chist: {
    f: '<path d="M25 4l-3-36h56l-3 36z" fill="#23262E"/><ellipse cx="50" cy="-32" rx="28" ry="6" fill="#3A3F4B"/><path d="M24-8h52l1 11H25z" fill="#9349B2"/><ellipse cx="50" cy="5" rx="48" ry="8.5" fill="#23262E"/><path d="M4 4q46 11 92 0" stroke="#3A3F4B" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M31-25l1.5 13" stroke="#565D6C" stroke-width="4" stroke-linecap="round"/>'
  },
  monje: {
    d: '<path d="M50-16C6-16-14 18-6 52c6 24 18 34 26 44h60c8-10 20-20 26-44 8-34-12-68-56-68z" fill="#5E4733"/>',
    f: '<path fill-rule="evenodd" d="M50-16C6-16-14 18-6 52c5 20 16 32 24 40L14 62C0 36 12 10 50 10s50 26 36 52l-4 30c8-8 19-20 24-40 8-34-12-68-56-68z" fill="#7B6047"/><path d="M14 62C0 36 12 10 50 10s50 26 36 52" fill="none" stroke="#5E4733" stroke-width="4" stroke-linecap="round"/>'
  },
  peluca: {
    d: '<g fill="#DAD4C8"><circle cx="-4" cy="30" r="13"/><circle cx="-6" cy="50" r="13"/><circle cx="-2" cy="69" r="12"/><circle cx="104" cy="30" r="13"/><circle cx="106" cy="50" r="13"/><circle cx="102" cy="69" r="12"/></g>',
    f: '<g fill="#F3EFE6" stroke="#CFC8BA" stroke-width="2.5"><circle cx="2" cy="17" r="12"/><circle cx="98" cy="17" r="12"/><circle cx="14" cy="3" r="13"/><circle cx="86" cy="3" r="13"/><circle cx="31" cy="-7" r="14"/><circle cx="69" cy="-7" r="14"/><circle cx="50" cy="-10" r="15"/></g><g fill="none" stroke="#CFC8BA" stroke-width="2.5" stroke-linecap="round"><path d="M45-12q5-6 10 0M26-9q5-6 10 0M64-9q5-6 10 0M-2 48q-6-4-6 4M102 48q6-4 6 4"/></g>'
  },
  corona: {
    f: '<path d="M17 8L11-24l20 14L50-34l19 24 20-14-6 32z" fill="#FFC02E"/><path d="M17 8l-1.5-8h69L83 8q-33 7-66 0z" fill="#DB9A0B"/><g fill="#FFF0C2"><circle cx="11" cy="-25" r="5"/><circle cx="50" cy="-35" r="5.5"/><circle cx="89" cy="-25" r="5"/></g><circle cx="50" cy="-6" r="5.5" fill="#D63F2E"/><circle cx="30" cy="-3" r="4" fill="#1877C2"/><circle cx="70" cy="-3" r="4" fill="#1877C2"/>'
  },
  laurel: {
    f: '<path d="M6 34C-4 10 14-8 44-10M94 34c10-24-8-42-38-44" stroke="#3E7A2C" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#5DA944"><ellipse cx="-2" cy="26" rx="5" ry="10" transform="rotate(-24 -2 26)"/><ellipse cx="0" cy="9" rx="5" ry="11" transform="rotate(10 0 9)"/><ellipse cx="13" cy="-5" rx="5" ry="11" transform="rotate(42 13 -5)"/><ellipse cx="31" cy="-12" rx="5" ry="11" transform="rotate(72 31 -12)"/><ellipse cx="102" cy="26" rx="5" ry="10" transform="rotate(24 102 26)"/><ellipse cx="100" cy="9" rx="5" ry="11" transform="rotate(-10 100 9)"/><ellipse cx="87" cy="-5" rx="5" ry="11" transform="rotate(-42 87 -5)"/><ellipse cx="69" cy="-12" rx="5" ry="11" transform="rotate(-72 69 -12)"/></g><g fill="#8FD071"><ellipse cx="9" cy="19" rx="4" ry="9" transform="rotate(40 9 19)"/><ellipse cx="22" cy="5" rx="4" ry="9" transform="rotate(62 22 5)"/><ellipse cx="91" cy="19" rx="4" ry="9" transform="rotate(-40 91 19)"/><ellipse cx="78" cy="5" rx="4" ry="9" transform="rotate(-62 78 5)"/></g>'
  },
  birrete: {
    f: '<path d="M18 0v14q32 10 64 0V0z" fill="#1B2030"/><path d="M50-26L106-6 50 13-6-6z" fill="#2E3650"/><path d="M50-26L106-6 50 1-6-6z" fill="#3C4668"/><path d="M50-6q30 2 46 6v18" stroke="#FFC02E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 16h8l2 15H90z" fill="#FFC02E"/>'
  },
  // cara
  ver: {
    f: '<g fill="#fff" fill-opacity=".18" stroke="#2E3440" stroke-width="4.5"><rect x="17" y="30" width="30" height="26" rx="8"/><rect x="53" y="30" width="30" height="26" rx="8"/></g><path d="M47 41q3-4 6 0M17 39L4 36M83 39l13-3" stroke="#2E3440" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
  },
  redon: {
    f: '<g fill="#fff" fill-opacity=".16" stroke="#DB9A0B" stroke-width="4"><circle cx="33" cy="43" r="15"/><circle cx="67" cy="43" r="15"/></g><path d="M48 42q2-3 4 0M18 41L5 37M82 41l13-4" stroke="#DB9A0B" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  sol: {
    f: '<path d="M2 34h96" stroke="#171B24" stroke-width="5" stroke-linecap="round"/><path d="M15 33h33q2 24-15 25-16 0-18-25zM52 33h33q-2 25-18 25-17-1-15-25z" fill="#171B24"/><path d="M22 38l8 12M29 38l5 8M59 38l8 12M66 38l5 8" stroke="#566077" stroke-width="3.5" stroke-linecap="round"/>'
  },
  estre: {
    f: '<g fill="#FF5C93" stroke="#C92C64" stroke-width="3" stroke-linejoin="round"><path id="est" d="M33 22l6.5 13.5 14.5 2-10.5 10.3 2.5 14.7-13-7-13 7 2.5-14.7L12 37.5l14.5-2z"/><path d="M67 22l6.5 13.5 14.5 2-10.5 10.3 2.5 14.7-13-7-13 7 2.5-14.7L46 37.5l14.5-2z"/></g><circle cx="33" cy="44" r="7" fill="#3A1024"/><circle cx="67" cy="44" r="7" fill="#3A1024"/><circle cx="31" cy="42" r="2.3" fill="#fff"/><circle cx="65" cy="42" r="2.3" fill="#fff"/>'
  },
  mono: {
    f: '<circle cx="67" cy="43" r="16" fill="#fff" fill-opacity=".2" stroke="#DB9A0B" stroke-width="4.5"/><path d="M81 51c8 12 6 26-2 36" stroke="#DB9A0B" stroke-width="3" fill="none" stroke-dasharray="1 5.5" stroke-linecap="round"/>'
  },
  // cuello
  corba: {
    f: '<path d="M43 80h14l-4 9H47z" fill="#A82C1C"/><path d="M47 89h6l7 24-10 10-10-10z" fill="#D63F2E"/><path d="M44 100l13-5M42 110l17-7" stroke="#FFC02E" stroke-width="3"/>'
  },
  pajar: {
    f: '<path d="M50 88L28 76q-5 12 0 24zM50 88l22-12q5 12 0 24z" fill="#D63F2E"/><path d="M50 88L32 82v12zM50 88l18-6v12z" fill="#A82C1C"/><rect x="43.5" y="81.5" width="13" height="13" rx="4.5" fill="#F0604F"/>'
  },
  bufan: {
    f: '<path d="M14 68q36 22 72 0l-5 14q-31 17-62 0z" fill="#0C8570"/><path d="M62 82l14-6 5 30-15 4z" fill="#12A489"/><path d="M66 110l-1 8M71 109l0 8M77 107l1 8" stroke="#12A489" stroke-width="3" stroke-linecap="round"/><path d="M28 77l-2 9M44 82l-1 9M58 82l1 8" stroke="#E8FFF9" stroke-width="3.5"/>'
  },
  cadena: {
    f: '<path d="M17 66q33 40 66 0" stroke="#FFC02E" stroke-width="5" fill="none" stroke-dasharray=".5 7.5" stroke-linecap="round"/><circle cx="50" cy="96" r="13" fill="#DB9A0B"/><circle cx="50" cy="94" r="13" fill="#FFC02E"/><path d="M47.5 100V86.5l8-2v4.5l-5 1.2" fill="none" stroke="#7A5200" stroke-width="3" stroke-linejoin="round"/><ellipse cx="44.8" cy="100" rx="3.5" ry="2.8" fill="#7A5200"/>'
  },
  lechu: {
    f: '<g fill="#fff" stroke="#C9CFD9" stroke-width="2.5"><circle cx="13" cy="76" r="9"/><circle cx="87" cy="76" r="9"/><circle cx="24" cy="83" r="10"/><circle cx="76" cy="83" r="10"/><circle cx="37" cy="88" r="10.5"/><circle cx="63" cy="88" r="10.5"/><circle cx="50" cy="90" r="11"/></g><path d="M22 73q28 14 56 0" stroke="#C9CFD9" stroke-width="3" fill="none" stroke-linecap="round"/>'
  },
  // mano derecha (dentro del brazo); gt: se sujeta con las dos
  cafe: {
    m: '<path d="M94 66h22l-3 24q-8 4-16 0z" fill="#fff" stroke="#C9CFD9" stroke-width="2.5"/><path d="M115 71q10 0 8 9-2 6-10 5" stroke="#fff" stroke-width="4" fill="none"/><path d="M96 74h18l-1 8h-16z" fill="#8A5636"/><path class="vap" d="M101 60q-4-5 0-9M109 60q-4-5 0-9" stroke="#A9B3C1" stroke-width="3" fill="none" stroke-linecap="round"/>'
  },
  batu: {
    m: '<path d="M103 84l26-44" stroke="#F4F0E6" stroke-width="4.5" stroke-linecap="round"/><path d="M103 84l26-44" stroke="#B9AE97" stroke-width="1.2"/><circle cx="102" cy="86" r="6" fill="#7A4E33"/>'
  },
  metro: {
    m: '<path d="M98 56h14l9 36H89z" fill="#9349B2"/><path d="M91 82h28l2 10H89z" fill="#6E3487"/><path class="pen" d="M105 80l8-30" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle class="pen" cx="111" cy="58" r="3.5" fill="#FFC02E"/>'
  },
  libro: {
    m: '<path d="M78 64q14-6 26 2 12-8 26-2v28q-14-6-26 2-12-8-26-2z" fill="#A82C1C"/><path d="M82 63q12-4 22 3 10-7 22-3v24q-12-4-22 3-10-7-22-3z" fill="#FFF8E6"/><path d="M104 66v24M87 70h12M87 76h12M109 70h12M109 76h12" stroke="#B9AE97" stroke-width="2" fill="none"/><g fill="#2E3440"><rect x="89" y="68" width="4" height="4"/><rect x="95" y="74" width="4" height="4"/><rect x="112" y="74" width="4" height="4"/></g>'
  },
  guit: { gt: 1, g: ['#E2A04E', '#B87428', '#6B3F16', '#8A5636'] },
  elec: { gt: 1, g: ['#D63F2E', '#9E2518', '#F7E7C8', '#E9C58B'], e: 1 }
};
const guitarra = ([c, o, r, m], e) =>
  `<g class="gui" transform="translate(-1 13) rotate(-24 44 92)"><rect x="66" y="87.5" width="62" height="8" rx="2" fill="${m}"/><rect x="124" y="84" width="15" height="14" rx="3.5" fill="${o}"/><path d="M76 87.5v8M86 87.5v8M96 87.5v8M106 87.5v8M116 87.5v8" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><path d="M${e ? '20 74c-14 2-16 34 2 38 12 2 16-5 27-5 12 0 18 6 26 0 4-3 2-8-4-9 6-4 8-20-2-22-8-2-12 4-21 3-10 0-18-7-28-5' : '18 72c-17 2-17 38 0 40 12 2 16-6 26-6s14 4 21 3c14-2 14-34 0-36-8-1-11 3-21 3s-14-6-26-4'}z" fill="${c}" stroke="${o}" stroke-width="3.5"/>${e ? '<rect x="27" y="85" width="7" height="14" rx="2" fill="#2E3440"/><rect x="46" y="85" width="7" height="14" rx="2" fill="#2E3440"/><circle cx="20" cy="104" r="3" fill="#FFC02E"/><circle cx="29" cy="106" r="3" fill="#FFC02E"/>' : `<circle cx="49" cy="92" r="8.5" fill="${r}"/><rect x="17" y="85" width="5" height="14" rx="2" fill="${r}"/>`}<path d="M20 89.5h108M20 93.5h108" stroke="#FFF6DC" stroke-opacity=".85" stroke-width="1.2"/></g>`;
// g: gesto · w: ancho · o.x: ropa (por defecto la puesta) · o.a: animación · o.din: baila con la música · o.toc: responde al toque
let puaN = 0;
const puesto = () => St.S?.tie?.on || {};
function pua(g = 'normal', w = 72, o = {}) {
  if (typeof o == 'string') o = { x: { ...puesto(), cab: o } };
  const x = o.x || puesto(),
    M = MAT[x.mat] || MAT.carey,
    id = 'pu' + puaN++,
    full = o.lim ?? w >= 64,
    K = `stroke="${M.k}"`,
    R = s => ROPA[x[s]] || {},
    H = R('cab'),
    tap = /sol|estre/.test(x.ojo || ''),
    mano = R('man'),
    gt = full && mano.gt;
  const ojo = (X, q) =>
    tap && g != 'x'
      ? ''
      : g == 'feliz'
        ? `<path d="M${X - 10} 46q10-13 20 0" class="pl1" ${K}/>`
        : g == 'sueno'
          ? `<path d="M${X - 10} 43q10 8 20 0" class="pl1" ${K}/>`
          : `<g class="oj"><ellipse cx="${X}" cy="43" rx="11" ry="12.5" fill="#fff"/><g class="pup"><circle cx="${X + q}" cy="${g == 'triste' ? 48 : 45}" r="6" fill="#2B1A12"/><circle cx="${X + q - 2}" cy="${g == 'triste' ? 45 : 42}" r="2" fill="#fff"/></g></g>`;
  const boca =
    {
      normal: `<path d="M40 65q10 8 20 0" class="pl1" ${K}/>`,
      feliz: `<g class="boc"><path d="M36 62h28q-2 18-14 18T36 62z" fill="${M.k == '#FFFFFF' ? '#120C2E' : M.k}"/><path d="M43 75q7-6 14 0-3 5-7 5t-7-5z" fill="#F38A78"/></g>`,
      triste: `<path d="M41 72q9-8 18 0M24 31l15-6M76 31l-15-6" class="pl1" ${K}/>`,
      sueno: `<ellipse class="boc" cx="50" cy="68" rx="5" ry="6" fill="${M.k}"/>`
    }[g] || '';
  const tex =
    M.t == 'veta'
      ? `<path d="M10 0q10 50 4 110M28 0q6 50 2 110M47 0q-4 50 2 110M66 0q6 50-2 110M86 0q-8 50 0 110" stroke="${M.m}" stroke-width="5" fill="none"/>`
      : M.t == 'brillo'
        ? `<path d="M62-4l22 0L30 110H8z" fill="${M.h}" opacity=".55"/><path d="M92-4h8L46 110h-8z" fill="${M.h}" opacity=".4"/><path d="M0 70q30 20 100-10v50H0z" fill="${M.m}" opacity=".5"/>`
        : M.t == 'estrellas'
          ? `<path d="M-4 60c20-20 60 0 110-40v40C60 90 30 70-4 90z" fill="${M.m}" opacity=".6"/><g fill="#fff"><circle cx="18" cy="22" r="1.8"/><circle cx="82" cy="20" r="2.2"/><circle cx="50" cy="16" r="1.5"/><circle cx="84" cy="60" r="1.8"/><circle cx="16" cy="58" r="2"/><circle cx="34" cy="84" r="1.7"/><circle cx="60" cy="90" r="2"/></g><circle cx="72" cy="80" r="4" fill="#FFC02E"/>`
          : `<path d="M-4 34C8 18 14 40 22 50s14 22 4 30S2 70-4 60zM74-6c-6 14 8 14 16 20s20 6 20-4V-8z" fill="${M.m}"/><path d="M62 84c6-12 18-8 24-20s16 4 12 16-20 30-34 26-6-14-2-22z" fill="${M.m2 || M.m}"/>`;
  const brazo = (n, d, h, ex = '') =>
    `<g class="br${n}"><path d="${d}" stroke="${M.l}" stroke-width="7" fill="none" stroke-linecap="round"/>${ex}<circle cx="${h[0]}" cy="${h[1]}" r="6.5" fill="${M.l}"/></g>`;
  const b1 = !full ? '' : gt ? brazo(1, 'M11 50C-6 62-2 92 24 103', [27, 104]) : brazo(1, 'M11 50C0 57-7 67-5 80', [-5, 82]),
    b2 = !full ? '' : gt ? brazo(2, 'M89 50c17 6 20 22 8 32', [94, 85]) : brazo(2, 'M89 50c11 7 18 17 16 30', [105, 82], mano.m || '');
  const gorro = (x.cab && ROPA[x.cab]) || (x.aur && full),
    alto = gorro ? -38 : -8,
    y0 = o.vb ?? (gorro ? -43 : -12),
    vb = full ? `-26 ${y0} 152 ${138 - y0}` : `-12 ${alto} 124 ${124 - alto - 8}`;
  const aura =
    x.aur == 'fuego' && full
      ? `<g class="aur"><path d="M50-34c10 16 34 18 44 44s10 56-14 86c-10 12-50 12-60 0C-4 66-4 36 6 10 12 2 12-6 10-16c10 4 14 10 16 16 4-14 14-20 24-34z" fill="#F0642F" opacity=".9"/><path d="M50-14c8 14 26 18 34 38s8 46-10 70c-8 10-40 10-48 0C8 70 8 44 16 24c4-8 6-12 4-18 8 4 10 8 12 12 4-12 10-20 18-32z" fill="#FFC02E"/></g>`
      : '';
  return `<svg class="pua ${g} ${o.a || ''} ${o.din ? 'din' : ''} ${o.toc ? 'toc' : ''}" viewBox="${vb}" width="${w}" ${o.toc ? 'role="button" tabindex="0" aria-label="Púa"' : 'aria-hidden="true"'}><defs><clipPath id="${id}"><path d="${PB}"/></clipPath></defs>${full ? '<ellipse class="som" cx="50" cy="132" rx="30" ry="4.5"/>' : ''}<g class="todo">${full ? `<g class="pi1"><path d="M42 88l-4 36" stroke="${M.l}" stroke-width="7" stroke-linecap="round"/><path d="M25 131q0-9 10-9h8v9z" fill="#2E3440"/></g><g class="pi2"><path d="M58 88l4 36" stroke="${M.l}" stroke-width="7" stroke-linecap="round"/><path d="M75 131q0-9-10-9h-8v9z" fill="#2E3440"/></g>` : ''}<g class="cu">${aura}${H.d || ''}${gt ? '' : b1}<path d="M50 10c23 0 42 4 46 19 4 14-11 45-29 68-7 9-12 13-17 13s-10-4-17-13C15 74 0 43 4 29 8 14 27 10 50 10z" fill="${M.e}"/><g clip-path="url(#${id})"><path d="M-5-5h110v115H-5z" fill="${M.b}"/>${tex}<path d="M14 18q14-10 34-9" stroke="${M.h}" stroke-width="6" stroke-linecap="round" fill="none"/></g>${ojo(33, 2)}${ojo(67, -2)}${boca}${R('cue').f || ''}${R('ojo').f || ''}${H.f || ''}${gt ? guitarra(mano.g, mano.e) + b1 : ''}${b2}</g>${g == 'sueno' ? '<g class="zz" fill="#8E99AB" font-weight="900"><text x="84" y="10" font-size="22">z</text><text x="98" y="-8" font-size="16">z</text></g>' : ''}</g></svg>`;
}
