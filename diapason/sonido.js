/* ===== SONIDO: instrumentos grabados, mezcla y secuenciador ===== */
const Au = (() => {
  const AX = window.AudioContext || window.webkitAudioContext,
    IX = {
      bajo: [
        [30.02, 0.2, 2.0],
        [30.04, 2.25, 2.0],
        [33.05, 4.3, 2.0],
        [33.1, 6.35, 2.0],
        [35.92, 8.4, 2.0],
        [35.92, 10.45, 2.0],
        [39.09, 12.5, 2.0],
        [39.11, 14.55, 2.0],
        [42.04, 16.6, 2.0],
        [42.02, 18.65, 2.0],
        [44.93, 20.7, 2.0],
        [44.93, 22.75, 2.0],
        [48.03, 24.8, 2.0],
        [48.05, 26.85, 2.0],
        [50.88, 28.9, 2.0],
        [50.88, 30.95, 2.0],
        [53.98, 33.0, 2.0],
        [53.98, 35.05, 2.0]
      ],
      piano: [
        [40.07, 0.2, 4.2],
        [45.04, 4.45, 4.2],
        [50.05, 8.7, 4.2],
        [55.03, 12.95, 4.2],
        [59.02, 17.2, 4.2],
        [62.05, 21.45, 4.2],
        [65.0, 25.7, 4.2],
        [71.04, 29.95, 4.2],
        [76.05, 34.2, 3.0],
        [81.04, 37.25, 3.0],
        [86.04, 40.3, 3.0]
      ],
      guitarra: [
        [40.01, 0.2, 3.0],
        [41.09, 3.25, 3.0],
        [43.1, 6.3, 3.0],
        [45.03, 9.35, 3.0],
        [47.07, 12.4, 3.0],
        [50.05, 15.45, 3.0],
        [52.05, 18.5, 3.0],
        [54.03, 21.55, 3.0],
        [56.07, 24.6, 3.0],
        [58.12, 27.65, 2.485],
        [60.09, 30.1848, 2.398],
        [62.08, 32.633, 3.0],
        [64.0, 35.683, 3.0],
        [66.03, 38.733, 3.0],
        [69.03, 41.783, 3.0],
        [71.14, 44.833, 1.889],
        [73.09, 46.7723, 1.738],
        [75.04, 48.5607, 1.257],
        [76.99, 49.8676, 1.546],
        [78.99, 51.4635, 1.424],
        [81.08, 52.9378, 1.614],
        [84.07, 54.602, 0.895]
      ],
      vibrafono: [
        [57, 0.2, 3.2],
        [60, 3.45, 3.2],
        [64, 6.7, 3.2],
        [67, 9.95, 3.2],
        [71, 13.2, 3.2],
        [74, 16.45, 3.2],
        [77, 19.7, 3.2],
        [81, 22.95, 3.2],
        [84, 26.2, 3.2],
        [88, 29.45, 3.2]
      ],
      coro: [
        [40, 0.2, 3.12],
        [43, 3.37, 3.12],
        [46, 6.54, 3.12],
        [49, 9.71, 3.12],
        [52, 12.88, 3.12],
        [55, 16.05, 3.12],
        [58, 19.22, 3.12],
        [61, 22.39, 3.12],
        [64, 25.56, 3.12],
        [67, 28.73, 3.12],
        [70, 31.9, 3.12],
        [73, 35.07, 3.12],
        [76, 38.24, 3.12],
        [79, 41.41, 3.12],
        [82, 44.58, 3.12]
      ],
      _bucle: [1.2, 3.1],
      bateria_k: {
        rd: [
          [0.2, 1.7],
          [1.95, 1.7],
          [3.7, 1.7],
          [5.45, 1.7]
        ],
        rs: [
          [7.2, 1.3],
          [8.55, 1.3],
          [9.9, 1.3],
          [11.25, 1.3]
        ],
        cr: [[12.6, 3.2]],
        hh: [
          [15.85, 0.24],
          [16.14, 0.24],
          [16.43, 0.24],
          [16.72, 0.24]
        ],
        hc: [
          [17.01, 0.2],
          [17.26, 0.2],
          [17.51, 0.2],
          [17.76, 0.2]
        ],
        ho: [
          [18.01, 0.75],
          [18.81, 0.75]
        ],
        kk: [
          [19.61, 0.42],
          [20.08, 0.42],
          [20.55, 0.42]
        ],
        kf: [
          [21.02, 0.5],
          [21.57, 0.5],
          [22.12, 0.5]
        ],
        gh: [
          [22.67, 0.3],
          [23.02, 0.3],
          [23.37, 0.3]
        ],
        sn: [
          [23.72, 0.42],
          [24.19, 0.42]
        ],
        sf: [
          [24.66, 0.5],
          [25.21, 0.5]
        ],
        rim: [
          [25.76, 0.3],
          [26.11, 0.3]
        ],
        cl: [
          [26.46, 0.3],
          [26.81, 0.3]
        ],
        sd: [
          [27.16, 0.2],
          [27.41, 0.2],
          [27.66, 0.2]
        ],
        su: [
          [27.91, 0.2],
          [28.16, 0.2],
          [28.41, 0.2]
        ],
        cb: [
          [28.66, 0.35],
          [29.06, 0.35]
        ],
        pl: [
          [29.46, 0.3],
          [29.81, 0.3],
          [30.16, 0.3]
        ],
        br: [
          [30.51, 0.62],
          [31.18, 0.62],
          [31.85, 0.62]
        ]
      }
    };
  // qué archivo necesita cada instrumento. El órgano y el pitido se generan al vuelo
  const BAT = Object.keys(IX.bateria_k || {}),
    BANCO = { gtr: 'guitarra', bass: 'bajo', ep: 'piano', vib: 'vibrafono', vox: 'coro' };
  BAT.forEach(k => (BANCO[k] = 'bateria'));
  const tim = { tec: 'ep', met: 'bip' },
    niv = { bass: 1, ep: 1, dr: 1, gtr: 1 };
  let AC = null,
    out,
    rev,
    vol = 0.9,
    cur = null,
    ses = null,
    hook = null,
    pulso = null,
    aviso = null,
    ocio = null;
  const ban = {},
    pide = {},
    rr = {};
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function cadena(c) {
    out = c.createGain();
    out.gain.value = vol;
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -9;
    lim.knee.value = 9;
    lim.ratio.value = 8;
    lim.attack.value = 0.003;
    lim.release.value = 0.16;
    out.connect(lim);
    lim.connect(c.destination);
    // sala pequeña: cola corta y oscura
    const sr = c.sampleRate,
      n = Math.floor(sr * 1.15),
      ir = c.createBuffer(2, n, sr);
    let s = 12345;
    const al = () => (s = (s * 1103515245 + 12345) % 2147483648) / 1073741824 - 1;
    for (let k = 0; k < 2; k++) {
      const d = ir.getChannelData(k);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        const x = i / n;
        lp += (0.5 - 0.34 * x) * (al() - lp);
        d[i] = lp * (1 - x) ** 3.4 * (i < sr * 0.004 ? 0 : 1);
      }
    }
    rev = c.createConvolver();
    rev.buffer = ir;
    const g = c.createGain();
    g.gain.value = 0.62;
    rev.connect(g);
    g.connect(out);
    sesion();
  }
  function init() {
    clearTimeout(ocio);
    ocio = setTimeout(duerme, 45e3);
    if (AC) {
      if (AC.state != 'running') AC.resume();
      return AC;
    }
    if (!AX) return null;
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (e) {}
    try {
      AC = new AX({ latencyHint: 0.06 });
    } catch (e) {
      AC = new AX();
    }
    cadena(AC);
    AC.resume();
    return AC;
  }
  // sin nada que sonar, el audio se duerme y no gasta batería
  const duerme = () => {
    if (cur) {
      ocio = setTimeout(duerme, 45e3);
      return;
    }
    AC?.suspend();
  };
  // cada reproducción tiene su juego de canales: al parar se apagan todos a la vez, sin chasquido
  function sesion() {
    const c = AC,
      g = c.createGain(),
      r = c.createGain();
    g.connect(out);
    r.connect(rev);
    ses = { g, r, b: {} };
  }
  const CAN = {
    bass: [
      0.6,
      0.02,
      0,
      [
        ['highpass', 38, 0.7],
        ['peaking', 130, 0.8, -1.5],
        ['peaking', 900, 0.8, 5]
      ]
    ],
    ep: [
      1.05,
      0.12,
      -0.14,
      [
        ['highpass', 120, 0.7],
        ['peaking', 350, 0.8, -2],
        ['highshelf', 3000, 0.7, 2.5]
      ]
    ],
    gtr: [1, 0.15, 0, [['highpass', 70, 0.7]]],
    vib: [0.8, 0.2, -0.1],
    vox: [0.8, 0.42, 0, [['highpass', 90, 0.7]]],
    org: [0.36, 0.16, 0],
    mt: [0.75, 0, 0],
    fx: [0.5, 0.12, 0],
    rd: [0.95, 0.1, 0.2],
    hh: [1, 0.06, -0.22],
    kk: [0.85, 0.03, 0],
    sn: [0.95, 0.12, 0.04],
    pc: [0.85, 0.1, -0.1]
  };
  const canal = n => {
    if (ses.b[n]) return ses.b[n];
    const [n0, ac] = n.split('/'),
      c = AC,
      [v, e, p, q] = CAN[n0],
      a = c.createGain(),
      k = ac ? 'ep' : n0 == 'bass' ? 'bass' : n0 == 'gtr' ? 'gtr' : ['rd', 'hh', 'kk', 'sn', 'pc'].includes(n0) ? 'dr' : '';
    a.gain.value = v * (k ? niv[k] * (ses.m?.[k] ?? 1) : 1);
    a._v = v;
    a._k = k;
    let t = a;
    (q || []).forEach(([ty, f, Q, G]) => {
      const x = c.createBiquadFilter();
      x.type = ty;
      x.frequency.value = f;
      x.Q.value = Q;
      if (G != null) x.gain.value = G;
      t.connect(x);
      t = x;
    });
    if (p && c.createStereoPanner) {
      const x = c.createStereoPanner();
      x.pan.value = p;
      t.connect(x);
      t = x;
    }
    t.connect(ses.g);
    if (e) {
      const s = c.createGain();
      s.gain.value = e;
      t.connect(s);
      s.connect(ses.r);
    }
    return (ses.b[n] = a);
  };
  function corta() {
    if (!AC) return;
    const o = ses,
      t = AC.currentTime;
    [o.g, o.r].forEach(n => n.gain.setTargetAtTime(0, t, 0.018));
    setTimeout(() => {
      o.g.disconnect();
      o.r.disconnect();
    }, 260);
    sesion();
  }
  // ---- archivos: se cargan una vez y se quedan listos en memoria ----
  const lee = b =>
    new Promise((ok, no) => {
      const p = AC.decodeAudioData(b, ok, no);
      if (p?.then) p.then(ok, no);
    });
  const carga = n =>
    ban[n]
      ? Promise.resolve(ban[n])
      : pide[n] ||
        (pide[n] = (async () => {
          init();
          const r = await fetch(n + '.mp3');
          if (!r.ok) throw Error(n);
          const b = await lee(await r.arrayBuffer()),
            d = b.getChannelData(0);
          // el MP3 añade un retardo distinto en cada navegador: se mide con el pulso del principio
          let p = 0,
            m = 0;
          for (let i = 0, e = Math.floor(b.sampleRate * 0.17); i < e; i++) {
            const a = Math.abs(d[i]);
            if (a > m) {
              m = a;
              p = i;
            }
          }
          return (ban[n] = { b, o: p / b.sampleRate - 0.03 });
        })().catch(e => {
          delete pide[n];
          throw e;
        }));
  const quien = e =>
    e.fx ? 'fx' : e.i == 'ep' ? tim.tec : e.i == 'mt' ? { bip: 'mt', clave: 'cl', cenc: 'cb', palma: 'pl' }[tim.met] || 'mt' : e.i;
  const faltan = L => [...new Set(L.map(i => BANCO[i]).filter(b => b && !ban[b]))];
  // ---- tocar una muestra ----
  const toma = (n, m) => {
    const L = IX[n];
    let d = 1e9,
      o = [];
    L.forEach(x => {
      const k = Math.abs(x[0] - m);
      if (k < d - 0.3) {
        d = k;
        o = [x];
      } else if (k < d + 0.3) o.push(x);
    });
    const k = n + o[0][0];
    return o[(rr[k] = (rr[k] ?? -1) + 1) % o.length];
  };
  function suena(bk, x, { t, r = 1, v, c, fin, rel = 0.05, lp, at, loop }) {
    const s = AC.createBufferSource(),
      g = AC.createGain(),
      a = bk.o + x[1];
    s.buffer = bk.b;
    s.playbackRate.value = r;
    if (at) {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + at);
    } else g.gain.setValueAtTime(v, t);
    let n = s;
    if (lp) {
      const f = AC.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = lp;
      f.Q.value = 0.4;
      s.connect(f);
      n = f;
    }
    n.connect(g);
    g.connect(canal(c));
    if (loop) {
      s.loop = true;
      s.loopStart = a + loop[0];
      s.loopEnd = a + loop[1];
      s.start(t, a);
    } else s.start(t, a, x[2]);
    if (fin) {
      g.gain.setValueAtTime(v, Math.max(fin, t + (at || 0)));
      g.gain.setTargetAtTime(0, Math.max(fin, t + (at || 0)), rel);
      s.stop(fin + rel * 8);
    }
    return {
      anula() {
        try {
          s.stop();
          g.disconnect();
        } catch (e) {}
      }
    };
  }
  const OSC = {};
  function onda(n, h) {
    if (OSC[n] && OSC[n].c == AC) return OSC[n].w;
    const re = new Float32Array(h.length + 1),
      im = new Float32Array(h.length + 1);
    h.forEach((x, i) => (im[i + 1] = x));
    const w = AC.createPeriodicWave(re, im);
    OSC[n] = { c: AC, w };
    return w;
  }
  function tono(m, t, d, v, c, w, { at = 0.01, rel = 0.05, dec } = {}) {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.setPeriodicWave(w);
    o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + at);
    if (dec) g.gain.setTargetAtTime(0, t + at, dec);
    else g.gain.setValueAtTime(v, Math.max(t + at, t + d));
    g.gain.setTargetAtTime(0, Math.max(t + at, t + d), rel);
    o.connect(g);
    g.connect(canal(c));
    o.start(t);
    o.stop(t + d + rel * 8);
    return {
      anula() {
        try {
          o.stop();
          g.disconnect();
        } catch (e) {}
      }
    };
  }
  const DR = {
    rd: 'rd',
    rs: 'rd',
    cr: 'rd',
    hh: 'hh',
    hc: 'hh',
    ho: 'hh',
    kk: 'kk',
    kf: 'kk',
    gh: 'sn',
    sn: 'sn',
    sf: 'sn',
    rim: 'sn',
    br: 'sn',
    cl: 'pc',
    sd: 'pc',
    su: 'pc',
    cb: 'pc',
    pl: 'pc'
  };
  // iguala el volumen de los acordes según con qué instrumento suenen
  const IGU = { ep: 1, gtr: 0.6, org: 0.65, vib: 1.18, vox: 0.9 };
  // Toca un evento en el instante t y durante d segundos. Devuelve cómo anularlo
  function hit(e, t, d) {
    if (!AC) return;
    const q = quien(e),
      G = e.i == 'ep' ? '/a' : '',
      v = Math.max(0, e.v ?? 0.7) * (G ? IGU[q] || 1 : 1),
      b = BANCO[q];
    if (b && !ban[b]) return;
    if (e.i == 'mt') {
      if (q == 'mt') {
        const o = AC.createOscillator(),
          g = AC.createGain();
        o.frequency.value = e.m ? 1760 : 1175;
        g.gain.setValueAtTime(v, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        o.connect(g);
        g.connect(canal('mt'));
        o.start(t);
        o.stop(t + 0.06);
        return {
          anula() {
            try {
              o.stop();
              g.disconnect();
            } catch (e) {}
          }
        };
      }
      const L = IX.bateria_k[q];
      return suena(ban.bateria, [0, ...L[(rr[q] = (rr[q] ?? -1) + 1) % L.length]], { t, v: v * 1.9, r: e.m ? 1.12 : 1, c: 'mt' });
    }
    if (q == 'fx') return tono(e.m, t, d, v * 0.5, 'fx', onda('fx', [1, 0.35, 0.1, 0.12]), { dec: 0.22 });
    if (q == 'org')
      return tono(e.m, t, Math.max(0.15, d), v * 0.8, 'org' + G, onda('org', [1, 0.8, 0.62, 0.42, 0, 0.22, 0, 0.16]), {
        at: 0.06,
        rel: 0.09
      });
    if (q == 'vox') {
      const x = toma('coro', e.m);
      return suena(ban.coro, x, {
        t,
        r: 2 ** ((e.m - x[0]) / 12),
        v,
        c: 'vox' + G,
        at: Math.min(0.09, d * 0.3),
        fin: t + d,
        rel: 0.09,
        loop: IX._bucle
      });
    }
    if (b == 'bateria') {
      const L = IX.bateria_k[q],
        k = (rr[q] = ((rr[q] ?? -1) + 1 + (L.length > 2 && Math.random() < 0.4 ? 1 : 0)) % L.length);
      return suena(ban.bateria, [0, ...L[k]], {
        t,
        v: v * (0.94 + Math.random() * 0.12),
        r: 0.985 + Math.random() * 0.03,
        c: DR[q],
        fin: 0
      });
    }
    const x = toma(b, e.m),
      r = 2 ** ((e.m - x[0]) / 12);
    if (q == 'gtr')
      return suena(ban[b], x, {
        t,
        r,
        v: v * 1.05,
        c: 'gtr' + G,
        fin: t + Math.max(d, 0.1),
        rel: 0.045,
        lp: v < 0.85 ? 900 + v * v * 9500 : 0
      });
    if (q == 'bass') return suena(ban[b], x, { t, r, v: v * 1.15, c: 'bass', fin: t + Math.max(d, 0.1), rel: 0.035 });
    if (q == 'vib') return suena(ban[b], x, { t, r, v: v * 1.1, c: 'vib' + G, fin: t + Math.max(d, 0.35), rel: 0.14 });
    return suena(ban[b], x, { t, r, v, c: 'ep' + G, fin: t + Math.max(d, 0.09), rel: 0.05 });
  }
  const swAmt = b => Math.max(0.04, Math.min(0.1667, 0.1667 - (b - 120) * 0.0007));
  const swing = (t, a) => {
    if (!a) return t;
    const i = Math.floor(t + 1e-6),
      f = t - i;
    return i + (f < 0.5 ? (f * (0.5 + a)) / 0.5 : 0.5 + a + ((f - 0.5) * (0.5 - a)) / 0.5);
  };
  /* Secuenciador. o: {gen(k)→{ev,len}, bpm, loops(0=∞), count (pulsos de entrada), beats, sw, click, fondo, onBeat(b,k), onCount(n), onEv(e,on), onEnd, onStop}
   Todo se programa con medio segundo de margen en el reloj de audio; si la pantalla va lenta, el ritmo no se entera. */
  function play(o) {
    stop();
    if (!init()) return null;
    if (o.mez) ses.m = { ...o.mez };
    const st = { bpm: o.bpm || 90, k: 0, dead: 0, o, q: [], lejos: 0 },
      cnt = o.count || 0,
      beats = o.beats || 4,
      vis = [];
    let aT = 0,
      aB = 0,
      base = cnt,
      blk = null,
      ix = 0,
      nb = 0,
      cb = 0,
      listo = 0;
    const tm = b => aT + ((b - aB) * 60) / st.bpm,
      bt = t => aB + ((t - aT) * st.bpm) / 60,
      sw = t => (o.sw ? swing(t, typeof o.sw == 'number' && o.sw < 0.5 ? o.sw : swAmt(st.bpm)) : t);
    const pon = (b, d, f) => {
        const t = tm(b),
          n = AC.currentTime;
        if (t < n - 0.03) {
          st.tarde = (st.tarde || 0) + 1;
          return;
        }
        const r = { b, d, f, t: Math.max(t, n) };
        r.h = f(r.t, (d * 60) / st.bpm);
        st.q.push(r);
      },
      ver = (b, f) => vis.push({ b, f });
    const sig = () => {
      blk = o.gen(st.k);
      ix = 0;
      nb = 0;
    };
    const tick = () => {
      if (st.dead || !listo) return;
      const hz = AC.currentTime + (document.hidden ? 3.2 : 0.5);
      if (st.q.length > 60) st.q = st.q.filter(r => r.t > AC.currentTime - 0.2);
      while (cb < cnt && tm(cb) < hz) {
        const b = cb++;
        pon(b, 0.1, t => hit({ i: 'mt', m: b % beats == 0 ? 1 : 0, v: 0.6 }, t, 0.1));
        ver(b, () => o.onCount && o.onCount(cnt - b));
      }
      for (let g = 0; g < 6000 && blk; g++) {
        let any = 0;
        if (nb < blk.len && tm(base + nb) < hz) {
          const b = nb++,
            k = st.k;
          if (o.click)
            pon(base + b, 0.1, t => hit({ i: 'mt', m: b % beats == 0 ? 1 : 0, v: typeof o.click == 'number' ? o.click : 0.4 }, t, 0.1));
          ver(base + b, () => {
            if (pulso && !o.np) pulso(b, 60 / st.bpm);
            o.onBeat && o.onBeat(b, k);
          });
          any = 1;
        }
        while (ix < blk.ev.length && tm(base + sw(blk.ev[ix].t)) < hz) {
          const e = blk.ev[ix++],
            a = base + sw(e.t),
            z = base + sw(e.t + e.d);
          if (!e.mute) pon(a + ((e.h || 0) * st.bpm) / 60, z - a, (t, d) => hit(e, t, d));
          if (o.onEv && e.ix) {
            ver(a, () => o.onEv(e, 1));
            ver(z - 0.04, () => o.onEv(e, 0));
          }
          any = 1;
        }
        if (ix >= blk.ev.length && nb >= blk.len) {
          base += blk.len;
          st.k++;
          if (o.loops && st.k >= o.loops) {
            blk = null;
            ver(base + 0.05, () => {
              stop(st);
              o.onEnd && o.onEnd();
            });
          } else sig();
          any = 1;
        }
        if (!any) break;
      }
    };
    const raf = () => {
      if (st.dead) return;
      if (listo) {
        const n = bt(AC.currentTime - Math.min(0.4, AC.outputLatency || AC.baseLatency || 0.02));
        for (let i = 0; i < vis.length; i++)
          if (vis[i].b <= n) {
            const f = vis[i].f;
            vis.splice(i--, 1);
            try {
              f();
            } catch (e) {
              console.error(e);
            }
            if (st.dead) return;
          }
      }
      st.r = requestAnimationFrame(raf);
    };
    // cambio de tempo en marcha: lo ya programado se recoloca
    st.setBpm = v => {
      if (!listo || v == st.bpm) {
        st.bpm = v;
        return;
      }
      const n = AC.currentTime + 0.04,
        B = bt(n);
      aT = n;
      aB = B;
      st.bpm = v;
      st.q.forEach(r => {
        if (r.t > n && r.b >= B) {
          r.h && r.h.anula();
          r.t = tm(r.b);
          r.h = r.f(r.t, (r.d * 60) / v);
        }
      });
      tick();
    };
    st.tick = tick;
    st.stop = () => stop(st);
    cur = st;
    sig();
    const va = () => {
      if (st.dead) return;
      aT = AC.currentTime + 0.1;
      listo = 1;
      tick();
      st.i = setInterval(tick, 70);
      raf();
    };
    const L = faltan([...blk.ev.map(quien), ...(cnt || o.click ? [quien({ i: 'mt' })] : [])]);
    const lis = () => (AC.state == 'running' ? va() : AC.resume().then(va, va));
    if (L.length) {
      const z = setTimeout(() => aviso && aviso(1), 280);
      Promise.all(L.map(carga)).then(
        () => {
          clearTimeout(z);
          aviso && aviso(0);
          lis();
        },
        () => {
          clearTimeout(z);
          aviso && aviso(-1);
          stop(st);
        }
      );
    } else lis();
    if (hook) hook();
    if (o.nom) media(o.nom);
    return st;
  }
  // volumen de cada grupo: el general (niv) y el de esta pista (ses.m). Cambia sin cortar lo que suena
  const pesa = k =>
    ses &&
    Object.values(ses.b).forEach(b => {
      if (b._k == k) b.gain.setTargetAtTime(b._v * niv[k] * (ses.m?.[k] ?? 1), AC.currentTime, 0.03);
    });
  function stop(s) {
    const c = s || cur;
    if (!c || c.dead) return;
    c.dead = 1;
    clearInterval(c.i);
    cancelAnimationFrame(c.r);
    if (cur == c) cur = null;
    corta();
    media(0);
    c.o.onStop && c.o.onStop();
  }
  // Con la pantalla apagada sigue sonando. Un audio mudo en bucle hace que el móvil muestre la pausa en la pantalla de bloqueo
  let mudo = null;
  function media(t) {
    const M = navigator.mediaSession;
    if (!t) {
      if (mudo && !mudo.paused) mudo.pause();
      if (M)
        try {
          M.playbackState = 'none';
        } catch (e) {}
      return;
    }
    if (!M) return;
    try {
      if (!mudo) {
        const n = 8e3 * 6,
          b = new DataView(new ArrayBuffer(44 + n)),
          w = (p, s) => [...s].forEach((c, i) => b.setUint8(p + i, c.charCodeAt(0)));
        w(0, 'RIFF');
        b.setUint32(4, 36 + n, 1);
        w(8, 'WAVEfmt ');
        b.setUint32(16, 16, 1);
        b.setUint16(20, 1, 1);
        b.setUint16(22, 1, 1);
        b.setUint32(24, 8e3, 1);
        b.setUint32(28, 8e3, 1);
        b.setUint16(32, 1, 1);
        b.setUint16(34, 8, 1);
        w(36, 'data');
        b.setUint32(40, n, 1);
        for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
        mudo = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
        mudo.loop = true;
        ['pause', 'stop'].forEach(a => M.setActionHandler(a, () => stop()));
      }
      if (window.MediaMetadata)
        M.metadata = new MediaMetadata({
          title: t,
          artist: 'Diapasón',
          artwork: [{ src: 'icono-192.png', sizes: '192x192', type: 'image/png' }]
        });
      mudo.play().then(
        () => {
          M.playbackState = 'playing';
        },
        () => {}
      );
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (!cur) return;
    if (document.hidden) cur.tick();
    else if (AC.state != 'running') AC.resume();
  });
  // deja los instrumentos listos antes de que hagan falta
  const prepara = async (L = ['piano', 'bajo', 'bateria', 'guitarra']) => {
    for (const b of L)
      try {
        await carga(b);
      } catch (e) {
        return;
      }
  };
  const one = (ms, i = 'gtr', d = 1.2, gap = 0, v = 0.75, fx) => {
    if (!init()) return;
    const L = ms.map((m, k) => ({ e: { i, m, fx, v: ms.length > 3 ? v * 0.8 : v }, k })),
      f = () => L.forEach(({ e, k }) => hit(e, AC.currentTime + 0.025 + k * gap, d)),
      n = faltan(L.map(x => quien(x.e)));
    if (n.length) Promise.all(n.map(carga)).then(f, () => {});
    else f();
  };
  // Efectos cortos: moneda, premio, racha. No necesitan archivos
  const fx = {
    moneda() {
      one([83, 88], 'ep', 0.14, 0.07, 0.5, 1);
    },
    premio() {
      one([60, 64, 67, 71, 74, 79], 'ep', 0.9, 0.075, 0.6, 1);
    },
    racha() {
      one([45, 52, 57, 61, 64, 69], 'ep', 1.4, 0.09, 0.7, 1);
    },
    cae() {
      one([64, 60], 'ep', 0.2, 0.12, 0.5, 1);
    }
  };
  const click = ok => one(ok ? [76, 83] : [52, 51], 'ep', 0.14, 0.09, 0.55, 1);
  // Mezcla a un archivo, más rápido que el tiempo real (pruebas y «guardar audio»)
  async function graba({ gen, bpm, loops = 1, sw: s, click: ck, count = 0, beats = 4, cola = 1.2 }) {
    init();
    const bl = [...Array(loops)].map((_, k) => gen(k)),
      L = faltan([...bl.flatMap(b => b.ev.map(quien)), ...(ck || count ? [quien({ i: 'mt' })] : [])]);
    await Promise.all(L.map(carga));
    const len = bl.reduce((a, b) => a + b.len, 0) + count,
      real = [AC, out, rev, ses],
      c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.ceil(((len * 60) / bpm + cola) * 44100), 44100);
    AC = c;
    cadena(c);
    const w = t => (s ? swing(t, typeof s == 'number' && s < 0.5 ? s : swAmt(bpm)) : t),
      S = 60 / bpm;
    for (let b = 0; b < count; b++) hit({ i: 'mt', m: b % beats == 0 ? 1 : 0, v: 0.6 }, b * S, 0.1);
    let B = count;
    bl.forEach(b => {
      if (ck) for (let i = 0; i < b.len; i++) hit({ i: 'mt', m: i % beats == 0 ? 1 : 0, v: ck }, (B + i) * S, 0.1);
      b.ev.forEach(e => {
        if (!e.mute) hit(e, Math.max(0, (B + w(e.t)) * S + (e.h || 0)), (w(e.t + e.d) - w(e.t)) * S);
      });
      B += b.len;
    });
    const p = c.startRendering();
    [AC, out, rev, ses] = real;
    return p;
  }
  return {
    init,
    prepara,
    play,
    stop,
    one,
    click,
    fx,
    hit,
    hz,
    swing,
    tim,
    niv,
    carga,
    graba,
    mezcla(k, v) {
      niv[k] = v;
      pesa(k);
    },
    parte(k, v) {
      if (ses) {
        (ses.m = ses.m || {})[k] = v;
        pesa(k);
      }
    },
    set hook(f) {
      hook = f;
    },
    set pulso(f) {
      pulso = f;
    },
    set aviso(f) {
      aviso = f;
    },
    get on() {
      return !!cur;
    },
    get cur() {
      return cur;
    },
    set vol(v) {
      vol = v;
      if (out) out.gain.value = v;
    }
  };
})();
