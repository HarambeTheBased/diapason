/* ===== TEORÍA: alturas, acordes, escalas, mástil, CAGED, ejercicios ===== */
const T = (() => {
  const LET = 'CDEFGAB',
    BASE = [0, 2, 4, 5, 7, 9, 11],
    ACC = { bb: -2, b: -1, '': 0, '#': 1, '##': 2 },
    ACS = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' };
  const mod = (n, m) => ((n % m) + m) % m;
  // Altura escrita: 'eb4' → {s:paso, a:alteración, o:octava, m:midi}
  const P = x => {
    const r = /^([a-g])(##|bb|#|b)?(-?\d)$/.exec(x);
    if (!r) return null;
    const s = LET.indexOf(r[1].toUpperCase()),
      a = ACC[r[2] || ''],
      o = +r[3];
    return { s, a, o, m: 12 * (o + 1) + BASE[s] + a };
  };
  const pstr = p => LET[p.s].toLowerCase() + ACS[p.a] + p.o;
  const note = n => ({ s: LET.indexOf(n[0]), a: ACC[n.slice(1)] || 0 });
  const nstr = n => {
    if (Math.abs(n.a) > 2) n = simp(n);
    return LET[n.s] + ACS[n.a];
  };
  const pc = n => mod(BASE[n.s] + n.a, 12);
  const simp = n => {
    if (Math.abs(n.a) < 2) return n;
    const c = pc(n),
      i = BASE.indexOf(c);
    return i >= 0 ? { s: i, a: 0 } : n.a > 0 ? { s: BASE.indexOf(c - 1), a: 1 } : { s: BASE.indexOf(mod(c + 1, 12)), a: -1 };
  };
  const deg = g => {
    const r = /^(bb|b|##|#)?(\d+)$/.exec(g),
      d = +r[2];
    return { d, st: BASE[(d - 1) % 7] + 12 * Math.floor((d - 1) / 7) + ACC[r[1] || ''] };
  };
  const up = (root, g) => {
    const r = typeof root == 'string' ? note(root) : root,
      { d, st } = deg(g),
      s = (r.s + d - 1) % 7;
    return { s, a: mod(pc(r) + st - BASE[s] + 6, 12) - 6 };
  };
  const at = (n, m) => {
    let o = Math.floor((m - BASE[n.s] - n.a) / 12) - 1;
    return { s: n.s, a: n.a, o, m };
  }; // nota deletreada en un midi concreto
  const ESN = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const pretty = s => s.replace(/##/g, '𝄪').replace(/#/g, '♯').replace(/bb/g, '𝄫').replace(/b/g, '♭');
  const name = (m, lat = 1) => {
    const n = Math.abs(m.a) > 2 ? simp(m) : m;
    return (lat ? ESN[n.s] : LET[n.s]) + { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' }[n.a];
  };
  const gname = g => g.replace(/bb/, '𝄫').replace(/b/, '♭').replace(/#/, '♯');
  // Transporte exacto por intervalo (conserva la ortografía)
  const ivl = (from, to) => {
    const a = note(from),
      b = note(to);
    let st = mod(pc(b) - pc(a), 12);
    if (st > 6) st -= 12;
    let ls = mod(b.s - a.s, 7);
    if (st < 0 && ls > 0) ls -= 7;
    if (st == 0 && ls == 6) ls = -1;
    return { ls, st };
  };
  const trP = (p, iv) => {
    const i = p.s + 7 * p.o + iv.ls,
      s = mod(i, 7),
      o = Math.floor(i / 7),
      m = p.m + iv.st;
    return { s, a: m - 12 * (o + 1) - BASE[s], o, m };
  };
  const trN = (n, iv) => {
    const s = mod(n.s + iv.ls, 7);
    return { s, a: mod(pc(n) + iv.st - BASE[s] + 6, 12) - 6 };
  };

  const Q = {
    '': '1 3 5',
    m: '1 b3 5',
    dim: '1 b3 b5',
    '+': '1 3 #5',
    5: '1 5',
    sus4: '1 4 5',
    sus2: '1 2 5',
    add9: '1 3 5 9',
    6: '1 3 5 6',
    m6: '1 b3 5 6',
    69: '1 3 5 6 9',
    maj7: '1 3 5 7',
    7: '1 3 5 b7',
    m7: '1 b3 5 b7',
    m7b5: '1 b3 b5 b7',
    dim7: '1 b3 b5 bb7',
    mMaj7: '1 b3 5 7',
    '7#5': '1 3 #5 b7',
    '7sus4': '1 4 5 b7',
    9: '1 3 5 b7 9',
    m9: '1 b3 5 b7 9',
    maj9: '1 3 5 7 9',
    13: '1 3 5 b7 9 13',
    '7b9': '1 3 5 b7 b9',
    '7#9': '1 3 5 b7 #9',
    '7#11': '1 3 5 b7 #11',
    '7alt': '1 3 #5 b7 #9',
    'maj7#11': '1 3 5 7 #11',
    m11: '1 b3 5 b7 11'
  };
  const QN = {
    '': 'tríada mayor',
    m: 'tríada menor',
    dim: 'tríada disminuida',
    '+': 'tríada aumentada',
    6: 'sexta mayor',
    m6: 'menor sexta',
    maj7: 'séptima mayor',
    7: 'séptima de dominante',
    m7: 'menor séptima',
    m7b5: 'semidisminuido',
    dim7: 'disminuido séptima',
    mMaj7: 'menor con séptima mayor',
    '7#5': 'dominante con quinta aumentada',
    '7sus4': 'dominante suspendida',
    '7b9': 'dominante con novena menor',
    '7alt': 'dominante alterada'
  };
  const parse = c => {
    const r = /^([A-G](?:bb|##|b|#)?)(.*?)(?:\/([A-G](?:b|#)?))?$/.exec(c);
    return { r: r[1], q: r[2], b: r[3] || null };
  };
  const tones = c => {
    const k = typeof c == 'string' ? parse(c) : c;
    return (Q[k.q] || Q['']).split(' ').map(g => ({ g, n: up(k.r, g) }));
  };
  const trC = (c, iv) => {
    const k = parse(c);
    return nstr(simp(trN(note(k.r), iv))) + k.q + (k.b ? '/' + nstr(simp(trN(note(k.b), iv))) : '');
  };
  // Símbolo de acorde: 0 = texto (Dm7♭5), 1 = Real Book (Dø)
  const SUP = {
    maj7: ['maj7', 'Δ7'],
    m7: ['m7', '–7'],
    m: ['m', '–'],
    m7b5: ['m7♭5', 'ø7'],
    dim7: ['°7', '°7'],
    dim: ['°', '°'],
    mMaj7: ['m(maj7)', '–Δ7'],
    m6: ['m6', '–6'],
    m9: ['m9', '–9'],
    m11: ['m11', '–11'],
    maj9: ['maj9', 'Δ9'],
    '7alt': ['7alt', '7alt'],
    69: ['6/9', '6/9'],
    'maj7#11': ['maj7♯11', 'Δ7♯11']
  };
  const qsym = (q, st = 0) => (SUP[q] ? SUP[q][st] : pretty(q));
  const csym = (c, st = 0) => {
    const k = parse(c),
      q = qsym(k.q, st),
      r = k.r[0] + pretty(k.r.slice(1));
    let h = '',
      t = '';
    const i = /^(m(?!aj)|–)/.exec(q);
    if (i) {
      h = i[0];
      t = q.slice(i[0].length);
    } else t = q;
    return { r, h, t, b: k.b ? k.b[0] + pretty(k.b.slice(1)) : '' };
  };
  const ctext = (c, st = 0) => {
    const k = csym(c, st);
    return k.r + k.h + k.t + (k.b ? '/' + k.b : '');
  };
  const chtml = (c, st = 0) => {
    const k = csym(c, st);
    return `<b class="ch">${k.r}${k.h}${k.t ? `<sup>${k.t}</sup>` : ''}${k.b ? `<i>/${k.b}</i>` : ''}</b>`;
  };

  const SC = {
    ionian: ['1 2 3 4 5 6 7', 'Mayor (jónico)'],
    dorian: ['1 2 b3 4 5 6 b7', 'Dórico'],
    phrygian: ['1 b2 b3 4 5 b6 b7', 'Frigio'],
    lydian: ['1 2 3 #4 5 6 7', 'Lidio'],
    mixolydian: ['1 2 3 4 5 6 b7', 'Mixolidio'],
    aeolian: ['1 2 b3 4 5 b6 b7', 'Menor natural (eólico)'],
    locrian: ['1 b2 b3 4 b5 b6 b7', 'Locrio'],
    harmonic: ['1 2 b3 4 5 b6 7', 'Menor armónica'],
    melodic: ['1 2 b3 4 5 6 7', 'Menor melódica'],
    pentm: ['1 b3 4 5 b7', 'Pentatónica menor'],
    pentM: ['1 2 3 5 6', 'Pentatónica mayor'],
    blues: ['1 b3 4 b5 5 b7', 'Escala de blues'],
    lyddom: ['1 2 3 #4 5 6 b7', 'Lidia dominante'],
    altered: ['1 b2 b3 b4 b5 b6 b7', 'Alterada'],
    phrygdom: ['1 b2 3 4 5 b6 b7', 'Frigio mayorizado'],
    bebop: ['1 2 3 4 5 6 b7 7', 'Bebop dominante']
  };
  const sdeg = s => SC[s][0].split(' ');
  const PAR = {
    ionian: '1',
    dorian: 'b7',
    phrygian: 'b6',
    lydian: '5',
    mixolydian: '4',
    aeolian: 'b3',
    locrian: 'b2',
    harmonic: 'b3',
    melodic: 'b3',
    pentm: 'b3',
    blues: 'b3',
    pentM: '1',
    lyddom: '4',
    altered: 'b2',
    phrygdom: '4',
    bebop: '4'
  };
  const FIF = { Cb: -7, Gb: -6, Db: -5, Ab: -4, Eb: -3, Bb: -2, F: -1, C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7 };
  const sig = (tonic, sc = 'ionian') => {
    const k = nstr(up(tonic, PAR[sc]));
    return k in FIF ? k : nstr(simp(note(k))) in FIF ? nstr(simp(note(k))) : 'C';
  }; // armadura como tono mayor
  const sigAcc = k => {
    const n = FIF[k] || 0,
      a = [0, 0, 0, 0, 0, 0, 0];
    const o = [3, 0, 4, 1, 5, 2, 6];
    for (let i = 0; i < Math.abs(n); i++) n > 0 ? (a[o[i]] = 1) : (a[o[6 - i]] = -1);
    return a;
  };

  // ---- Mástil ----
  const TUN = [0, 64, 59, 55, 50, 45, 40]; // cuerda 1..6
  const fm = (s, f) => TUN[s] + f;
  const SH = {
    C: { rs: 5, lo: -3, hi: 0 },
    A: { rs: 5, lo: -1, hi: 2 },
    G: { rs: 6, lo: -3, hi: 0, dn: 1 },
    E: { rs: 6, lo: -1, hi: 2 },
    D: { rs: 4, lo: -1, hi: 2 }
  };
  const rootFret = (root, sh, max = 15) => {
    const S = SH[sh];
    let f = mod(pc(note(root)) - TUN[S.rs], 12);
    if (f + S.lo < 0) f += 12;
    return f;
  };
  const win = (root, sh) => {
    const f = rootFret(root, sh);
    return [f + SH[sh].lo, f + SH[sh].hi];
  };
  // Notas de una escala dentro de una forma CAGED, ordenadas de grave a agudo
  const pos = (root, degs, sh) => {
    const [lo, hi] = win(root, sh),
      dn = SH[sh].dn,
      by = {};
    (typeof degs == 'string' ? (SC[degs] ? SC[degs][0] : degs).split(' ') : degs).forEach(g => {
      const n = up(root, g);
      by[pc(n)] = { g: g.replace(/\d+/, d => (d > 7 ? d - 7 : d)), n };
    });
    const L = [];
    for (let m = TUN[6] + lo; m <= TUN[1] + hi; m++) {
      const t = by[mod(m, 12)];
      if (!t) continue;
      let b = null,
        bc = 99;
      for (let s = 6; s; s--) {
        const f = m - TUN[s];
        if (f < 0) continue;
        const c = f >= lo && f <= hi ? 0 : f == hi + 1 ? (dn ? 2 : 1) : f == lo - 1 ? (dn ? 1 : 2) : 99;
        if (c < bc) {
          bc = c;
          b = { s, f };
        }
      }
      if (b) L.push({ ...b, m, g: t.g, n: t.n });
    }
    return L;
  };
  const all = (root, degs, max = 15) => {
    const by = {};
    (SC[degs] ? SC[degs][0] : degs).split(' ').forEach(g => {
      const n = up(root, g);
      by[pc(n)] = { g: g.replace(/\d+/, d => (d > 7 ? d - 7 : d)), n };
    });
    const L = [];
    for (let s = 6; s; s--)
      for (let f = 0; f <= max; f++) {
        const t = by[mod(fm(s, f), 12)];
        if (t) L.push({ s, f, m: fm(s, f), g: t.g, n: t.n });
      }
    return L;
  };
  const FL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'],
    SHN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const CYC = ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'B', 'E', 'A', 'D', 'G'];

  // ---- Acordes en el diapasón: trastes relativos a la fundamental (6ª→1ª) ----
  const x = null,
    V = {
      caged: {
        '': { C: [x, 0, -1, -3, -2, -3], A: [x, 0, 2, 2, 2, 0], G: [0, -1, -3, -3, -3, 0], E: [0, 2, 2, 1, 0, 0], D: [x, x, 0, 2, 3, 2] },
        m: { C: [x, 0, -2, -3, -2, x], A: [x, 0, 2, 2, 1, 0], G: [0, -2, -3, -3, 0, 0], E: [0, 2, 2, 0, 0, 0], D: [x, x, 0, 2, 3, 1] },
        7: { C: [x, 0, -1, 0, -2, x], A: [x, 0, 2, 0, 2, 0], G: [0, -1, -3, -3, -3, -2], E: [0, 2, 0, 1, 0, 0], D: [x, x, 0, 2, 1, 2] },
        maj7: {
          C: [x, 0, -1, -3, -3, -3],
          A: [x, 0, 2, 1, 2, 0],
          G: [0, -1, -3, -3, -3, -1],
          E: [0, 2, 1, 1, 0, 0],
          D: [x, x, 0, 2, 2, 2]
        },
        m7: { C: [x, 0, -2, 0, -2, x], A: [x, 0, 2, 0, 1, 0], G: [0, -2, -3, -3, 0, -2], E: [0, 2, 0, 0, 0, 0], D: [x, x, 0, 2, 1, 1] }
      },
      shell: {
        6: {
          maj7: [0, x, 1, 1, x, x],
          7: [0, x, 0, 1, x, x],
          m7: [0, x, 0, 0, x, x],
          m7b5: [0, x, 0, 0, x, x],
          6: [0, x, -1, 1, x, x],
          m6: [0, x, -1, 0, x, x],
          dim7: [0, x, -1, 0, x, x],
          mMaj7: [0, x, 1, 0, x, x]
        },
        5: {
          maj7: [x, 0, -1, 1, x, x],
          7: [x, 0, -1, 0, x, x],
          m7: [x, 0, -2, 0, x, x],
          m7b5: [x, 0, -2, 0, x, x],
          6: [x, 0, -1, -1, x, x],
          m6: [x, 0, -2, -1, x, x],
          dim7: [x, 0, -2, -1, x, x],
          mMaj7: [x, 0, -2, 1, x, x]
        }
      },
      four: {
        6: {
          '': [0, x, 2, 1, 0, x],
          m: [0, x, 2, 0, 0, x],
          '7sus4': [0, x, 0, 2, 0, x],
          maj7: [0, x, 1, 1, 0, x],
          mMaj7: [0, x, 1, 0, 0, x],
          7: [0, x, 0, 1, 0, x],
          m7: [0, x, 0, 0, 0, x],
          m7b5: [0, x, 0, 0, -1, x],
          6: [0, x, -1, 1, 0, x],
          m6: [0, x, -1, 0, 0, x],
          dim7: [0, x, -1, 0, -1, x],
          13: [0, x, 0, 1, 2, x],
          '7#5': [0, x, 0, 1, 1, x],
          '7alt': [0, x, 0, 1, 1, x]
        },
        5: {
          '': [x, 0, 2, 2, 2, x],
          m: [x, 0, 2, 2, 1, x],
          '+': [x, 0, 3, 2, 2, x],
          sus4: [x, 0, 2, 2, 3, x],
          '7sus4': [x, 0, 2, 0, 3, x],
          maj7: [x, 0, 2, 1, 2, x],
          mMaj7: [x, 0, 2, 1, 1, x],
          7: [x, 0, 2, 0, 2, x],
          m7: [x, 0, 2, 0, 1, x],
          m7b5: [x, 0, 1, 0, 1, x],
          dim7: [x, 0, 1, -1, 1, x],
          9: [x, 0, -1, 0, 0, x],
          m9: [x, 0, -2, 0, 0, x],
          maj9: [x, 0, -1, 1, 0, x],
          '7b9': [x, 0, -1, 0, -1, x],
          '7#9': [x, 0, -1, 0, 1, x],
          69: [x, 0, -1, -1, 0, x],
          6: [x, 0, 2, -1, 2, x],
          m6: [x, 0, -2, -1, -2, x]
        }
      }
    };
  // Devuelve trastes absolutos [6ª..1ª] de un acorde. lib: 'shell' | 'four'; rs: cuerda de la fundamental
  const ALT = {
    13: '7',
    '7b9': '7',
    '7#9': '7',
    '7alt': '7',
    9: '7',
    m9: 'm7',
    maj9: 'maj7',
    69: '6',
    '': '6',
    m: 'm6',
    '7#5': '7',
    '7sus4': '7',
    '+': '7#5',
    add9: '6',
    m11: 'm7',
    'maj7#11': 'maj7',
    '7#11': '7',
    dim: 'dim7'
  };
  const voice = (c, lib, rs) => {
    const k = parse(c);
    let q = k.q,
      t = V[lib][rs];
    while (!(q in t) && q in ALT) q = ALT[q];
    const rel = t[q] || t['7'];
    let f = mod(pc(note(k.r)) - TUN[rs], 12);
    const mn = Math.min(...rel.filter(v => v !== x));
    if (f + mn < 0) f += 12;
    const r = rel.map(v => (v === x ? x : v + f));
    r.c = k.r + (q in t ? q : '7');
    return r;
  };
  // Coloca una lista de clases de altura, de grave a agudo, en cuerdas contiguas (st: cuerda grave → aguda)
  const fit = (pcs, st) => {
    for (let f0 = 0; f0 < 14; f0++) {
      const fr = pcs.map((p, k) => {
          let f = mod(p - TUN[st[k]], 12);
          while (f < f0) f += 12;
          return f;
        }),
        ms = fr.map((f, k) => fm(st[k], f));
      if (Math.max(...fr) - Math.min(...fr) <= 4 && ms.every((m, k) => !k || m > ms[k - 1])) {
        const r = [x, x, x, x, x, x];
        fr.forEach((f, k) => (r[6 - st[k]] = f));
        return r;
      }
    }
    return null;
  };
  // Encadena la progresión eligiendo en cada acorde la forma más cercana. lib: shell | four | guia (3ª y 7ª) | tri (tríadas en 3-2-1) | d2 (drop 2)
  const cand = (c, lib) =>
    lib == 'd2'
      ? drop2(c, 1)
      : lib == 'tri'
        ? [0, 1, 2]
            .map(i => {
              const t = tones(c)
                  .slice(0, 3)
                  .map(z => pc(z.n)),
                r = fit([t[i], t[(i + 1) % 3], t[(i + 2) % 3]], [3, 2, 1]);
              if (r) r.c = c;
              return r;
            })
            .filter(Boolean)
        : [6, 5].map(rs => {
            const v = voice(c, lib == 'guia' ? 'shell' : lib, rs);
            if (lib == 'guia') v[6 - rs] = x;
            return v;
          });
  const chain = (cs, lib = 'shell') => {
    let p = lib == 'd2' || lib == 'tri' ? 5 : null;
    return cs.map(c => {
      const o = cand(c, lib).map(v => {
        const a = v.filter(z => z !== x);
        return { v, c0: a.reduce((s, z) => s + z, 0) / a.length };
      });
      const b =
        p == null ? o.reduce((a, z) => (z.c0 < a.c0 ? z : a)) : o.reduce((a, z) => (Math.abs(z.c0 - p) < Math.abs(a.c0 - p) ? z : a));
      p = p == null ? b.c0 : b.c0 * 0.7 + p * 0.3;
      return b.v;
    });
  };
  // Drop 2 en cuatro cuerdas contiguas: 4 inversiones
  const drop2 = (c, top = 1) => {
    const t = tones(c)
        .slice(0, 4)
        .map(z => pc(z.n)),
      o = [
        [0, 2, 3, 1],
        [1, 3, 0, 2],
        [2, 0, 1, 3],
        [3, 1, 2, 0]
      ];
    return o
      .map(ix =>
        fit(
          ix.map(i => t[i]),
          [top + 3, top + 2, top + 1, top]
        )
      )
      .filter(Boolean)
      .map(r => {
        r.c = c;
        return r;
      });
  };
  const frm = v => v.map((f, i) => (f === x ? null : fm(6 - i, f))).filter(z => z !== null);

  // ---- Ejercicios: patrones de Hanon (El pianista virtuoso, 1ª parte) llevados a una forma CAGED ----
  const HAN = {
    1: '0 2 3 4 5 4 3 2',
    2: '0 2 5 4 3 4 3 2',
    3: '0 2 5 4 3 2 3 4',
    4: '0 1 0 2 5 4 3 2',
    5: '0 5 4 5 3 4 2 3',
    6: '0 5 4 5 3 5 2 5',
    7: '0 2 1 3 2 4 3 2',
    8: '0 2 4 5 3 4 2 3',
    9: '0 2 3 2 4 3 5 4',
    10: '0 5 4 3 2 3 2 3',
    11: '0 2 5 4 5 4 3 4',
    13: '2 0 3 1 4 2 3 4',
    14: '0 1 3 2 3 2 4 3',
    15: '0 2 1 3 2 4 3 5',
    16: '0 2 1 2 5 4 3 4',
    17: '0 2 5 4 6 5 4 5',
    18: '0 1 3 2 4 3 1 2',
    19: '0 5 3 4 5 3 2 4'
  };
  const pattern = (pat, root, sc, sh, dir = 1) => {
    const L = pos(root, sc, sh),
      o = pat.split(' ').map(Number),
      mx = Math.max(...o),
      out = [];
    let i0 = L.findIndex(z => z.g == '1');
    if (i0 < 0) i0 = 0;
    if (dir > 0) {
      for (let i = i0; i + mx < L.length; i++) out.push(o.map(k => L[i + k]));
    } else {
      for (let i = L.length - 1; i - mx >= i0; i--) out.push(o.map(k => L[i - k]));
    }
    return { bars: out, end: dir > 0 ? [...L].reverse().find(z => z.g == '1') : L[i0] };
  };
  const written = z => pstr(at(z.n, z.m + 12)); // la guitarra se escribe una 8ª más aguda
  return {
    LET,
    BASE,
    mod,
    P,
    pstr,
    note,
    nstr,
    pc,
    simp,
    deg,
    up,
    at,
    name,
    gname,
    pretty,
    ivl,
    trP,
    trN,
    trC,
    Q,
    QN,
    parse,
    tones,
    qsym,
    csym,
    ctext,
    chtml,
    SC,
    sdeg,
    sig,
    sigAcc,
    FIF,
    TUN,
    fm,
    SH,
    rootFret,
    win,
    pos,
    all,
    FL,
    SHN,
    CYC,
    V,
    voice,
    chain,
    drop2,
    frm,
    HAN,
    pattern,
    written
  };
})();

/* ===== NOTACIÓN COMPACTA Y BANDA: genera bajo, acompañamiento y batería ===== */
// Mini-notación: "a4/2. bb4/4 | r/8 c5 (3 d5/4 e5 f5 )"  (la duración se hereda; ~ liga; + apila notas)
const MN = {
  parse(str) {
    let d = 4,
      dt = 0,
      id = 0;
    return str.split('|').map(b => {
      let tup = 0;
      const o = [];
      b.trim()
        .split(/\s+/)
        .forEach(k => {
          if (!k) return;
          if (k == '(3') {
            tup = ++id;
            return;
          }
          if (k == ')') {
            tup = 0;
            return;
          }
          const r = /^(r|[a-g][#b\d+a-g-]*)(?:\/(\d+)(\.*))?(~)?$/.exec(k);
          if (!r) throw Error('MN: ' + k);
          if (r[2]) {
            d = +r[2];
            dt = r[3].length;
          }
          o.push({ p: r[1] == 'r' ? null : r[1].split('+'), d, dt, tie: !!r[4], tup, b: (4 / d) * (2 - 2 ** -dt) * (tup ? 2 / 3 : 1) });
        });
      return o;
    });
  },
  beats: b => b.reduce((s, n) => s + n.b, 0),
  // Eventos sonoros (une ligaduras). shift: semitonos (la guitarra suena una 8ª más grave de lo escrito)
  events(bars, { inst = 'gtr', shift = 0, t0 = 0, v = 0.8 } = {}) {
    const ev = [];
    let t = t0,
      i = 0,
      open = null;
    bars.forEach((b, bi) =>
      b.forEach(n => {
        if (n.p) {
          if (open && open.k == n.p.join()) {
            open.e.forEach(e => (e.d += n.b));
            open.e[0].ix.push(i);
          } else {
            const e = n.p.map(p => ({ t, d: n.b, i: inst, m: T.P(p).m + shift, v, ix: [i], bar: bi }));
            ev.push(...e);
            open = { k: n.p.join(), e };
          }
          if (!n.tie) open = null;
        } else open = null;
        t += n.b;
        i++;
      })
    );
    return { ev, len: t - t0 };
  }
};

const Band = (() => {
  const rng = s => () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const prog = (str, beats = 4) => {
    let prev = null;
    return str.split('|').map(b => {
      let c = b.trim().split(/\s+/);
      if (c[0] == '%') c = prev;
      prev = c;
      return c.map((s, i) => ({ s, t: (i * beats) / c.length, d: beats / c.length }));
    });
  };
  const trProg = (pr, iv) => pr.map(b => b.map(c => ({ ...c, s: T.trC(c.s, iv) })));
  const near = (p, ref, lo, hi) => {
    let b = null;
    for (let m = lo; m <= hi; m++) if (T.mod(m, 12) == p && (b === null || Math.abs(m - ref) < Math.abs(b - ref))) b = m;
    return b;
  };
  // Voicing sin fundamental para el acompañamiento, con conducción de voces
  const comp = (c, next, prev, ctx) => {
    const k = T.parse(c),
      q = k.q,
      mi = /^m(?!aj)/.test(q),
      n9 = !ctx || !ctx.has(T.pc(T.note(k.r))) || ctx.has((T.pc(T.note(k.r)) + 2) % 12);
    const toMin = next && /^m(?!aj)/.test(T.parse(next).q) && T.mod(T.pc(T.note(T.parse(next).r)) - T.pc(T.note(k.r)), 12) == 5;
    let A;
    if (q == 'm7b5') A = ['b3 b5 b7 1', 'b7 1 b3 b5'];
    else if (/^dim/.test(q)) A = ['1 b3 b5 bb7', 'b3 b5 bb7 1', 'b5 bb7 1 b3'];
    else if (/^mMaj/.test(q)) A = ['b3 5 7 9', '7 9 b3 5'];
    else if (q == 'm6') A = ['b3 5 6 9', '6 9 b3 5'];
    else if (q == 'm') A = ['b3 5 1', '5 1 b3', '1 b3 5'];
    else if (mi) A = n9 ? ['b3 5 b7 9', 'b7 9 b3 5'] : ['b3 5 b7 1', 'b7 1 b3 5'];
    else if (/sus/.test(q)) A = ['4 5 b7 9', 'b7 9 4 5'];
    else if (/^(7|9|13)/.test(q)) {
      const n = /b9/.test(q) || toMin ? 'b9' : /#9|alt/.test(q) ? '#9' : '9',
        s = /#5|alt/.test(q) || toMin ? '#5' : /b9/.test(q) ? '5' : /#11/.test(q) ? '#11' : '6';
      A = [`3 ${s} b7 ${n}`, `b7 ${n} 3 ${s}`];
    } else if (/^(maj|69|6)/.test(q)) {
      const s = /^6/.test(q) ? '6' : '7';
      A = [`3 5 ${s} 9`, `${s} 9 3 5`];
    } else if (q == '5') A = ['1 5', '5 1'];
    else if (q == '+') A = ['1 3 #5', '3 #5 1'];
    else if (q == 'add9') A = ['3 5 9', '9 3 5'];
    else A = ['1 3 5', '3 5 1', '5 1 3'];
    const ref = prev ? prev.reduce((a, b) => a + b) / prev.length : 61;
    let best = null,
      bd = 1e9;
    A.forEach(a => {
      const ps = a.split(' ').map(g => T.pc(T.up(k.r, g)));
      for (let lo = 51; lo < 63; lo++) {
        if (T.mod(lo, 12) != ps[0]) continue;
        const v = [lo];
        for (let i = 1; i < ps.length; i++) {
          let m = v[i - 1] + 1;
          while (T.mod(m, 12) != ps[i]) m++;
          v.push(m);
        }
        const d = Math.abs(v.reduce((x, y) => x + y) / v.length - ref) + (v[v.length - 1] > 74 ? 6 : 0);
        if (d < bd) {
          bd = d;
          best = v;
        }
      }
    });
    return best;
  };
  // ---- contrabajo: línea a cuatro que camina por la escala del acorde y llega por paso al siguiente ----
  const ESC = {
    maj: [0, 2, 4, 5, 7, 9, 11],
    dom: [0, 2, 4, 5, 7, 9, 10],
    dor: [0, 2, 3, 5, 7, 9, 10],
    loc: [0, 1, 3, 5, 6, 8, 10],
    dis: [0, 2, 3, 5, 6, 8, 9, 11],
    mel: [0, 2, 3, 5, 7, 9, 11],
    frd: [0, 1, 4, 5, 7, 8, 10],
    eol: [0, 2, 3, 5, 7, 8, 10]
  };
  const escDe = (q, aMen) =>
    /m7b5/.test(q)
      ? ESC.loc
      : /^dim/.test(q)
        ? ESC.dis
        : /^m(Maj|6)/.test(q)
          ? ESC.mel
          : /^m(?!aj)/.test(q)
            ? ESC.dor
            : /b9|#5|alt/.test(q) || (aMen && /^7/.test(q))
              ? ESC.frd
              : /^(7|9|13)/.test(q)
                ? ESC.dom
                : ESC.maj;
  const bajoDe = s => {
    const k = T.parse(s);
    return T.pc(T.note(k.b || k.r));
  };
  function anda(c, nx, last, R, mismo, ctx) {
    const k = T.parse(c.s),
      rp = T.pc(T.note(k.r)),
      root = bajoDe(c.s),
      ch = T.tones(k).map(z => T.pc(z.n)),
      nk = T.parse(nx.s),
      V = T.mod(T.pc(T.note(nk.r)) - rp, 12) == 5 && /^m(?!aj)/.test(nk.q);
    let pcs = new Set(escDe(k.q, V).map(x => (x + rp) % 12));
    // en una pista modal o tonal, las notas de paso salen de su escala
    if (ctx && ch.every(p => ctx.has(p))) pcs = ctx;
    const nr = bajoDe(nx.s),
      igual = nx.s == c.s,
      n = Math.max(1, Math.round(c.d)),
      BA = 31,
      AL = 53,
      rango = m => (m < 34 ? (34 - m) * 0.13 : m > 48 ? (m - 48) * 0.16 : 0);
    let B = [];
    for (let m = BA; m <= 50; m++) {
      const p = m % 12;
      if (p == root || (mismo && ch.includes(p)))
        B.push({
          L: [m],
          c:
            (p == root ? 0 : 0.55) +
            Math.min(1.2, Math.max(0, Math.abs(m - last) - 2) * 0.09) +
            rango(m) +
            (m == last ? 0.7 : 0) +
            R() * 0.3,
          d: 0
        });
    }
    const paso = d => {
      d = Math.abs(d);
      return d == 0 ? 1.6 : d < 3 ? 0 : d < 5 ? 0.2 : d == 5 ? 0.3 : d == 7 ? 0.42 : d == 6 ? 0.9 : d == 12 ? 0.8 : d < 10 ? 0.9 : 2;
    };
    for (let j = 1; j < n; j++) {
      const N = [],
        fin = j == n - 1;
      B.forEach(b => {
        const u = b.L[j - 1];
        for (let m = Math.max(BA, u - 9); m <= Math.min(AL, u + 9); m++) {
          const p = m % 12,
            enE = pcs.has(p);
          let c = b.c + paso(m - u) + rango(m) + R() * 0.38;
          const s = Math.sign(m - u);
          if (b.d && Math.abs(b.u) > 4 && s == b.d) c += 0.5;
          if (b.d && s && s != b.d) c += 0.12;
          if (j > 1 && m == b.L[j - 2]) c += 0.7;
          if (fin) {
            const obj = igual ? root : nr;
            let t = m - T.mod(m - obj, 12);
            if (m - t > 6) t += 12;
            const d = Math.abs(m - t),
              sube = m < t;
            if (d == 1) c += enE || sube ? 0 : 0.12;
            else if (d == 2 && enE) c += 0.06;
            else if (d == 5 || d == 7) c += 0.32;
            else if (d == 0) c += 1.5;
            else if (ch.includes(p)) c += 0.6;
            else continue;
          } else {
            if (!enE) continue;
            if (!ch.includes(p)) c += j == 2 ? 0.55 : 0.08;
          }
          N.push({ L: [...b.L, m], c, d: s, u: m - u });
        }
      });
      B = N.sort((a, b) => a.c - b.c).slice(0, 9);
      if (!B.length) break;
    }
    return B.length ? B[0].L : [near(root, last, BA, 50)];
  }
  // ---- acompañamiento: frases de dos compases. [pulso, duración, matiz]. Un golpe justo antes de un cambio ya suena al acorde que viene ----
  const FR = {
    swing: [
      [
        [0, 0.9],
        [1.5, 0.35],
        [4, 0.9],
        [5.5, 0.35]
      ],
      [
        [1.5, 0.35],
        [3.5, 0.6],
        [5.5, 0.35],
        [7.5, 0.6]
      ],
      [
        [0, 0.4],
        [2.5, 0.4],
        [5.5, 0.4]
      ],
      [
        [0, 2.6],
        [3.5, 1.4],
        [5.5, 0.4]
      ],
      [
        [0.5, 0.35],
        [2, 0.9],
        [4.5, 0.35],
        [6, 0.9]
      ],
      [
        [1.5, 1.3],
        [6.5, 0.4]
      ],
      [
        [1, 0.35],
        [2.5, 0.35],
        [5, 0.35],
        [6.5, 0.9]
      ],
      [
        [0, 0.35],
        [1.5, 1.2],
        [5.5, 0.35],
        [7.5, 0.5]
      ]
    ],
    balada: [
      [
        [0, 1.9],
        [2, 1.9],
        [4, 1.9],
        [6, 1.9]
      ],
      [
        [0, 2.9],
        [3, 0.9],
        [4, 2.9],
        [7, 0.9]
      ],
      [
        [0, 1.4],
        [1.5, 2.4],
        [4, 1.4],
        [5.5, 2.4]
      ]
    ],
    bossa: [
      [
        [0, 0.9],
        [1.5, 0.9],
        [3, 0.9],
        [4.5, 0.9],
        [6, 0.9],
        [7.5, 0.45]
      ],
      [
        [0, 0.45],
        [1, 0.45],
        [2.5, 0.9],
        [4.5, 0.45],
        [5.5, 0.9],
        [7, 0.45]
      ],
      [
        [0.5, 0.9],
        [2, 0.45],
        [3.5, 0.9],
        [5, 0.9],
        [6.5, 0.45]
      ]
    ],
    funk: [
      [
        [0.5, 0.22],
        [1.75, 0.22],
        [2.5, 0.4],
        [4.5, 0.22],
        [5.75, 0.22],
        [7, 0.4]
      ],
      [
        [0, 0.4],
        [0.75, 0.2],
        [2.5, 0.4],
        [4, 0.4],
        [4.75, 0.2],
        [6.75, 0.22],
        [7.5, 0.3]
      ],
      [
        [1, 0.25],
        [1.75, 0.2],
        [3.5, 0.4],
        [5, 0.25],
        [6.25, 0.2],
        [7.5, 0.35]
      ]
    ],
    shuffle: [
      [
        [1, 0.3],
        [3, 0.3],
        [5, 0.3],
        [7, 0.3]
      ],
      [
        [0, 0.9],
        [1.5, 0.3],
        [4, 0.9],
        [5.5, 0.3]
      ],
      [
        [1, 0.3],
        [2.5, 0.3],
        [5, 0.3],
        [6.5, 0.3]
      ],
      [
        [0.5, 0.3],
        [1.5, 0.3],
        [4.5, 0.3],
        [5.5, 0.3]
      ]
    ],
    vals: [
      [
        [1, 0.35],
        [2, 0.35],
        [4, 0.35],
        [5, 0.35]
      ],
      [
        [0, 1.3],
        [1.5, 1.3],
        [3, 1.3],
        [4.5, 1.3]
      ],
      [
        [0, 2.4],
        [2.5, 0.4],
        [4, 0.35],
        [5, 0.35]
      ],
      [
        [1.5, 0.4],
        [3, 0.9],
        [5.5, 0.4]
      ]
    ]
  };
  const CLAVE = [0, 1.5, 3, 5, 6.5];
  function make(pr, { beats = 4, style = 'swing', parts = {}, seed = 1, k, sc } = {}) {
    const R = rng(seed * 7919 + 3),
      ev = [],
      N = pr.length,
      len = N * beats,
      P = { b: 1, c: 1, d: 1, ...parts },
      cs = [],
      v0 = (v, a = 0.08) => Math.max(0.04, v * (1 - a + R() * 2 * a));
    pr.forEach((b, i) => b.forEach(c => cs.push({ ...c, t: i * beats + c.t, bar: i })));
    const M = cs.length,
      ctx = k && sc && T.SC[sc] && T.sdeg(sc).length == 7 ? new Set(T.sdeg(sc).map(g => T.pc(T.up(k, g)))) : null;
    // h: adelanto o retraso en segundos, lo justo para que no suene a máquina
    const add = (t, d, i, m, v, h = 0) =>
        ev.push({ t: Math.max(0, t), d, i, m, v: +Math.min(1, v).toFixed(3), h: h + (R() - 0.5) * 0.007 }),
      de = t => {
        let j = M - 1;
        while (j && cs[j].t > t + 1e-6) j--;
        return j;
      },
      vuelta = seed > 1;
    if (style == 'pedal') {
      const T2 = len;
      cs.forEach((c, i) => {
        const r = near(bajoDe(c.s), 43, 36, 48),
          q = T.parse(c.s).q,
          dis = /dim|b5/.test(q);
        let d = c.d;
        while (cs[i + 1] && i + 1 < M && cs[i + 1].s == c.s) break;
        add(c.t, d * 1.01, 'org', r, 0.62);
        add(c.t, d * 1.01, 'org', r + (dis ? 6 : 7), 0.4);
        add(c.t, d * 1.01, 'org', r + 12, 0.32);
      });
      ev.forEach(e => (e.h = 0));
      return { ev, len: T2, cs };
    }
    // --- contrabajo ---
    if (P.b) {
      let last = 43;
      const no = (t, d, m, v, h = 0) => add(t, d, 'bass', m, v0(v), h);
      cs.forEach((c, i) => {
        const nx = cs[(i + 1) % M],
          pv = cs[i - 1],
          mismo = pv && pv.s == c.s,
          k1 = T.parse(c.s),
          root = bajoDe(c.s),
          r = near(root, T.mod(last - 40, 14) + 39, 31, 48),
          ts = T.tones(k1).map(z => T.pc(z.n)),
          cer = (p, q, lo = 31, hi = 52) => near(p, q, lo, hi),
          quinta = cer(ts[2] ?? root, r > 41 ? r - 5 : r + 7),
          nr = bajoDe(nx.s);
        const llega = u => {
          const t = cer(nr, u);
          return t > u || (t == u && R() < 0.5) ? t - 1 : t + 1;
        };
        if (style == 'swing') {
          const dos = !vuelta && N > 4 && c.d >= 4;
          if (dos) {
            const L = anda({ ...c, d: 4 }, nx, last, R, mismo, ctx),
              b = ts.includes(L[2] % 12) ? L[2] : quinta;
            no(c.t, 1.85, L[0], 0.84);
            no(c.t + 2, 1.7, b, 0.78);
            if (R() < 0.45) no(c.t + 3.5, 0.42, llega(b), 0.5);
            last = b;
          } else {
            const L = anda(c, nx, last, R, mismo, ctx);
            L.forEach((m, j) => {
              no(c.t + j, 0.93, m, 0.8 + (j % 2 ? 0.07 : 0), 0.004);
              if (j && R() < 0.11) no(c.t + j + 0.5, 0.25, R() < 0.6 ? m : L[j - 1], 0.34);
            });
            last = L[L.length - 1];
          }
        } else if (style == 'shuffle') {
          const r = near(root, 39, 32, 43),
            six = T.mod(root + (/^m(?!aj)/.test(k1.q) ? 10 : 9), 12),
            b7 = T.mod(root + 10, 12),
            baja = mismo && c.bar % 2 && c.d >= 4;
          const a = baja
            ? [r + 12 > 52 ? r : r + 12, cer(b7, r + 10), cer(six, r + 9), quinta > r ? quinta : quinta + 12]
            : [r, cer(ts[1] ?? root, r + 4, r, r + 6), cer(ts[2] ?? root, r + 7, r, r + 9), cer(six, r + 9, r, r + 12)];
          for (let j = 0; j < c.d; j++) {
            let m = a[j % 4];
            if (j == c.d - 1 && !baja && nx.s != c.s) m = llega(a[Math.max(0, j - 1)]);
            no(c.t + j, 0.86, m, 0.86);
            if (R() < 0.14) no(c.t + j + 0.5, 0.28, m, 0.38);
            last = m;
          }
        } else if (style == 'bossa') {
          no(c.t, 1.4, r, 0.84);
          if (c.d >= 4) {
            no(c.t + 1.5, 0.45, quinta, 0.5);
            no(c.t + 2, 1.35, quinta, 0.78);
            no(c.t + 3.5, 0.45, nx.s == c.s ? r : cer(nr, quinta), 0.5);
          } else if (c.d >= 2) no(c.t + 1.5, 0.45, nx.s == c.s ? quinta : cer(nr, r), 0.5);
          last = quinta;
        } else if (style == 'funk') {
          const b7 = cer(T.mod(root + 10, 12), r - 2),
            o = r + 12 > 52 ? r : r + 12,
            A = [
              [
                [0, 0.6, r, 0.95],
                [0.75, 0.2, r, 0.55],
                [1.75, 0.22, b7, 0.6],
                [2, 0.5, r, 0.85],
                [2.75, 0.2, quinta, 0.6],
                [3.5, 0.4, llega(r), 0.66]
              ],
              [
                [0, 0.45, r, 0.95],
                [1.5, 0.22, o, 0.62],
                [1.75, 0.22, o, 0.5],
                [2.5, 0.4, b7, 0.72],
                [3.25, 0.2, quinta, 0.55],
                [3.5, 0.4, quinta, 0.66]
              ],
              [
                [0, 0.9, r, 0.95],
                [1.5, 0.4, quinta, 0.66],
                [2, 0.25, b7, 0.7],
                [2.5, 0.7, r, 0.8],
                [3.75, 0.2, llega(r), 0.55]
              ]
            ];
          A[(c.bar + (R() < 0.3 ? 1 : 0)) % 3].forEach(([t, d, m, v]) => t < c.d && no(c.t + t, Math.min(d, c.d - t), m, v));
          last = r;
        } else if (style == 'vals') {
          if (vuelta && c.d >= 3 && R() < 0.6) {
            const L = anda(c, nx, last, R, mismo, ctx);
            L.forEach((m, j) => no(c.t + j, 0.92, m, j ? 0.72 : 0.86));
            last = L[L.length - 1];
          } else {
            no(c.t, c.d >= 3 ? 1.9 : 0.9, r, 0.86);
            if (c.d >= 3 && R() < 0.55) no(c.t + 2, 0.85, R() < 0.5 ? quinta : llega(r), 0.62);
            last = r;
          }
        } else {
          no(c.t, Math.min(c.d, 2) * 0.95, r, 0.8);
          if (c.d > 2) no(c.t + 2, 1.35, quinta, 0.7);
          if (c.d > 3 && R() < 0.6) no(c.t + 3.5, 0.42, nx.s == c.s ? r : llega(quinta), 0.46);
          last = quinta;
        }
      });
    }
    // --- acordes ---
    if (P.c) {
      let pv = null;
      const vs = cs.map((c, i) => (pv = comp(c.s, cs[(i + 1) % M].s, pv, ctx))),
        set = FR[style] || FR.swing,
        dob = beats * 2;
      let an = -1;
      for (let b = 0; b < N; b += 2) {
        let q = an >= 0 && R() < 0.34 ? an : Math.floor(R() * set.length);
        if (style == 'balada' && !vuelta) q = 0;
        an = q;
        let ult = -9;
        const H = set[q].filter(([t]) => t < dob && b * beats + t < len);
        // ningún acorde se queda sin sonar
        cs.forEach(c => {
          const a = c.t - b * beats;
          if (a >= 0 && a < dob && !H.some(([t]) => t >= a - 0.5 && t < a + c.d - 0.49))
            H.push([a + (style == 'swing' || style == 'funk' ? 0.5 * (R() < 0.5) : 0), Math.min(0.9, c.d * 0.8)]);
        });
        H.sort((x, y) => x[0] - y[0]);
        H.forEach(([t, d], hi) => {
          const t0 = b * beats + t;
          let j = de(t0);
          const nx = cs[(j + 1) % M],
            fr = t % 1 > 0.4,
            ant = fr && ((nx.t - t0 <= 0.5 + 1e-6 && nx.t > t0) || (j == M - 1 && len - t0 <= 0.5 + 1e-6));
          if (ant) j = (j + 1) % M;
          const tope = H[hi + 1] ? H[hi + 1][0] - t : dob - t,
            D = Math.min(d, tope * 0.97, ant ? 9 : cs[j].t + cs[j].d - t0);
          if (t0 - ult < 0.2) return;
          ult = t0;
          const v = (style == 'balada' ? 0.5 : style == 'bossa' ? 0.5 : 0.56) * (fr ? 1.08 : 1) * (d < 0.5 ? 1.04 : 0.94);
          vs[j].forEach((m, z) =>
            add(
              t0,
              Math.max(0.16, D),
              'ep',
              m,
              v0(v * (z == vs[j].length - 1 ? 1.12 : 0.93), 0.06),
              (style == 'balada' ? z * 0.022 : z * 0.003) + 0.006
            )
          );
        });
      }
    }
    // --- batería ---
    if (P.d)
      for (let b = 0; b < N; b++) {
        const o = b * beats,
          h = (t, i, v, z = 0) => {
            if (o + t < len - 0.01) add(o + t, 0.2, i, 0, v0(v, 0.1), z);
          },
          fin = (b + 1) % (N % 12 == 0 ? 12 : 8) == 0 || b == N - 1,
          cu = (b + 1) % 4 == 0;
        if (b == 0 && vuelta) {
          h(0, 'cr', style == 'balada' || style == 'bossa' ? 0.3 : 0.46);
          if (style != 'bossa') h(0, 'kf', 0.42);
        }
        if (style == 'swing') {
          for (let t = 0; t < beats; t++) {
            h(t, 'rd', t % 2 ? 0.72 : 0.56, -0.002);
            if (t % 2 && !(R() < 0.12)) h(t + 0.5, 'rd', 0.4);
          }
          if (R() < 0.16) h(0.5, 'rd', 0.3);
          for (let t = 1; t < beats; t += 2) h(t, 'hh', 0.62);
          for (let t = 0; t < beats; t++) h(t, 'kk', 0.17);
          if (fin) {
            const L = [
              [2, 0.34],
              [2.5, 0.4],
              [3, 0.5],
              [3.5, 0.6]
            ];
            L.forEach(([t, v]) => R() < 0.85 && h(t, 'sn', v));
            if (R() < 0.6) h(3.5, 'kf', 0.4);
          } else {
            if (R() < 0.34) h([0.5, 1.5, 2.5, 3.5][Math.floor(R() * 4)], 'gh', 0.34);
            if (cu && R() < 0.5) {
              h(3.5, 'sn', 0.36);
            }
            if (R() < 0.2) h([1.5, 3.5][Math.floor(R() * 2)], 'kk', 0.42);
          }
        } else if (style == 'balada') {
          for (let t = 0; t < beats; t++) {
            h(t, 'rs', t % 2 ? 0.5 : 0.4);
            if (t % 2 && R() < 0.3) h(t + 0.5, 'rs', 0.26);
          }
          for (let t = 0; t < beats; t += 2) h(t, 'br', 0.55);
          for (let t = 1; t < beats; t += 2) h(t, 'hh', 0.4);
          h(0, 'kk', 0.26);
          if (fin) h(3, 'rim', 0.3);
          else if (cu && R() < 0.5) h(3.5, 'kk', 0.2);
        } else if (style == 'bossa') {
          for (let t = 0; t < beats; t += 0.5) h(t, 'hc', t % 1 ? 0.34 : 0.5);
          for (let t = 0; t < beats; t += 0.5) h(t, t % 1 ? 'su' : 'sd', 0.22);
          [
            [0, 0.5],
            [1.5, 0.3],
            [2, 0.46],
            [3.5, 0.3]
          ].forEach(([t, v]) => h(t, 'kk', v));
          CLAVE.forEach(t => {
            const u = t - (b % 2) * 4;
            if (u >= 0 && u < 4) h(u, 'rim', 0.56);
          });
          if (fin) h(3.5, 'ho', 0.34);
        } else if (style == 'funk') {
          for (let t = 0; t < beats; t += 0.5) h(t, 'hc', t % 1 ? 0.4 : 0.62);
          if (R() < 0.4) h([0.75, 2.25, 3.25][Math.floor(R() * 3)], 'hc', 0.3);
          [
            [0, 0.8],
            [b % 2 ? 2.25 : 1.75, 0.5],
            [2.5, 0.7]
          ].forEach(([t, v]) => h(t, 'kf', v));
          [1, 3].forEach(t => h(t, 'sf', 0.62));
          [
            [0.75, 0.26],
            [2.25, 0.3],
            [3.75, 0.26]
          ].forEach(([t, v]) => R() < 0.5 && h(t, 'gh', v));
          if (cu) h(3.5, 'ho', 0.4);
          if (fin)
            [
              [3.25, 0.4],
              [3.5, 0.46],
              [3.75, 0.55]
            ].forEach(([t, v]) => h(t, 'sn', v));
        } else if (style == 'shuffle') {
          for (let t = 0; t < beats; t++) {
            h(t, 'rd', t % 2 ? 0.62 : 0.54);
            h(t + 0.5, 'rd', 0.34);
          }
          for (let t = 1; t < beats; t += 2) h(t, 'hh', 0.5);
          [0, 2].forEach(t => h(t, 'kf', 0.6));
          if (R() < 0.35) h(1.5, 'kk', 0.4);
          [1, 3].forEach(t => h(t, 'sf', 0.56));
          if (fin)
            [
              [beats - 1.5, 0.4],
              [beats - 0.67, 0.4],
              [beats - 0.33, 0.5]
            ].forEach(([t, v]) => ev.push({ t: o + t, d: 0.2, i: 'sn', m: 0, v, h: 0 }));
          else if (R() < 0.25) h(2.5, 'gh', 0.36);
        } else if (style == 'vals') {
          h(0, 'rd', 0.6);
          h(1, 'rd', 0.46);
          h(1.5, 'rd', 0.3);
          h(2, 'rd', 0.48);
          h(1, 'hh', 0.5);
          if (b % 2) h(2, 'hh', 0.34);
          h(0, 'kk', 0.34);
          if (R() < 0.3) h(1.5, 'gh', 0.3);
          if (fin)
            [
              [1.5, 0.34],
              [2, 0.4],
              [2.5, 0.46]
            ].forEach(([t, v]) => h(t, 'sn', v));
        }
      }
    ev.sort((a, b) => a.t - b.t);
    return { ev, len, cs };
  }
  return { prog, trProg, make, comp, rng, near };
})();
