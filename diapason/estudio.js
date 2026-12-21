/* ===== ESTUDIO 1: cronómetro con bosque, registro, clase y obras ===== */
// ---- árboles: las maderas de una guitarra ----
const ESP = {
  abeto: ['Abeto', 'Tapa clara y brillante', 0],
  cipres: ['Ciprés', 'Aros y fondo de la guitarra flamenca', 0],
  arce: ['Arce', 'Aros y fondo claros', 80],
  cedro: ['Cedro', 'Tapa cálida', 80],
  olivo: ['Olivo', 'Este no suena, pero da sombra', 120],
  almendro: ['Almendro', 'Florece en febrero', 150],
  naranjo: ['Naranjo', 'Su madera es dura y clara', 150],
  palo: ['Palosanto', 'Fondo oscuro y mucha resonancia', 200]
};
const tr = (h, c = '#7A4E33') => `<path d="M46 122l2-${h}h4l2 ${h}z" fill="${c}"/>`;
const ARB = {
  abeto:
    tr(26) +
    '<path d="M50 8l26 40H24z" fill="#4FA35A"/><path d="M50 30l32 42H18z" fill="#3C8E49"/><path d="M50 54l37 48H13z" fill="#2E7A3C"/><path d="M50 8l26 40H50zM50 48l32 24H50zM50 72l37 30H50z" fill="#1F5E2B" opacity=".35"/>',
  cipres:
    tr(18) +
    '<path d="M50 2c16 22 20 52 18 78-1 18-8 28-18 28s-17-10-18-28C30 54 34 24 50 2z" fill="#2F7A4B"/><path d="M50 2c16 22 20 52 18 78-1 18-8 28-18 28z" fill="#1F5E38" opacity=".55"/><path d="M42 40q4 16 1 34M56 30q4 20 0 44" stroke="#4FA06C" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
  arce:
    tr(44) +
    '<path d="M50 100l-16-18M50 92l14-16" stroke="#7A4E33" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="58" r="22" fill="#E0622A"/><circle cx="70" cy="58" r="22" fill="#D04A22"/><circle cx="50" cy="36" r="26" fill="#F08A35"/><circle cx="50" cy="64" r="22" fill="#E8752E"/><g fill="#FFC65A"><circle cx="38" cy="32" r="4"/><circle cx="60" cy="48" r="3.5"/><circle cx="28" cy="60" r="3.5"/></g>',
  cedro:
    tr(40) +
    '<g fill="#3B7F5A"><ellipse cx="50" cy="92" rx="40" ry="9"/><ellipse cx="50" cy="72" rx="34" ry="9"/><ellipse cx="50" cy="52" rx="27" ry="8"/><ellipse cx="50" cy="34" rx="19" ry="7"/><ellipse cx="50" cy="18" rx="10" ry="7"/></g><g fill="#63AE86"><ellipse cx="44" cy="89" rx="26" ry="4"/><ellipse cx="44" cy="69" rx="21" ry="4"/><ellipse cx="45" cy="49" rx="16" ry="3.5"/><ellipse cx="46" cy="31" rx="11" ry="3"/></g>',
  olivo:
    '<path d="M40 122c4-16-6-26 2-42l8-2c8 18 2 28 12 44z" fill="#8B7A66"/><path d="M48 92l-18-14M54 88l18-14" stroke="#8B7A66" stroke-width="5" stroke-linecap="round"/><g fill="#7E9A63"><circle cx="28" cy="62" r="19"/><circle cx="72" cy="60" r="20"/><circle cx="50" cy="44" r="23"/><circle cx="50" cy="68" r="17"/></g><g fill="#A9C08C"><circle cx="40" cy="38" r="7"/><circle cx="66" cy="54" r="6"/><circle cx="24" cy="58" r="6"/></g><g fill="#3D3A52"><circle cx="34" cy="66" r="2.6"/><circle cx="56" cy="52" r="2.6"/><circle cx="76" cy="66" r="2.6"/><circle cx="50" cy="72" r="2.6"/></g>',
  almendro:
    tr(46, '#5E4436') +
    '<path d="M50 98l-18-20M50 90l17-18" stroke="#5E4436" stroke-width="4.5" stroke-linecap="round"/><g fill="#FBD3E0"><circle cx="30" cy="56" r="21"/><circle cx="70" cy="54" r="22"/><circle cx="50" cy="36" r="25"/><circle cx="50" cy="62" r="19"/></g><g fill="#fff"><circle cx="38" cy="30" r="5"/><circle cx="60" cy="40" r="4.5"/><circle cx="26" cy="54" r="4.5"/><circle cx="74" cy="58" r="5"/><circle cx="50" cy="60" r="4.5"/></g><g fill="#E5799D"><circle cx="38" cy="30" r="1.8"/><circle cx="60" cy="40" r="1.8"/><circle cx="26" cy="54" r="1.8"/><circle cx="74" cy="58" r="1.8"/><circle cx="50" cy="60" r="1.8"/></g>',
  naranjo:
    tr(40) +
    '<circle cx="50" cy="52" r="38" fill="#3F9142"/><path d="M50 14a38 38 0 0 1 0 76z" fill="#2B7231" opacity=".45"/><g fill="#FF9A2E"><circle cx="34" cy="38" r="6.5"/><circle cx="62" cy="32" r="6.5"/><circle cx="72" cy="56" r="6.5"/><circle cx="44" cy="62" r="6.5"/><circle cx="26" cy="60" r="6"/><circle cx="58" cy="78" r="6"/></g>',
  palo:
    tr(64, '#4A2A22') +
    '<path d="M50 76L26 50M50 70l22-22M50 62V40" stroke="#4A2A22" stroke-width="4.5" stroke-linecap="round"/><path d="M6 50c4-26 24-38 44-38s40 12 44 38c-14 10-30 4-44 4S20 60 6 50z" fill="#2C8C66"/><path d="M6 50c4-26 24-38 44-38v42C36 54 20 60 6 50z" fill="#4DB488" opacity=".55"/>'
};
// g: crecimiento 0–1. Semilla, brote y árbol
const planta = (e, g = 1) =>
  g < 0.1
    ? '<ellipse cx="50" cy="122" rx="17" ry="6" fill="#8A5F3C"/><circle cx="50" cy="117" r="4" fill="#C99A5B"/>'
    : g < 0.3
      ? `<ellipse cx="50" cy="122" rx="17" ry="6" fill="#8A5F3C"/><g class="bro" transform="translate(50 120) scale(${(0.6 + g * 2).toFixed(2)})"><path d="M0 0v-16" stroke="#4FA35A" stroke-width="3.5" stroke-linecap="round"/><path d="M0-12c-10 0-13-7-13-11 8 0 13 4 13 11zM0-14c9 0 12-7 12-11-8 0-12 4-12 11z" fill="#63BE6E"/></g>`
      : `<g transform="translate(50 122) scale(${Math.min(1, 0.3 + g * 0.7).toFixed(3)}) translate(-50 -122)">${ARB[e] || ARB.abeto}</g>`;
const arbol = (e, w = 60, g = 1) =>
  `<svg viewBox="0 0 100 130" width="${w}" class="arb" aria-hidden="true"><ellipse cx="50" cy="123" rx="26" ry="4.5" fill="#000" opacity=".1"/>${planta(e, g)}</svg>`;
// escena: un árbol por sesión, más alto cuanto más rato
const bosque = (L, h = 170) => {
  const n = L.length,
    P = L.map((s, i) => {
      const x = 24 + ((i * 0.618034 + 0.13) % 1) * 312,
        y = h * 0.56 + ((i * 0.381966 + 0.37) % 1) * h * 0.36;
      return {
        s,
        x,
        y,
        k:
          (0.2 + 0.3 * Math.min(1, s.m / 45)) *
          (0.72 + (0.5 * (y - h * 0.5)) / (h * 0.5)) *
          (n < 5 ? 1.55 : n < 12 ? 1.3 : n < 30 ? 1.12 : 1)
      };
    }).sort((a, b) => a.y - b.y),
    no = new Date().getHours(),
    nc = no >= 21 || no < 7;
  return `<svg class="bsq" viewBox="0 0 360 ${h}" role="img" aria-label="${n} ${n == 1 ? 'árbol' : 'árboles'}"><rect width="360" height="${h}" fill="${nc ? '#22365C' : '#BFE6F7'}"/>${nc ? '<circle cx="306" cy="34" r="15" fill="#FFF3C4"/><circle cx="313" cy="29" r="13" fill="#22365C"/><g fill="#fff"><circle cx="60" cy="28" r="1.5"/><circle cx="130" cy="18" r="1.5"/><circle cx="210" cy="40" r="1.5"/><circle cx="250" cy="16" r="1.5"/></g>' : '<circle cx="306" cy="34" r="17" fill="#FFD75E"/><g fill="#fff"><ellipse cx="80" cy="34" rx="26" ry="8"/><ellipse cx="98" cy="28" rx="17" ry="9"/></g>'}<path d="M0 ${h * 0.52}Q90 ${h * 0.36} 190 ${h * 0.5}T360 ${h * 0.46}V${h}H0z" fill="${nc ? '#2F5C46' : '#9AD48B'}"/><path d="M0 ${h * 0.6}Q120 ${h * 0.5} 240 ${h * 0.58}T360 ${h * 0.56}V${h}H0z" fill="${nc ? '#274E3B' : '#7CC46E'}"/>${P.map(p => `<g transform="translate(${(p.x - 50 * p.k).toFixed(1)} ${(p.y - 122 * p.k).toFixed(1)}) scale(${p.k.toFixed(3)})"><ellipse cx="50" cy="123" rx="28" ry="5" fill="#000" opacity=".14"/>${planta(p.s.e, p.s.m < 5 ? 0.2 : 1)}</g>`).join('')}</svg>`;
};
// ---- registro ----
const claF = s => s.d + s.h + s.m + s.q,
  olvida = s => {
    const b = St.S.fb || (St.S.fb = []);
    b.push(claF(s));
    if (b.length > 80) b.shift();
  };
const hm = m => (m < 60 ? `${Math.round(m)} min` : `${Math.floor(m / 60)} h${Math.round(m % 60) ? ' ' + Math.round(m % 60) : ''}`);
const fo = () => St.S.fo || (St.S.fo = []),
  sumaF = f =>
    fo()
      .filter(f)
      .reduce((a, s) => a + s.m, 0),
  lunes = () => St.plus(St.iso(), -((new Date().getDay() + 6) % 7));
const nomQ = q => {
  if (!q) return 'Estudio libre';
  if (q.startsWith('tec')) return 'Técnica: ' + (VIA[q.split(':')[1]]?.t || '');
  return St.ob[q]?.t || 'Obra';
};
function apunta(m, q, e, d = St.iso(), ya) {
  if (m < 1) return;
  const S = St.S,
    t = new Date();
  fo().push({
    d,
    h: `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`,
    m: Math.round(m),
    e: e || 'abeto',
    q: q || '',
    t: nomQ(q)
  });
  const D = S.days[d] || (S.days[d] = { x: 0, m: 0, c: 0 });
  D.m = +((D.m || 0) + m).toFixed(1);
  const p = q && St.ob[q];
  if (p) {
    p.min = (p.min || 0) + Math.round(m);
    p.ult = d;
    St.saveOb(p);
  }
  const tope = Math.max(0, 40 - (D.f || 0)),
    co = Math.min(tope, Math.min(20, Math.floor(m / 3)));
  D.f = (D.f || 0) + co;
  if (d == St.iso()) {
    xp(Math.min(60, Math.round(m)));
    if (co) gana(co, ya);
  } else D.x = Math.max(D.x || 0, 1);
  St.save();
  return co;
}
// ---- cronómetro global: sigue aunque cambies de pantalla ----
const VIS = 'diapason.vis',
  foVivo = () => !!(St.S.fs && !St.S.fs.pau && ['foco', 'hoja', 'pasaje', 'via', 'obra'].includes(cur().v));
const Fo = {
  t: null,
  vivo: 0,
  get s() {
    return St.S.fs;
  },
  ms() {
    const s = Fo.s;
    return s ? s.ac + (s.pau ? 0 : Date.now() - s.t0) : 0;
  },
  pc() {
    const s = Fo.s;
    return Math.min(1, Fo.ms() / ((s.dur || 45) * 6e4));
  },
  empieza(q, dur, e) {
    St.S.fs = { q, dur, e, t0: Date.now(), ac: 0, pau: 0, f: 0, oc: 0, hs: 0 };
    St.S.fq = { q, dur, e };
    St.save();
    Fo.anda();
    awake(true);
  },
  anda() {
    clearInterval(Fo.t);
    Fo.vivo = 1;
    Fo.pinta();
    Fo.t = setInterval(() => {
      const s = Fo.s;
      if (!s) {
        Fo.vivo = 0;
        Fo.pinta();
        clearInterval(Fo.t);
        if (cur().v == 'foco') go('estudio');
        return;
      }
      if (document.hidden) return;
      try {
        localStorage.setItem(VIS, Date.now());
      } catch (x) {}
      Fo.pinta();
      Fo.cumple();
    }, 1000);
  },
  cumple() {
    const s = Fo.s;
    if (!s || s.pau || !s.dur || s.f || Fo.ms() < s.dur * 6e4) return;
    s.f = 1;
    St.save();
    Au.fx.premio();
    toast('Tiempo cumplido. Ya puedes plantar.', 3200);
    if (cur().v == 'foco') render();
  },
  // el tiempo corre en la pestaña Estudio; en la partitura, junto al título
  pinta() {
    const b = $('.tabs [data-go=estudio]'),
      s = Fo.s;
    if (!b) return;
    if (!s) {
      if (b.classList.contains('vv2')) {
        b.className = b.className.replace(/ ?(vv2|ya2)/g, '');
        b.innerHTML = ico.estudio + 'Estudio';
      }
      return;
    }
    const ms = Fo.ms(),
      r = s.dur ? Math.max(0, s.dur * 6e4 - ms) : ms,
      tx = `${Math.floor(r / 6e4)}:${String(Math.floor(r / 1000) % 60).padStart(2, '0')}`;
    b.classList.add('vv2');
    b.classList.toggle('ya2', !!s.f);
    b.innerHTML = `${arbol(s.e, 24, Math.max(0.32, Fo.pc()))}<span>${s.f ? 'Plantar' : s.pau ? 'Pausa' : tx}</span>`;
    const z = $('#tmz');
    if (z) z.textContent = ' · ' + tx;
    const v = $('#foz');
    if (v) Fo.escena(v, tx);
  },
  escena(v, tx) {
    const s = Fo.s,
      g = Fo.pc();
    $('#fot', v).textContent = tx;
    $('.aro', v)?.style.setProperty('--p', (g * 100).toFixed(1));
    const k = g < 0.1 ? 0 : g < 0.3 ? 1 : Math.floor(g * 14);
    if (v.dataset.k != k) {
      v.dataset.k = k;
      $('#foa', v).innerHTML = arbol(s.e, 150, g);
    }
  },
  pausa() {
    const s = Fo.s;
    if (s.pau) {
      s.t0 = Date.now();
      s.pau = 0;
      awake(true);
    } else {
      s.ac = Fo.ms();
      s.pau = 1;
    }
    St.save();
    Fo.pinta();
  },
  // pantalla apagada o app en segundo plano: se suma aparte
  oculta() {
    const s = Fo.s;
    if (!s || s.pau) return;
    if (document.hidden) {
      s.hs = Date.now();
      St.save();
    } else if (s.hs) {
      s.oc = (s.oc || 0) + Math.max(0, Date.now() - s.hs);
      s.hs = 0;
      St.save();
      Fo.pinta();
      Fo.cumple();
    }
  },
  carga() {
    const s = Fo.s;
    if (!s) return;
    let v = 0;
    try {
      v = +localStorage.getItem(VIS) || 0;
    } catch (x) {}
    if (!s.pau) {
      const f = s.hs || v;
      if (f && Date.now() - f > 6e4) s.oc = (s.oc || 0) + Date.now() - f;
      s.hs = 0;
    }
    Fo.anda();
    Fo.cumple();
  },
  fin() {
    const s = Fo.s,
      oc = s.oc || 0;
    if (oc < 3e5) return Fo.planta(0);
    modal(
      'Antes de plantar',
      `<p class="mid">La pantalla ha estado apagada <b>${hm(oc / 6e4)}</b>. ¿Estabas tocando?</p><div class="btns"><button class="btn" id="no">No, quítalos</button><button class="btn pri" id="si">Sí, cuentan</button></div>`,
      x => {
        $('#no', x).onclick = () => {
          closeM();
          Fo.planta(oc);
        };
        $('#si', x).onclick = () => {
          closeM();
          Fo.planta(0);
        };
      }
    );
  },
  planta(menos) {
    const s = Fo.s,
      m = Math.min(Math.max(0, Fo.ms() - menos) / 6e4, s.dur ? s.dur + 30 : 240);
    St.S.fs = null;
    clearInterval(Fo.t);
    Fo.vivo = 0;
    Fo.pinta();
    awake(false);
    if (m < 1) {
      St.save();
      toast('Menos de un minuto: no se apunta');
      return go('estudio');
    }
    const co = apunta(m, s.q, s.e, St.iso(), 1),
      p = s.q && St.ob[s.q];
    go('estudio');
    premio({
      k: 'estudio',
      pre: m >= 10 ? '¡Árbol plantado!' : 'Un brote más',
      t: hm(m),
      d: `${ESP[s.e][0]} · ${esc(p ? p.t : nomQ(s.q))}.${m >= 25 ? ' Descansa cinco minutos.' : ''}`,
      co,
      fig: arbol(s.e, 170, m < 5 ? 0.2 : Math.min(1, 0.5 + m / 60)),
      gr: m >= 10
    });
    rachaHoy();
    mira();
  }
};
document.addEventListener('visibilitychange', () => Fo.oculta());
// hoja rápida: qué y cuánto
function eligeF(q0) {
  const S = St.S,
    u = S.fq || {},
    obs = piezas().slice(0, 8);
  let q = q0 ?? (u.q && (u.q.startsWith('tec') || St.ob[u.q]) ? u.q : obs[0]?.id || ''),
    dur = u.dur ?? 25,
    e = u.e && (ESP[u.e][2] == 0 || S.tie.own['esp:' + u.e]) ? u.e : 'abeto';
  const w = viaHoy();
  modal(
    'Estudiar',
    `<h3 class="gh">¿Qué?</h3><div class="tg" id="fq">${obs.map(p => `<button class="chip ${p.id == q ? 'on' : ''}" data-q="${p.id}">${esc(p.t)}</button>`).join('')}<button class="chip ${q.startsWith('tec') ? 'on' : ''}" data-q="tec:${w}">Técnica</button><button class="chip ${q ? '' : 'on'}" data-q="">Libre</button></div><h3 class="gh">¿Cuánto?</h3>${seg(
      'fd',
      [
        [10, '10'],
        [15, '15'],
        [25, '25'],
        [45, '45'],
        [60, '60'],
        [0, 'Sin fin']
      ],
      dur
    )}<h3 class="gh">Planta</h3><div class="esps">${Object.keys(ESP)
      .map(k => {
        const t = !ESP[k][2] || S.tie.own['esp:' + k];
        return `<button data-e="${k}" class="${k == e ? 'on' : ''} ${t ? '' : 'no'}" aria-label="${ESP[k][0]}">${arbol(k, 50)}<b>${ESP[k][0]}</b>${t ? '' : corch(ESP[k][2])}</button>`;
      })
      .join('')}</div><p class="cap" id="fx">${ESP[e][1]}.</p><button class="btn pri xl" id="fgo">Plantar y empezar</button>`,
    x => {
      $$('#fq button', x).forEach(
        b =>
          (b.onclick = () => {
            q = b.dataset.q;
            $$('#fq button', x).forEach(c => c.classList.toggle('on', c == b));
          })
      );
      bindSeg(x, 'fd', v => (dur = +v));
      $$('[data-e]', x).forEach(
        b =>
          (b.onclick = () => {
            const k = b.dataset.e;
            $('#fx', x).textContent = ESP[k][1] + '.';
            if (!(!ESP[k][2] || S.tie.own['esp:' + k])) {
              if (S.co < ESP[k][2]) return ($('#fx', x).textContent = `${ESP[k][0]}: te faltan ${ESP[k][2] - S.co} corcheas.`);
              return ask(
                ESP[k][0],
                `¿Cambiar ${ESP[k][2]} corcheas por esta especie?`,
                () => {
                  S.co -= ESP[k][2];
                  S.tie.own['esp:' + k] = 1;
                  S.fq = { q, dur, e: k };
                  St.save();
                  Au.fx.premio();
                  eligeF(q);
                  setTimeout(mira, 900);
                },
                'Cambiar'
              );
            }
            e = k;
            $$('[data-e]', x).forEach(c => c.classList.toggle('on', c == b));
          })
      );
      $('#fgo', x).onclick = () => {
        closeM();
        Fo.empieza(q, dur, e);
        go('foco');
      };
    }
  );
}
V.foco = {
  n: 'Estudiar',
  full: 1,
  sec: 'estudio',
  f() {
    const s = Fo.s;
    if (!s)
      return {
        t: 'Estudiar',
        h: '<div class="pad mid"><p>No hay ninguna sesión en marcha.</p><button class="btn pri" id="nv">Empezar una</button></div>',
        on(e) {
          $('#nv', e).onclick = () => eligeF();
        }
      };
    const p = s.q && St.ob[s.q],
      pa = p?.pas?.slice().sort((a, b) => (a.due || 0) - (b.due || 0)) || [],
      hecho = s.dur && Fo.ms() >= s.dur * 6e4;
    return {
      t: esc(nomQ(s.q)),
      r: ' ',
      h: `<div class="foz" id="foz" data-k="-"><div class="aro"><div id="foa"></div></div><b id="fot">0:00</b><p>${hecho ? 'Tiempo cumplido. Planta el árbol o sigue un poco.' : s.pau ? 'En pausa.' : s.dur ? `Crece un ${ESP[s.e][0].toLowerCase()}.` : 'Sin límite. Para cuando quieras.'}</p>${
        pa.length
          ? `<div class="grp lft">${pa
              .slice(0, 3)
              .map(q =>
                row(esc(q.t), `${q.bpm ? q.bpm + ' de ' + q.meta + ' ♩' : 'Sin tempo'}`, `data-go="pasaje" data-arg="${p.id}@${q.id}"`, {
                  i: `<i class="punt d${q.d}"></i>`
                })
              )
              .join('')}</div>`
          : ''
      }<div class="btns">${p?.pgs?.length ? `<button class="btn" data-go="hoja" data-arg="${p.id}@0">Partitura</button>` : ''}${String(s.q || '').startsWith('tec') ? `<button class="btn" data-go="via" data-arg="${s.q.split(':')[1]}">Ejercicio</button>` : ''}<button class="btn" id="fme">Metrónomo</button></div><div class="fob">${hecho ? '<button class="btn" id="mas5">5 min más</button>' : `<button class="btn" id="fpa">${s.pau ? 'Seguir' : 'Pausa'}</button>`}<button class="btn pri" id="ffi">${hecho ? 'Plantar' : 'Terminar'}</button></div></div>`,
      on(e) {
        if (!s.pau) awake(true);
        Fo.pinta();
        $('#ffi', e).onclick = () =>
          hecho || Fo.ms() > 3e5
            ? Fo.fin()
            : ask(
                'Terminar',
                Fo.ms() < 6e4 ? 'Llevas menos de un minuto. No se apuntará.' : 'Llevas menos de cinco minutos. Quedará un brote.',
                () => Fo.fin(),
                'Terminar'
              );
        const a = $('#fpa', e),
          b = $('#mas5', e);
        if (a)
          a.onclick = () => {
            Fo.pausa();
            render();
          };
        if (b)
          b.onclick = () => {
            s.dur += 5;
            s.f = 0;
            St.save();
            render();
          };
        $('#fme', e).onclick = () => metro();
      }
    };
  }
};
// metrónomo suelto
let mBpm = 72;
function metro() {
  modal('Metrónomo', '<div id="mt"></div><div class="tg" id="mc"></div>', x => {
    App.cierra = () => Au.stop();
    let n = St.S.mtn || 4;
    const d = () => {
      const tb = tbar($('#mt', x), {
        bpm: mBpm,
        change: b => (mBpm = b),
        play: (b, h) =>
          Au.play({
            nom: 'Metrónomo',
            gen: () => ({ len: n, ev: [] }),
            bpm: b,
            beats: n,
            click: 0.9,
            loops: 0,
            ...h,
            onBeat: q => tb.beat(q, n)
          })
      });
      return tb;
    };
    let tb = d();
    $('#mc', x).innerHTML = [2, 3, 4, 6]
      .map(k => `<button class="chip ${k == n ? 'on' : ''}" data-n="${k}">${k} tiempos</button>`)
      .join('');
    $$('[data-n]', x).forEach(
      b =>
        (b.onclick = () => {
          const w = tb.on;
          tb.stop();
          n = St.S.mtn = +b.dataset.n;
          $$('[data-n]', x).forEach(c => c.classList.toggle('on', c == b));
          tb = d();
          if (w) tb.start();
        })
    );
  });
}
// ---- pantalla del registro ----
const rachaMax = () => {
  let m = 0,
    c = 0,
    p = '';
  Object.keys(St.S.days)
    .filter(d => St.active(d))
    .sort()
    .forEach(d => {
      const t = St.S.days[d].x > 0 ? 1 : 0;
      c = p && St.plus(p, 1) == d ? c + t : t;
      p = d;
      m = Math.max(m, c);
    });
  return Math.max(m, St.streak());
};
let regM = 0;
V.registro = {
  n: 'Registro',
  sec: 'estudio',
  f() {
    const L = fo(),
      hoy = new Date(),
      M = new Date(hoy.getFullYear(), hoy.getMonth() + regM, 1, 12),
      pre = St.iso(M).slice(0, 7),
      mes1 = L.filter(s => s.d.startsWith(pre)),
      tot = mes1.reduce((a, s) => a + s.m, 0),
      sem = sumaF(s => s.d >= lunes()),
      all = sumaF(() => 1) + (St.S.fv?.m || 0),
      sk = St.streak(),
      rm = rachaMax();
    const dias = {};
    L.forEach(s => (dias[s.d] = (dias[s.d] || 0) + s.m));
    const ini = St.plus(lunes(), -77),
      por = {};
    mes1.forEach(s => (por[s.t] = (por[s.t] || 0) + s.m));
    const top = Object.entries(por)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6),
      mx = top[0]?.[1] || 1;
    const gd = {};
    mes1.forEach(s => (gd[s.d] = gd[s.d] || []).push(s));
    return {
      t: 'Registro',
      r: '<button class="nb" id="add">Añadir</button>',
      h: `<div class="mesn"><button data-m="-1" aria-label="Mes anterior">${ico.atras}</button><b>${M.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</b><button data-m="1" aria-label="Mes siguiente" ${regM >= 0 ? 'disabled' : ''}>${ico.mas}</button></div><div class="grp">${bosque(mes1.slice(-70), 190)}</div><div class="datos">${dato('oro', 'Esta semana', hm(sem))}${dato('ok', 'Este mes', hm(tot))}${dato('azul', 'En total', hm(all))}</div><button class="grp row rch2" data-go="logros"><span class="rt">${ico.llama}<span><b>${sk ? `Racha de ${sk} ${sk == 1 ? 'día' : 'días'}` : 'Sin racha todavía'}</b><small>${rm > sk ? `La mejor, ${rm}` : sk ? 'Es tu mejor marca' : 'Empieza con cualquier sesión'}</small></span></span><i class="cv"></i></button>
 <h3 class="gh">Doce semanas</h3><div class="cal" role="img" aria-label="Minutos por día">${[...Array(84)]
   .map((_, i) => {
     const d = St.plus(ini, i),
       m = dias[d] || 0;
     return `<i class="${d > St.iso() ? 'fu' : m ? 'n' + (m < 15 ? 1 : m < 30 ? 2 : m < 60 ? 3 : 4) : ''}" title="${d}: ${Math.round(m)} min"></i>`;
   })
   .join('')}</div>
 ${top.length ? grp('En qué se ha ido el tiempo', `<div class="pad barr">${top.map(([t, m]) => `<div><span>${esc(t)}</span><em>${hm(m)}</em><div class="pb"><i style="width:${Math.round((m / mx) * 100)}%"></i></div></div>`).join('')}</div>`) : ''}
 ${
   Object.keys(gd)
     .sort()
     .reverse()
     .slice(0, 31)
     .map(d =>
       grp(
         new Date(d + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' }),
         gd[d].map(s => row(esc(s.t), s.h, `data-s="${L.indexOf(s)}"`, { i: arbol(s.e, 30, s.m < 5 ? 0.2 : 1), v: s.m + ' min' }))
       )
     )
     .join('') || '<p class="mid dim">Aquí aparecerán tus sesiones.</p>'
 }`,
      on(e) {
        $$('[data-m]', e).forEach(
          b =>
            (b.onclick = () => {
              regM = Math.min(0, regM + +b.dataset.m);
              render(1);
            })
        );
        $('#add').onclick = () => aMano();
        $$('[data-s]', e).forEach(
          b =>
            (b.onclick = () => {
              const s = L[b.dataset.s];
              modal(
                esc(s.t),
                `<label class="fl">Minutos<input id="mi" type="number" inputmode="numeric" min="1" max="300" value="${s.m}"></label><div class="btns"><button class="btn" id="de">Borrar</button><button class="btn pri" id="ok">Guardar</button></div>`,
                x => {
                  $('#ok', x).onclick = () => {
                    const n = Math.max(1, Math.min(300, +$('#mi', x).value || s.m)),
                      D = St.S.days[s.d];
                    if (D) D.m = Math.max(0, (D.m || 0) + n - s.m);
                    olvida(s);
                    s.m = n;
                    St.save();
                    closeM();
                    render();
                  };
                  $('#de', x).onclick = () => {
                    const D = St.S.days[s.d];
                    if (D) D.m = Math.max(0, (D.m || 0) - s.m);
                    olvida(s);
                    L.splice(L.indexOf(s), 1);
                    St.save();
                    closeM();
                    render();
                  };
                }
              );
            })
        );
      }
    };
  }
};
function aMano() {
  const ob = piezas();
  modal(
    'Apuntar a mano',
    `<div class="opts">${sel('aq', [['', 'Estudio libre'], ...ob.map(p => [p.id, p.t]), ['tec:esc', 'Técnica']], '', 'Qué')}${sel(
      'ad',
      [
        [0, 'Hoy'],
        [-1, 'Ayer'],
        [-2, 'Anteayer'],
        [-3, 'Hace 3 días']
      ],
      0,
      'Cuándo'
    )}</div><label class="fl">Minutos<input id="mi" type="number" inputmode="numeric" min="1" max="300" value="30"></label><button class="btn pri" id="ok">Apuntar</button>`,
    x =>
      ($('#ok', x).onclick = () => {
        const m = Math.max(1, Math.min(300, +$('#mi', x).value || 0));
        apunta(m, $('#aq', x).value, (St.S.fq || {}).e || 'abeto', St.plus(St.iso(), +$('#ad', x).value));
        closeM();
        render();
        rachaHoy();
        mira();
      })
  );
}
// ---- clase ----
const cl = () => St.S.cl || (St.S.cl = { dw: null, t: [], h: [] }),
  DSE = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const faltan = () => {
  const c = cl();
  if (c.dw == null) return null;
  return (c.dw - new Date().getDay() + 7) % 7;
};
const txF = () => {
  const f = faltan();
  return f == null ? 'Pon el día de clase' : f == 0 ? 'Clase: hoy' : f == 1 ? 'Clase: mañana' : `Clase: ${DSE[cl().dw]}, en ${f} días`;
};
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function claseUI() {
  const c = cl(),
    n = c.t.filter(t => !t.ok).length;
  return `<div class="gh2"><h3 class="gh">Para clase</h3><button class="chip" id="dia">${txF()}</button></div><div class="grp tar">${c.t.map(t => `<div class="row"><button class="ckb ${t.ok ? 'on' : ''}" data-ok="${t.id}" aria-label="${t.ok ? 'Hecho' : 'Pendiente'}">${t.ok ? ico.ok : ''}</button><span class="rt ${t.ok ? 'fin' : ''}">${esc(t.x)}</span>${t.p && St.ob[t.p] ? `<button class="lin" data-go="obra" data-arg="${t.p}">${ico.mas}</button>` : `<button class="lin" data-qu="${t.id}" aria-label="Quitar">${ico.borra}</button>`}</div>`).join('')}<form class="row nue" id="nt"><input maxlength="90" placeholder="${c.t.length ? 'Otra tarea' : 'Escala de Sol, estudio 22, c. 1–16…'}" aria-label="Nueva tarea" enterkeyhint="done"><button class="lin" aria-label="Añadir">${ico.mete}</button></form></div>${c.t.length || c.h.length ? `<div class="btns">${c.t.length ? '<button class="btn" id="hec">He tenido clase</button>' : ''}${c.h.length ? '<button class="btn" data-go="clases">Diario de clase</button>' : ''}</div>` : ''}`;
}
function claseOn(e) {
  const c = cl();
  $('#dia', e).onclick = () =>
    modal(
      'Día de clase',
      `<div class="tg">${[1, 2, 3, 4, 5, 6].map(d => `<button class="chip ${c.dw === d ? 'on' : ''}" data-d="${d}">${DSE[d][0].toUpperCase() + DSE[d].slice(1)}</button>`).join('')}</div>`,
      x =>
        $$('[data-d]', x).forEach(
          b =>
            (b.onclick = () => {
              c.dw = +b.dataset.d;
              St.save();
              closeM();
              render();
            })
        )
    );
  $('#nt', e).onsubmit = x => {
    x.preventDefault();
    const i = $('#nt input', e),
      v = i.value.trim();
    if (!v) return;
    cl().t.push({ id: nid(), x: v.slice(0, 90), ok: 0 });
    St.save();
    render();
    $('#nt input')?.focus();
  };
  $$('[data-ok]', e).forEach(
    b =>
      (b.onclick = () => {
        const t = cl().t.find(t => t.id == b.dataset.ok);
        t.ok ^= 1;
        if (t.ok && !t.pg) {
          t.pg = 1;
          gana(3);
        }
        St.save();
        render();
      })
  );
  $$('[data-qu]', e).forEach(
    b =>
      (b.onclick = () => {
        cl().t = cl().t.filter(t => t.id != b.dataset.qu);
        St.save();
        render();
      })
  );
  const h = $('#hec', e);
  if (h) h.onclick = () => trasClase();
}
function trasClase() {
  const c = cl(),
    r = {};
  modal(
    '¿Qué tal la clase?',
    `<div class="grp">${c.t
      .map(
        t =>
          `<div class="pad"><b>${esc(t.x)}</b>${seg(
            'r' + t.id,
            [
              ['ok', 'Pasada'],
              ['re', 'Repetir'],
              ['no', 'No la vimos']
            ],
            ''
          )}</div>`
      )
      .join(
        ''
      )}</div><label class="fl">Lo que te ha dicho<textarea id="nn" rows="3" placeholder="Más apoyado el tema. Cuidado con el c. 14."></textarea></label><label class="fl">Para la próxima (una por línea)<textarea id="np" rows="3"></textarea></label><button class="btn pri" id="ok">Guardar</button>`,
    x => {
      c.t.forEach(t => bindSeg(x, 'r' + t.id, v => (r[t.id] = v)));
      $('#ok', x).onclick = () => {
        const C = cl();
        C.h.unshift({ d: St.iso(), n: $('#nn', x).value.trim().slice(0, 600), it: C.t.map(t => [t.x, r[t.id] || 'no']) });
        C.h = C.h.slice(0, 60);
        C.t = C.t.filter(t => (r[t.id] || 'no') != 'ok').map(t => ({ ...t, ok: 0 }));
        $('#np', x)
          .value.split('\n')
          .map(s => s.trim())
          .filter(Boolean)
          .slice(0, 12)
          .forEach(s => C.t.push({ id: nid(), x: s.slice(0, 90), ok: 0 }));
        St.save();
        closeM();
        render();
        gana(10);
        toast('Clase apuntada');
      };
    }
  );
}
V.clases = {
  n: 'Clases',
  sec: 'estudio',
  f() {
    const c = cl(),
      E = { ok: 'Pasada', re: 'Repetir', no: 'No vista' };
    return {
      t: 'Diario de clase',
      h:
        c.h
          .map(
            (h, i) =>
              `<h3 class="gh">${new Date(h.d + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</h3><div class="grp">${h.it.map(([x, r]) => `<div class="row"><span class="rt">${esc(x)}</span><em class="${r}">${E[r]}</em></div>`).join('')}${h.n ? `<div class="pad"><p>${esc(h.n).replace(/\n/g, '<br>')}</p></div>` : ''}</div><button class="btn sm" data-x="${i}">Borrar esta clase</button>`
          )
          .join('') || '<p class="mid dim">Aún no hay clases apuntadas.</p>',
      on(e) {
        $$('[data-x]', e).forEach(
          b =>
            (b.onclick = () =>
              ask(
                'Borrar',
                '¿Borrar esta clase del diario?',
                () => {
                  c.h.splice(+b.dataset.x, 1);
                  St.save();
                  render();
                },
                'Borrar'
              ))
        );
      }
    };
  }
};
// ---- obras ----
const piezas = () =>
  Object.values(St.ob)
    .filter(p => p.ty == 'pieza')
    .sort((a, b) => (b.ult || '').localeCompare(a.ult || '') || (b.up || 0) - (a.up || 0));
const urlPg = p => Fotos.U[p.as] || '';
V.estudio = {
  tab: 1,
  n: 'Estudio',
  f() {
    const L = fo(),
      hoy = sumaF(s => s.d == St.iso()),
      sem = sumaF(s => s.d >= lunes()),
      W = L.filter(s => s.d >= lunes()).slice(-24),
      ob = piezas();
    return {
      t: 'Estudio',
      r: '<button class="nb" data-go="registro">Registro</button>',
      h: `<button class="grp bq" data-go="registro" aria-label="Registro">${bosque(W, 128)}<span><b>Hoy ${hm(hoy)}</b><b>Semana ${hm(sem)}</b></span></button><div class="big"><button class="btn pri xl" id="es">${Fo.s ? 'Volver a la sesión' : 'Estudiar ahora'}</button></div>${claseUI()}<h3 class="gh">Mis obras</h3><div class="obs">${ob
        .map(p => {
          const h = (p.pas || []).filter(q => (q.due || 0) <= Date.now()).length;
          return `<button class="obr" data-go="obra" data-arg="${p.id}"><span class="mni">${p.pgs?.length ? `<img src="${urlPg(p.pgs[0])}" alt="" loading="lazy">` : ico.tema}</span><b>${esc(p.t)}</b><small>${p.min ? hm(p.min) : 'Sin empezar'}${h ? ` · <i>${h} ${h == 1 ? 'pasaje' : 'pasajes'}</i>` : ''}</small></button>`;
        })
        .join(
          ''
        )}<button class="obr nva" id="no"><span class="mni">${ico.mete}</span><b>Añadir obra</b><small>Con foto o sin ella</small></button></div><h3 class="gh">Técnica</h3>${viasUI()}`,
      on(e) {
        $('#es', e).onclick = () => (Fo.s ? go('foco') : eligeF());
        $('#no', e).onclick = nuevaObra;
        claseOn(e);
      }
    };
  }
};
function nuevaObra() {
  modal(
    'Nueva obra',
    `<label class="fl">Título<input id="ot" maxlength="60" placeholder="Estudio op. 35 nº 22"></label><label class="fl">Autor<input id="oa" maxlength="40" placeholder="Fernando Sor"></label><div class="btns"><label class="btn pri lab">Con foto<input type="file" accept="image/*" multiple id="of" hidden></label><button class="btn" id="ok">Sin foto</button></div>`,
    x => {
      const crea = () => {
        const p = {
          id: Cp.piece({ v: [] }).id,
          v: [],
          ty: 'pieza',
          k: 'C',
          m: 'ionian',
          t: $('#ot', x).value.trim() || 'Obra sin título',
          au: $('#oa', x).value.trim(),
          pgs: [],
          pas: [],
          nt: '',
          min: 0
        };
        St.saveOb(p);
        return p;
      };
      $('#ok', x).onclick = () => {
        const p = crea();
        closeM();
        go('obra', p.id);
      };
      $('#of', x).onchange = f => {
        const F = [...f.target.files];
        if (!F.length) return;
        const p = crea();
        closeM();
        go('obra', p.id);
        sube(p.id, F);
      };
    }
  );
}
V.obra = {
  n: 'Obra',
  sec: 'estudio',
  f(id) {
    const p = St.ob[id];
    if (!p) return { t: 'Obra', h: '<p class="pad">Esta obra ya no existe.</p>' };
    p.pgs = p.pgs || [];
    p.pas = p.pas || [];
    const P = p.pas.slice().sort((a, b) => (a.due || 0) - (b.due || 0)),
      vio = p.vio;
    return {
      t: esc(p.t),
      r: '<button class="nb" id="mr">Más</button>',
      h: `${p.au ? `<p class="cap">${esc(p.au)}${p.min ? ' · ' + hm(p.min) + ' de estudio' : ''}</p>` : ''}<div class="pgs">${p.pgs.map((g, i) => `<button data-go="hoja" data-arg="${id}@${i}"><img src="${urlPg(g)}" alt="Página ${i + 1}" loading="lazy"><b>${i + 1}</b></button>`).join('')}<label class="add">${ico.mete}<b>${p.pgs.length ? 'Otra página' : 'Foto de la partitura'}</b><input type="file" accept="image/*" multiple id="of" hidden></label></div><div class="btns"><button class="btn pri" id="es">Estudiar</button>${p.pgs.length ? `<button class="btn" id="an" ${Vista[id]?.on ? 'disabled' : ''}>${vio ? 'Mirarla otra vez' : 'Que Púa la mire'}</button>` : ''}</div><div id="ro">${vistaEst(id)}</div>
 ${P.length || p.pgs.length ? grp('Pasajes que cuestan', [...P.map(q => row(esc(q.t), `${(q.due || 0) <= Date.now() ? 'Toca hoy' : 'Vuelve ' + cuando(q.due)}${q.bpm ? ` · ${q.bpm} de ${q.meta} ♩` : ''}`, `data-go="pasaje" data-arg="${id}@${q.id}"`, { i: `<i class="punt d${q.d}"></i>` })), p.pgs.length ? row('Señalar un pasaje', 'Arrastra el dedo sobre la partitura', 'data-go="hoja" data-arg="' + id + '@0@pas"', { i: `<i class="bul">${ico.mete}</i>` }) : '']) : ''}
 ${vio ? grp('Lo que ve Púa', `<div class="pad">${vistaHtml(vio)}</div>`) : ''}
 <div class="gh2"><h3 class="gh">Notas</h3></div><textarea class="ta" id="nt2" rows="3" placeholder="Carácter, digitaciones, lo que diga tu profe">${esc(p.nt || '')}</textarea><form class="nuevt" id="tc"><input class="ta" maxlength="70" placeholder="Para clase: c. 1–16 a tempo" aria-label="Tarea para clase"><button class="btn">Añadir a clase</button></form>`,
      on(e) {
        $('#es', e).onclick = () => (Fo.s ? go('foco') : eligeF(id));
        $('#of', e).onchange = f => sube(id, [...f.target.files]);
        const a = $('#an', e);
        if (a) a.onclick = () => analiza(id);
        $('#nt2', e).onchange = x => {
          p.nt = x.target.value.slice(0, 3000);
          St.saveOb(p);
        };
        $('#tc', e).onsubmit = x => {
          x.preventDefault();
          const i = $('#tc input', e),
            v = i.value.trim();
          cl().t.push({ id: nid(), x: (p.t + (v ? ': ' + v : '')).slice(0, 90), p: id, ok: 0 });
          St.save();
          i.value = '';
          toast('Apuntado para clase');
        };
        $('#mr').onclick = () =>
          modal(
            'Obra',
            `<label class="fl">Título<input id="ot" maxlength="60" value="${esc(p.t)}"></label><label class="fl">Autor<input id="oa" maxlength="40" value="${esc(p.au || '')}"></label><button class="btn pri" id="ok">Guardar</button><div class="btns"><button class="btn" id="de">Borrar obra y fotos</button></div>`,
            x => {
              $('#ok', x).onclick = () => {
                p.t = $('#ot', x).value.trim() || p.t;
                p.au = $('#oa', x).value.trim();
                St.saveOb(p);
                closeM();
                render();
              };
              $('#de', x).onclick = () =>
                ask(
                  'Borrar',
                  `¿Borrar «${esc(p.t)}», sus fotos y sus pasajes? No se puede deshacer.`,
                  () => {
                    St.delOb(id);
                    back();
                  },
                  'Borrar'
                );
            }
          );
      }
    };
  }
};
const cuando = t => {
  const d = Math.ceil((t - Date.now()) / 864e5);
  return d <= 1 ? 'mañana' : `en ${d} días`;
};

/* ===== TÉCNICA: seis vías de seis niveles, con partitura, guía sonora y estrellas por tempo ===== */
/* Notación de los ejercicios: cuerda.traste con marcas (! fuerte, _ suave, ^ apoyando), + apila, /duración, ~ ligado con la siguiente,
   =dedos izquierda, :dedos derecha, {..} notas pequeñas delante. Ej.: "5.0_+1.0!/8:pa {1.1}1.0/4" */
const VOLU = { '!': 0.98, '^': 0.88, _: 0.28, '': 0.6 };
function TK(s, { k = 'C', ts = [4, 4], rh = '', al = [], st = 0, ring = 0, rb = 0, vel, ch } = {}) {
  const ac = T.sigAcc(k),
    nm = {};
  for (let i = 0; i < 7; i++) {
    const n = { s: i, a: ac[i] };
    nm[T.pc(n)] = n;
  }
  al.forEach(a => {
    const n = T.note(a);
    nm[T.pc(n)] = n;
  });
  const esc1 = m => T.written({ n: nm[m % 12] || T.note(((T.FIF[k] || 0) < 0 ? T.FL : T.SHN)[m % 12]), m });
  const R = rh.split(' ').filter(Boolean);
  let d = 8,
    dt = 0,
    tup = 0,
    tn = 0,
    id = 0,
    ri = 0,
    lg = 0,
    t = 0;
  const ev = [];
  const bars = s.split('|').map(b => {
    const o = [];
    b.trim()
      .split(/\s+/)
      .forEach(q => {
        if (!q) return;
        if (q == '(3') {
          tup = ++tn;
          return;
        }
        if (q == ')') {
          tup = 0;
          return;
        }
        const r = /^(?:\{([\d.,]+)\})?(r|[\d.+!_^]+)(?:\/(\d+)(\.?))?(~)?(?:=([\d·]+))?(?::([pima]+))?$/.exec(q);
        if (!r) throw Error('TK: ' + q);
        if (r[3]) {
          d = +r[3];
          dt = r[4] ? 1 : 0;
        }
        const b1 = (4 / d) * (2 - 2 ** -dt) * (tup ? 2 / 3 : 1),
          n = { id: id++, d, dt, tup, b: b1, p: null };
        if (r[2] != 'r') {
          const P = r[2].split('+').map(x => {
            const z = /^(\d)\.(\d+)([!_^]?)$/.exec(x);
            return { s: +z[1], f: +z[2], m: T.fm(+z[1], +z[2]), g: z[3] };
          });
          n.p = P.map(x => esc1(x.m));
          n.tab = P.map(x => [x.s, x.f]);
          n.lh = r[6] || '';
          n.rh = lg ? '' : r[7] || (R.length ? R[ri++ % R.length] : '');
          if (r[7] && R.length && !lg) ri++;
          if (r[5]) n.lg = 1;
          if (st) n.st = 1;
          const pl = x => x.g || '';
          if (P.every(x => x.g == '!')) n.ac = 1;
          n.kc = P.map(x => (x.g == '!' || x.g == '^' ? '#D63F2E' : x.g == '_' ? '#7C8798' : null));
          let off = 0;
          if (r[1]) {
            n.gr = r[1].split(',').map(x => {
              const [a, c] = x.split('.').map(Number);
              return { p: esc1(T.fm(a, c)), tab: [a, c], m: T.fm(a, c) };
            });
            const u = Math.min(0.13, b1 / (n.gr.length + 2));
            n.gr.forEach((g, i) => {
              ev.push({ t: t + off, d: u, i: 'gtr', m: g.m, v: i ? 0.42 : 0.62, ix: [n.id] });
              off += u;
            });
          }
          P.forEach((x, i) => {
            let v = vel ? vel(n.id, i, P.length) : VOLU[pl(x)];
            if (lg || off) v *= 0.82;
            ev.push({
              t: t + off,
              d: (b1 - off) * (st ? 0.4 : 0.97),
              i: 'gtr',
              m: x.m,
              v,
              ix: [n.id],
              s: x.s,
              q: (n.rh || '')[P.length == n.rh.length ? i : 0] || ''
            });
          });
          lg = n.lg;
        } else lg = 0;
        o.push(n);
        t += b1;
      });
    t = Math.round(t * 1e4) / 1e4;
    return o;
  });
  if (ring || rb)
    ev.forEach(e => {
      if (!ring && e.s < 4) return;
      let fin = Math.min(t, e.t + (ring > 1 ? ring : rb || 4));
      for (let j = 0; j < ev.length; j++) if (ev[j].s == e.s && ev[j].t > e.t + 0.01 && ev[j].t < fin) fin = ev[j].t;
      e.d = Math.max(e.d, (fin - e.t) * 0.98);
    });
  return { bars, ev: ev.sort((a, b) => a.t - b.t), len: Math.round(t), key: k, ts, chords: ch ? Band.prog(ch, (ts[0] * 4) / ts[1]) : null };
}
// material común
const SOL2 = '6.3=2 6.5=4 5.2=1 5.3=2 5.5=4 4.2=1 4.4=3 4.5=4 3.2=1 3.4=3 3.5=4 2.3=2 2.5=4 1.2=1 1.3=2'.split(' '),
  IDA = L => [...L, ...L.slice(0, -1).reverse()],
  enB = (L, n) => {
    const o = [];
    for (let i = 0; i < L.length; i += n) o.push(L.slice(i, i + n).join(' '));
    return o.join(' | ');
  };
const MI3 =
  '6.0 6.2=1 6.4=3 5.0 5.2=1 5.4=3 4.1=1 4.2=2 4.4=4 3.1=1 3.2=2 3.4=4 2.2=1 2.4=3 2.5=4 1.2=1 1.4=3 1.5=1 1.7=3 1.9=1 1.11=3 1.12=4'.split(
    ' '
  );
const rit = (L, a, b) => L.map((x, i) => x.replace(/(?==|$)/, '/' + (i % 2 ? b : a)));
const VIA = {
  esc: {
    t: 'Escalas',
    s: 'Igualdad, cambios y velocidad',
    a: 'Carcassi, op. 60 nº 1',
    k: ['No repito dedo al cambiar de cuerda', 'Todas suenan igual de fuertes', 'Llego al final sin tensión'],
    n: [
      {
        t: 'i y m, gemelos',
        q: 'Alterna sin repetir, apoyando.',
        c: [
          'i y m se turnan siempre, también al cambiar de cuerda.',
          'Tras pulsar, el dedo descansa en la cuerda vecina.',
          'Escucha cuál de los dos suena más y bájalo.'
        ],
        b: [60, 80, 104],
        x: () =>
          TK(
            '5.3=3 4.0 4.2=2 4.3=3 3.0 3.2=2 2.0 2.1=1 | 2.3=3 1.0 1.1=1 1.3=3 1.1=1 1.0 2.3=3 2.1=1 | 2.0 3.2=2 3.0 4.3=3 4.2=2 4.0 5.3/4=3',
            { rh: 'i m' }
          )
      },
      {
        t: 'Sin cuerdas al aire',
        q: 'Sol mayor, dos octavas, 2ª posición.',
        c: ['Un dedo por traste. La mano no se mueve.', 'Dedos de punta, pegados al traste.', 'Levanta poco: un centímetro basta.'],
        b: [66, 88, 112],
        x: () => TK(enB(IDA(SOL2).slice(0, -1), 8) + ' 6.3/2=2', { k: 'G', rh: 'i m' })
      },
      {
        t: 'El acento viaja',
        q: 'Acento cada tres notas: una vez en i, otra en m.',
        c: ['El acento sale del dedo, no del brazo.', 'Las otras dos, a la mitad.', 'Si pierdes la cuenta, dilo en voz alta: UN-dos-tres.'],
        b: [58, 78, 100],
        x: () =>
          TK(
            enB(
              IDA(SOL2)
                .slice(0, -1)
                .map((x, i) => (i % 3 ? x.replace(/(?==)/, '_') : x.replace(/(?==)/, '!'))),
              8
            ) + ' 6.3_/2=2',
            { k: 'G', rh: 'i m' }
          )
      },
      {
        t: 'Con puntillo',
        q: 'El ritmo destapa los dedos lentos.',
        vs: ['Largo-corto', 'Corto-largo'],
        c: ['La corta va pegada a la siguiente.', 'Prepara el dedo durante la larga.', 'Haz los dos ritmos el mismo día.'],
        b: [54, 70, 88],
        x: v => TK(enB(rit(IDA(SOL2).slice(0, -1), v ? '16' : '8.', v ? '8.' : '16'), 8) + ' 6.3/2=2', { k: 'G', rh: 'i m' })
      },
      {
        t: 'Tres octavas',
        q: 'Mi mayor, del Mi grave al traste 12.',
        c: [
          'El cambio lo hace el brazo. El 1 llega ya colocado.',
          'Afloja la presión durante el viaje.',
          'No recortes la nota anterior al cambio.'
        ],
        b: [58, 80, 104],
        x: () => TK(enB(IDA(MI3).slice(0, -1), 8) + ' 6.0/2.', { k: 'E', rh: 'i m' })
      },
      {
        t: 'Ráfagas',
        q: 'Cuatro notas de golpe y descanso.',
        c: ['Piensa la ráfaga como un solo gesto.', 'Aterriza en la negra y suelta las dos manos.', 'Si se ensucia, baja seis puntos.'],
        b: [56, 76, 96],
        x: () => {
          const L = IDA(SOL2),
            o = [];
          for (let i = 0; i < 28; i += 4)
            o.push(
              L.slice(i, i + 4)
                .map((z, j) => (j ? z : z.replace('=', '/16=')))
                .join(' ') +
                ' ' +
                L[i + 4].replace('=', '!/4=')
            );
          return TK(o.map((z, i) => z + (i % 2 ? ' |' : '')).join(' ') + ' 6.3/2=2', { k: 'G', rh: 'i m' });
        }
      }
    ]
  },
  apo: {
    t: 'Apoyando y tirando',
    s: 'Dos toques, un solo control',
    a: 'Lágrima, de Tárrega',
    k: ['Al apoyar, el dedo descansa en la cuerda vecina', 'El canto se oye por encima', 'La mano no rebota'],
    n: [
      {
        t: 'Apoya y descansa',
        q: 'El peso del dedo, no la fuerza.',
        c: [
          'Empuja la cuerda hacia la tapa y deja caer el dedo en la vecina.',
          'Mientras i descansa, m ya está preparado.',
          'Falange de la punta firme, hombro suelto.'
        ],
        b: [60, 80, 104],
        x: () => TK('1.0^/4 1.0^ 1.0^ 1.0^ | 2.0^ 2.0^ 2.0^ 2.0^ | 3.0^ 3.0^ 3.0^ 3.0^ | 2.0^ 2.0^ 1.0^/2', { rh: 'i m' })
      },
      {
        t: 'Que no se note',
        q: 'Un compás apoyando (rojo), otro tirando (gris). Mismo volumen.',
        c: [
          'Tirando, el dedo va hacia la palma sin rozar la vecina.',
          'Iguala por arriba: sube el tirando, no bajes el apoyando.',
          'Cierra los ojos. ¿Distingues los compases?'
        ],
        b: [60, 80, 100],
        x: () =>
          TK('1.0^/4 1.1^=1 1.3^=3 1.1^=1 | 1.0_ 1.1_=1 1.3_=3 1.1_=1 | 2.1^=1 2.3^=3 1.0^ 2.3^=3 | 2.1_=1 2.3_=3 1.0_ 2.3_=3', {
            rh: 'i m',
            vel: () => 0.7
          })
      },
      {
        t: 'Canto apoyado, bajo tirado',
        q: 'p y el canto, en el mismo golpe.',
        c: [
          'Primero el gesto sin sonido: p hacia fuera, i o m hacia dentro.',
          'El bajo, a la mitad que el canto.',
          'Deja sonar el bajo todo el compás.'
        ],
        b: [54, 70, 90],
        x: () =>
          TK(
            '5.0_+1.0^/4:pm 1.1^=1:i 1.3^=3:m 1.0^:i | 4.0_+1.1^=1:pm 1.0^:i 2.3^=3:m 1.1^=1:i | 6.0_+2.0^:pm 2.1^=1:i 2.3^=3:m 2.0^:i | 5.0_+2.1^/1=1:pm',
            { rb: 4 }
          )
      },
      {
        t: 'Solo apoya el anular',
        q: 'Arpegio tirando; arriba, a apoyando.',
        c: ['p, i y m tiran. Solo a apoya.', 'a toca la 2ª un instante y se va, para no apagarla.', 'Canta la línea de arriba.'],
        b: [48, 64, 82],
        x: () =>
          TK('5.0_ 3.2_ 2.1_ 1.0^ 2.1_ 3.2_ | 4.0_ 3.2_ 2.3_ 1.1^ 2.3_ 3.2_ | 6.0_ 3.1_ 2.3_ 1.0^ 2.3_ 3.1_ | 5.0_ 3.2_ 2.1_ 1.0^/4.:a', {
            rh: 'p i m a m i',
            ts: [6, 8],
            ring: 1,
            al: ['G#'],
            ch: 'Am|Dm|E7|Am'
          })
      },
      {
        t: 'El pulgar también apoya',
        q: 'La melodía baja al bajo.',
        c: ['p cae sobre la cuerda siguiente y espera.', 'Muévelo desde su base; la muñeca, quieta.', 'Los acordes, como un susurro.'],
        b: [54, 74, 94],
        x: () =>
          TK(
            '5.3^=3:p 3.0_+2.1_:im 5.2^=2:p 3.0_+2.1_:im 5.0^:p 3.2_+2.1_:im 5.2^=2:p 3.0_+2.0_:im | 5.3^=3:p 3.0_+2.1_:im 4.0^:p 3.2_+2.3_:im 4.2^=2:p 3.0_+2.1_:im 4.3^=3:p 3.2_+2.1_:im | 6.3^=3:p 3.0_+2.0_:im 5.0^:p 3.0_+2.0_:im 5.2^=1:p 3.0_+2.3_:im 4.0^:p 3.0_+2.0_:im | 5.3^+3.0_+2.1_+1.0_/1:pima',
            {}
          )
      },
      {
        t: 'El canto salta de cuerda',
        q: 'Pequeño estudio en Mi menor.',
        c: [
          'Rojo: apoyando y con peso. Gris: tirando y suave.',
          'Tres cuerdas, una sola voz: iguala el color.',
          'Grábate con el móvil. ¿Se reconoce la melodía?'
        ],
        b: [56, 74, 94],
        x: () =>
          TK(
            '6.0_+2.0^:pa 3.0_:i 1.0^:a 3.0_:i 1.3^=4:a 3.0_:i | 5.0_+1.0^:pa 3.2_:i 2.1^=1:a 3.2_:i 1.0^:a 3.2_:i | 5.2_+1.2^:pa 3.2_:i 2.0^:a 3.2_:i 3.2^:m 4.1_:i | 6.0_+3.0^:pm 4.2_:i 2.0^:a 3.0_:i 1.0^/4:a | 5.3_+1.3^/8:pa 3.0_:i 1.0^:a 3.0_:i 2.1^=1:a 3.0_:i | 5.0_+2.1^:pa 3.2_:i 1.0^:a 3.2_:i 1.5^=4:a 3.2_:i | 5.2_+1.2^=4:pa 3.2_:i 1.0^:a 3.2_:i 2.4^=4:a 3.2_:i | 6.0_+3.0_+2.0_+1.0^/2.:pima',
            { k: 'G', ts: [3, 4], ring: 1, al: ['D#'], ch: 'Em|Am|B7|Em|C|Am|B7|Em' }
          )
      }
    ]
  },
  voz: {
    t: 'Que cante un dedo',
    s: 'Uno más fuerte que otro',
    a: 'Sor, op. 35 nº 22',
    mx: 1,
    k: ['Se oye claro quién manda', 'Los demás, iguales entre sí', 'Sin golpes: el volumen sale del peso'],
    n: [
      {
        t: 'Cuatro iguales',
        q: 'Antes de destacar uno, iguala todos.',
        c: [
          'Sin mano izquierda: todo el oído en la derecha.',
          'Busca cuatro sonidos gemelos.',
          'Suele flojear el anular y sobrar el pulgar.'
        ],
        b: [60, 84, 108],
        x: () => TK('5.0 3.0 2.0 1.0 4.0 3.0 2.0 1.0 | 6.0 3.0 2.0 1.0 5.0 3.0 2.0 1.0', { rh: 'p i m a', ring: 1 })
      },
      {
        t: 'Un acento para cada dedo',
        q: 'Mismo arpegio. Cambia quién manda.',
        vs: ['a', 'm', 'i', 'p', 'Rueda'],
        c: [
          'Solo crece el rojo. Los demás ni se enteran.',
          'Más volumen es más yema en la cuerda, no más golpe.',
          'Exagera: fuerte de verdad, suave de verdad.'
        ],
        b: [54, 74, 96],
        x: v => {
          const B = ['5', '4', '6', '5'];
          return TK(
            [0, 1, 2, 3]
              .map(b => {
                const w = v == 4 ? b : v;
                return ['4', '3']
                  .map(
                    h =>
                      `${h == '4' ? B[b] : '4'}.0${w == 3 ? '!' : '_'} 3.0${w == 2 ? '!' : '_'} 2.0${w == 1 ? '!' : '_'} 1.0${w == 0 ? '!' : '_'}`
                  )
                  .join(' ');
              })
              .join(' | '),
            { rh: 'p i m a', ring: 1 }
          );
        }
      },
      {
        t: 'Acordes con una voz delante',
        q: 'Los cuatro a la vez; uno asoma.',
        vs: ['a', 'm', 'i', 'p'],
        c: [
          'Juntos, sin arpegiar.',
          'Inclina el peso de la mano hacia el dedo que canta.',
          'Toca esa voz sola. Luego añade el resto sin que cambie.'
        ],
        b: [48, 62, 78],
        x: v =>
          TK(
            ['5.3 3.0 2.1 1.0', '5.0 3.2 2.1 1.0', '4.0 3.2 2.3 1.1', '6.3 3.0 2.0 1.1']
              .map((c, j) => {
                const z = c
                  .split(' ')
                  .map((p, i) => p + (i == 3 - v ? '!' : '_'))
                  .join('+');
                return `${z}/4:pima ${z}:pima ${z}:pima ${z}:pima`;
              })
              .join(' | '),
            {}
          )
      },
      {
        t: 'Canto arriba, manto debajo',
        q: 'La melodía, en la 1ª. Lo demás, niebla.',
        c: [
          'Canta la melodía en voz alta mientras tocas.',
          'El acompañamiento, a menos de la mitad.',
          'Cada nota del canto suena hasta la siguiente.'
        ],
        b: [52, 70, 90],
        x: () =>
          TK(
            '5.0_+1.0!:pa 3.2_:i 2.1_:m 3.2_:i 1.3!=4:a 3.2_:i 2.1_:m 3.2_:i | 4.0_+1.1!=1:pa 3.2_:i 2.3_:m 3.2_:i 1.0!:a 3.2_:i 2.3_:m 3.2_:i | 6.0_+1.0!:pa 3.1_:i 2.0_:m 3.1_:i 1.4!=4:a 3.1_:i 2.0_:m 3.1_:i | 5.0_+1.5!=4:pa 3.2_:i 2.1_:m 3.2_:i 1.0!/2:a',
            { ring: 1, al: ['G#'], ch: 'Am|Dm|E|Am' }
          )
      },
      {
        t: 'El canto va por dentro',
        q: 'Manda m en la 2ª; a solo acompaña.',
        c: [
          'El oído se va a la cuerda más aguda. Llévalo a la 2ª.',
          'a acompaña, aunque esté arriba.',
          'Toca solo las rojas. Luego, todo.'
        ],
        b: [48, 64, 82],
        x: () =>
          TK(
            '5.3_+2.1!:pm 1.0_:a 3.0_:i 1.0_:a 2.3!=4:m 1.0_:a 3.0_:i 1.0_:a | 6.3_+2.0!:pm 1.3_:a 3.0_:i 1.3_:a 2.3!=3:m 1.3_:a 3.0_:i 1.3_:a | 5.0_+2.1!:pm 1.0_:a 3.2_:i 1.0_:a 2.0!:m 1.0_:a 3.2_:i 1.0_:a | 4.3_+3.2!:pi 1.1_:a 2.1_:m 1.1_:a 5.3_+3.0!/2:pi',
            { ring: 1, ch: 'C|G|Am|F C' }
          )
      },
      {
        t: 'Un fuelle por voz',
        q: 'Una voz crece y mengua; la otra, quieta.',
        vs: ['Crece el canto', 'Crece el bajo'],
        c: ['Decide antes quién se mueve.', 'El punto más alto, en el La. Luego vuelve.', 'Hazlo al revés el mismo día.'],
        b: [48, 62, 78],
        x: v => {
          const C = [0.25, 0.42, 0.65, 0.98, 0.7, 0.45, 0.25];
          return TK(
            '5.3A+1.0B/4:pa 4.0A+1.1B:pa 4.2A+1.3B:pa 4.3A+1.5B:pa | 4.2A+1.3B:pa 4.0A+1.1B:pa 5.3A+1.0B/2:pa'
              .replace(/A/g, v ? '!' : '_')
              .replace(/B/g, v ? '_' : '!'),
            { vel: (id, i) => ((i ? 1 : 0) == (v ? 0 : 1) ? C[id] : 0.45) }
          );
        }
      }
    ]
  },
  tre: {
    t: 'Trémolo',
    s: 'De seco y lento a una línea',
    a: 'Carcassi, op. 60 nº 7, con p a m i',
    mx: 1,
    k: ['Los cuatro golpes suenan iguales', 'No hay hueco después del pulgar', 'Antebrazo suelto al terminar'],
    n: [
      {
        t: 'Planta y para',
        q: 'Cada nota, corta. Un dedo corta al anterior.',
        c: [
          'El dedo se posa en la cuerda antes de tocar: ahí calla la nota.',
          'Cuatro sonidos secos, del mismo tamaño.',
          'El gesto sale del nudillo. La mano no salta.'
        ],
        b: [60, 80, 104],
        x: () =>
          TK(
            '5.0 1.0 1.0 1.0 5.0 1.0 1.0 1.0 | 4.0 1.1 1.1 1.1 4.0 1.1 1.1 1.1 | 6.0 1.0 1.0 1.0 6.0 1.0 1.0 1.0 | 5.0 1.0 1.0 1.0 5.0 1.0 1.0 1.0',
            { rh: 'p a m i', st: 1, ch: 'Am|Dm|E|Am' }
          )
      },
      {
        t: 'Solo a, m, i',
        q: 'Tres dedos, una cuerda, sin pulgar.',
        vs: ['Acento en a', 'En m', 'En i'],
        c: ['Sin huecos entre grupos: i y a se dan la mano.', 'a y m tienden a ir pegados. Sepáralos.', 'Un minuto por acento.'],
        b: [60, 80, 104],
        x: v => {
          const g = s => '(3 ' + ['a', 'm', 'i'].map((q, i) => `${s}${i == v ? '!' : '_'}:${q}`).join(' ') + ' )',
            f = s => Array(4).fill(g(s)).join(' ');
          return TK([f('1.0'), f('1.1'), f('2.1'), f('2.0')].join(' | '), {});
        }
      },
      {
        t: 'El acento camina',
        q: 'p a m i en grupos de tres: el acento pasa por todos.',
        c: ['Cuenta tres, toca cuatro dedos.', 'Marca el pulso con el pie.', 'Cuando salga, quita el acento y deja la igualdad.'],
        b: [52, 68, 86],
        x: () => {
          const t = '5.0 1.0 1.0 1.0'.split(' '),
            r = 'p a m i'.split(' ');
          const bar = (b, c) =>
            [0, 1, 2, 3]
              .map(
                g =>
                  '(3 ' +
                  [0, 1, 2]
                    .map(j => {
                      const i = (g * 3 + j) % 4;
                      return `${i ? c : b}${j ? '_' : '!'}:${r[i]}`;
                    })
                    .join(' ') +
                  ' )'
              )
              .join(' ');
          return TK([bar('5.0', '1.0'), bar('4.0', '1.1'), bar('6.0', '1.0'), bar('5.0', '1.0')].join(' | '), {});
        }
      },
      {
        t: 'En la segunda cuerda',
        q: 'La 1ª estorba: hay que pasar por dentro.',
        c: ['Roza menos: gesto más pequeño, no más flojo.', 'Dedos algo más verticales.', 'Si suena la 1ª, para y coloca la mano.'],
        b: [48, 64, 82],
        x: () => {
          const f = (b, c) => b.map(x => `${x} ${c} ${c} ${c}`).join(' ');
          return TK(
            [
              f(['5.0/16', '4.2', '5.0', '4.2'], '2.1'),
              f(['4.0', '3.2', '4.0', '3.2'], '2.3'),
              f(['6.0', '4.2', '6.0', '4.2'], '2.0'),
              f(['5.0', '4.2', '5.0', '4.2'], '2.1')
            ].join(' | '),
            { rh: 'p a m i', ring: 1, ch: 'Am|Dm|E|Am' }
          );
        }
      },
      {
        t: 'El bajo se pasea',
        q: 'p recorre el acorde; arriba no se nota.',
        c: [
          'El pulgar viaja solo. La mano se queda.',
          'El bajo también canta: haz una línea.',
          'Coloca el acorde entero antes de empezar.'
        ],
        b: [50, 66, 84],
        x: () => {
          const f = (b, c) => b.map(x => `${x}_ ${c} ${c} ${c}`.replace('/16_', '_/16')).join(' ');
          return TK(
            [
              f(['5.0/16', '4.2', '3.2', '4.2'], '1.0'),
              f(['4.0', '3.2', '2.3', '3.2'], '1.1'),
              f(['6.0', '4.2', '3.1', '4.2'], '1.0'),
              f(['5.0', '4.2', '3.2', '4.2'], '1.0')
            ].join(' | '),
            { rh: 'p a m i', ring: 1, al: ['G#'], ch: 'Am|Dm|E|Am' }
          );
        }
      },
      {
        t: 'Una línea larga',
        q: 'Estudio breve en La menor.',
        c: ['Olvida los dedos: escucha una voz que no se corta.', 'Crece hacia el La y descansa.', 'Bajos, a un tercio del volumen.'],
        b: [54, 72, 92],
        x: () => {
          const f = L => L.map(([b, c]) => `${b}_ ${c} ${c} ${c}`.replace('/16_', '_/16')).join(' ');
          const C = [
            [0.5, 0.5, 0.6, 0.55],
            [0.55, 0.55, 0.5, 0.6],
            [0.7, 0.75, 0.65, 0.8],
            [0.98, 0.9, 0.6, 0.5]
          ];
          return TK(
            [
              f([
                ['5.0/16', '1.0'],
                ['4.2', '1.0'],
                ['3.2', '1.3'],
                ['4.2', '1.1']
              ]),
              f([
                ['4.0', '1.1'],
                ['3.2', '1.1'],
                ['2.3', '1.0'],
                ['3.2', '1.1']
              ]),
              f([
                ['6.0', '1.4'],
                ['4.2', '1.4'],
                ['3.1', '1.0'],
                ['4.2', '1.4']
              ]),
              f([
                ['5.0', '1.5'],
                ['4.2', '1.5'],
                ['3.2', '1.0'],
                ['5.0', '1.0']
              ])
            ].join(' | '),
            {
              rh: 'p a m i',
              ring: 1,
              al: ['G#'],
              ch: 'Am|Dm|E|Am',
              vel: id => {
                const b = Math.floor(id / 16),
                  g = Math.floor((id % 16) / 4);
                return id % 4 ? C[b][g] : 0.28;
              }
            }
          );
        }
      }
    ]
  },
  lig: {
    t: 'Ligados',
    s: 'La izquierda también toca',
    a: 'Carcassi, op. 60 nº 9',
    k: ['La ligada suena igual que la pulsada', 'A tempo: las ligadas no corren', 'La muñeca no gira'],
    n: [
      {
        t: 'Ascendentes',
        q: 'Pulsas una, suenan dos.',
        c: ['El dedo cae de cerca, rápido y vertical.', 'El 1 no se levanta.', 'La segunda, tan fuerte como la primera.'],
        b: [60, 80, 104],
        x: () =>
          TK(
            ['2', '3']
              .map(
                s =>
                  `${s}.5~=1 ${s}.6=2 ${s}.5~=1 ${s}.6=2 ${s}.6~=2 ${s}.7=3 ${s}.6~=2 ${s}.7=3 | ${s}.7~=3 ${s}.8=4 ${s}.7~=3 ${s}.8=4 ${s}.7~=3 ${s}.8=4 ${s}.7~=3 ${s}.8=4`
              )
              .join(' | '),
            { rh: 'i m' }
          )
      },
      {
        t: 'Descendentes',
        q: 'El dedo de arriba pulsa al irse.',
        c: [
          'Tira hacia abajo, en paralelo al traste. No hacia fuera.',
          'El dedo que espera ya está puesto y aprieta.',
          'Acaba apoyado en la cuerda vecina.'
        ],
        b: [60, 80, 104],
        x: () =>
          TK(
            ['2', '3']
              .map(
                s =>
                  `${s}.6~=2 ${s}.5=1 ${s}.6~=2 ${s}.5=1 ${s}.7~=3 ${s}.6=2 ${s}.7~=3 ${s}.6=2 | ${s}.8~=4 ${s}.7=3 ${s}.8~=4 ${s}.7=3 ${s}.8~=4 ${s}.7=3 ${s}.8~=4 ${s}.7=3`
              )
              .join(' | '),
            { rh: 'i m' }
          )
      },
      {
        t: 'Con el cuarto dedo',
        q: '1-3, 2-4 y 1-4, ida y vuelta.',
        c: ['El 4 cae curvado, no plano.', 'Pulgar detrás del 2, sin apretar.', 'Si se cansa, para. Dos minutos bastan.'],
        b: [54, 72, 92],
        x: () =>
          TK(
            ['2', '3']
              .map(
                s =>
                  `${s}.5~=1 ${s}.7=3 ${s}.6~=2 ${s}.8=4 ${s}.5~=1 ${s}.8=4 ${s}.5~=1 ${s}.8=4 | ${s}.8~=4 ${s}.5=1 ${s}.8~=4 ${s}.6=2 ${s}.7~=3 ${s}.5=1 ${s}.7~=3 ${s}.5=1`
              )
              .join(' | '),
            { rh: 'i m' }
          )
      },
      {
        t: 'Dobles',
        q: 'Una pulsación, tres sonidos.',
        vs: ['1-2', '1-3', '2-4', '3-4'],
        c: [
          'Sube y baja en la misma respiración.',
          'La tercera nota es la que se pierde. Cuídala.',
          'Cuatro parejas, medio minuto cada una.'
        ],
        b: [54, 70, 88],
        x: v => {
          const [a, b] = [
              [1, 2],
              [1, 3],
              [2, 4],
              [3, 4]
            ][v],
            g = s => `(3 ${s}.${a + 4}~=${a} ${s}.${b + 4}~=${b} ${s}.${a + 4}=${a} )`,
            f = s => Array(4).fill(g(s)).join(' ');
          return TK(['1', '2', '3', '2'].map(f).join(' | '), { rh: 'i m' });
        }
      },
      {
        t: 'Hasta la cuerda al aire',
        q: 'Descendentes que sueltan la cuerda.',
        c: ['El dedo roza la vecina y se para ahí.', 'Que no suene la cuerda de al lado.', 'La nota al aire, entera.'],
        b: [62, 84, 108],
        x: () =>
          TK(
            '1.3~=3 1.0 1.1~=1 1.0 2.3~=3 2.0 2.1~=1 2.0 | 3.2~=2 3.0 4.3~=3 4.0 4.2~=2 4.0 5.3~=3 5.0 | 5.2~=2 5.0 4.2~=2 4.0 4.3~=3 4.0 3.2~=2 3.0 | 2.1~=1 2.0 2.3~=3 2.0 1.1~=1 1.0 1.3~=3 1.0',
            { rh: 'i m' }
          )
      },
      {
        t: 'Escala ligada',
        q: 'Sol mayor, tres notas por cuerda.',
        c: [
          'Pulsas solo al cambiar de cuerda, en punto.',
          'Si la tercera se apaga, ve más lento.',
          'Abre la mano desde el 1, sin girar la muñeca.'
        ],
        b: [50, 66, 84],
        x: () => {
          const L = [
              [6, 3, 5, 7, '124'],
              [5, 3, 5, 7, '124'],
              [4, 4, 5, 7, '124'],
              [3, 4, 5, 7, '124'],
              [2, 5, 7, 8, '134'],
              [1, 5, 7, 8, '134']
            ],
            up = ([s, a, b, c, d]) => `(3 ${s}.${a}~=${d[0]} ${s}.${b}~=${d[1]} ${s}.${c}=${d[2]} )`,
            dn = ([s, a, b, c, d]) => `(3 ${s}.${c}~=${d[2]} ${s}.${b}~=${d[1]} ${s}.${a}=${d[0]} )`;
          const q = [...L.map(up), ...L.slice().reverse().map(dn)];
          return TK([0, 4, 8].map(i => q.slice(i, i + 4).join(' ')).join(' | '), { k: 'G', rh: 'i m' });
        }
      }
    ]
  },
  ado: {
    t: 'Apoyaturas y adornos',
    s: 'Breve, larga, mordente, trino',
    a: 'Adelita, de Tárrega',
    k: ['El pulso no se mueve', 'El adorno se liga, no se atropella', 'La nota principal queda clara'],
    n: [
      {
        t: 'Apoyatura breve',
        q: 'La pequeña tachada: un roce antes de la nota.',
        vs: ['Desde arriba', 'Desde abajo'],
        c: [
          'Una pulsación, dos notas: la pequeña se liga a la grande.',
          'Rápida y ligera. El peso va en la principal.',
          'Toca primero la frase sin adornos.'
        ],
        b: [54, 70, 88],
        x: v =>
          TK(
            v
              ? '{2.0}2.1/4=1 {2.1}2.3=3 {1.0}1.1=1 {1.1}1.3=3 | {1.1}1.3=3 {1.0}1.1=1 {2.1}2.3=3 {2.0}2.1=1'
              : '{1.3}1.1/4=1 {1.1}1.0 {2.3}2.1=1 {2.1}2.0 | {3.2}3.0 {2.1}2.0 {2.3}2.1=1 {1.1}1.0',
            { rh: 'i m' }
          )
      },
      {
        t: 'Apoyatura larga',
        q: 'La disonancia se apoya y resuelve.',
        c: [
          'Se escribe pequeña y sin tachar. Vale la mitad de la nota; dos tercios si lleva puntillo.',
          'Fuerte la primera, floja la segunda.',
          'Pulsa una vez y liga la resolución.'
        ],
        b: [48, 62, 78],
        x: () =>
          TK(
            '5.3_+3.0_+2.3!/4~=4:pim 2.1_=1 6.3_+3.0_+2.1!~=1:pim 2.0_ | 5.0_+3.2_+2.0!~:pim 2.1_=1 6.0_+4.2_+3.2!~=3:pim 3.1_=1 | 5.0_+4.2_+3.2_+2.1!/1:pima',
            { rb: 2, al: ['G#'], ch: 'C G|Am E|Am' }
          )
      },
      {
        t: 'Mordente',
        q: 'Sales, tocas la vecina y vuelves.',
        vs: ['Hacia arriba', 'Hacia abajo'],
        c: ['Tres notas, una pulsación.', 'La primera cae en el pulso.', 'El dedo vuelve al sitio sin irse lejos.'],
        b: [50, 64, 80],
        x: v =>
          TK(
            v
              ? '{1.1,1.0}1.1/4=1 {1.3,1.1}1.3=3 {2.1,2.0}2.1=1 {2.3,2.1}2.3=3 | {2.3,2.1}2.3=3 {2.1,2.0}2.1=1 {3.2,3.0}3.2=2 {1.1,1.0}1.1=1'
              : '{1.0,1.1}1.0/4 {2.1,2.3}2.1=1 {2.0,2.1}2.0 {3.0,3.2}3.0 | {3.0,3.2}3.0 {2.0,2.1}2.0 {2.1,2.3}2.1=1 {1.0,1.1}1.0',
            { rh: 'i m' }
          )
      },
      {
        t: 'Trino contado',
        q: 'Ocho notas medidas y la nota real.',
        vs: ['Desde arriba', 'Desde la real'],
        c: [
          'En el Barroco suele empezar por la de arriba; en el XIX, a menudo por la real.',
          'El dedo que no trina sujeta firme.',
          'Primero contado. Luego, libre.'
        ],
        b: [46, 60, 76],
        x: v => {
          const g = (a, b) => {
            const L = v ? [b, a] : [a, b];
            return (
              Array(4)
                .fill(0)
                .map((_, i) => L.map((z, j) => z + (i + j ? '' : '/16') + (i % 2 && j ? '' : '~')).join(' '))
                .join(' ') + ` ${b}/2`
            );
          };
          return TK([g('1.1', '1.0'), g('2.3', '2.1'), g('2.1', '2.0'), g('3.2', '3.0')].join(' | '), { rh: 'i m' });
        }
      },
      {
        t: 'Grupeto',
        q: 'Arriba, ella, abajo, ella.',
        c: ['Cuatro notas iguales antes de acelerar.', 'Una pulsación para todo el giro.', 'Canta el giro. Luego imítalo.'],
        b: [48, 64, 82],
        x: () =>
          TK(
            '1.1/4=1 1.3/16~=3 1.1~=1 1.0~ 1.1=1 2.3/4=3 2.5/16~=4 2.3~=3 2.1~=1 2.3=3 | 3.2/4=2 3.4/16~=4 3.2~=2 3.0~ 3.2=2 4.2/4=2 4.3/16~=3 4.2~=2 4.0~ 4.2=2',
            { rh: 'i m' }
          )
      },
      {
        t: 'La frase entera',
        q: 'Breve, larga, mordente y grupeto en cuatro compases.',
        vs: ['Con adornos', 'Desnuda'],
        c: ['Empieza por la frase desnuda.', 'Los adornos no retrasan el bajo.', 'Cada uno, un color. No todos igual de fuertes.'],
        b: [48, 62, 78],
        x: v =>
          TK(
            v
              ? '5.0_+1.0/4:pa 1.1/8=1:m 1.0:i 2.3/4=4:a | 5.3_+2.1/2=1:pa 2.0/4:m | 6.0_+3.1/2=1:pa 2.0/8:i 2.3=3:m | 5.0_+2.1/2=1:pa 3.2/4=2:i'
              : '{1.1}5.0_+1.0/4:pa 1.1/8=1:m 1.0:i 2.3/4=4:a | 5.3_+2.3!/4~=4:pa 2.1_=1 {2.0,2.1}2.0/4:m | 6.0_+3.2!/4~=2:pa 3.1_=1 2.0/8:i 2.3=3:m | 5.0_+2.1/4=1:pa 2.3/16~=3:m 2.1~=1 2.0~ 2.1=1 3.2/4=2:i',
            { ts: [3, 4], rb: 3, al: ['G#'], ch: 'Am|C|E7|Am' }
          )
      }
    ]
  }
};
const VI = Object.keys(VIA),
  te = id => (St.S.te || (St.S.te = {}))[id] || { e: 0 },
  estV = v => VIA[v].n.reduce((a, _, i) => a + (te(v + i).e || 0), 0),
  estT = () => VI.reduce((a, v) => a + estV(v), 0);
const abierto = (v, i) => !i || te(v + (i - 1)).e > 0 || te(v + i).e > 0 || te(v + i).op,
  nivel = v => {
    let i = VIA[v].n.findIndex((_, i) => te(v + i).e < 1);
    if (i < 0) i = VIA[v].n.findIndex((_, i) => te(v + i).e < 3);
    return i < 0 ? 0 : i;
  };
// la vía de hoy: la que lleva más tiempo sin tocarse
const ultV = v => VIA[v].n.reduce((a, _, i) => ((te(v + i).l || '') > a ? te(v + i).l : a), ''),
  viaHoy = () => {
    const t = St.iso(),
      h = VI.find(v => ultV(v) == t);
    if (h) return h;
    const o = VI.slice(),
      r = Math.floor(Date.parse(t) / 864e5) % 6;
    return o.map((v, i) => [ultV(v), (i - r + 6) % 6, v]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]))[0][2];
  };
const ICV = {
  esc: sv(ln('M3 27h6v-5h6v-5h6v-5h6V6', 3.4)),
  apo: sv(
    ln('M3 25h26M3 16h26', 2.6) +
      '<path d="M16 3v12M10.5 10.5L16 16l5.5-5.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  voz: sv(
    '<g fill="currentColor"><rect x="3" y="17" width="5" height="11" rx="2"/><rect x="10" y="20" width="5" height="8" rx="2"/><rect x="17" y="18" width="5" height="10" rx="2"/><rect x="24" y="4" width="5" height="24" rx="2"/></g>'
  ),
  tre: sv(
    '<g fill="currentColor"><circle cx="7" cy="24" r="4"/><circle cx="15" cy="11" r="3"/><circle cx="21.5" cy="11" r="3"/><circle cx="28" cy="11" r="3"/></g>' +
      ln('M11 22c3-1 2-9 4-11M3 5h26', 2)
  ),
  lig: sv(
    ln('M6 14c4-9 16-9 20 0', 3.2) +
      '<g fill="currentColor"><ellipse cx="7" cy="23" rx="5" ry="4"/><ellipse cx="25" cy="23" rx="5" ry="4"/></g>'
  ),
  ado: sv(ln('M4 18c2-7 8-7 12-1s10 6 12-1M4 18a3 3 0 1 0 3-3M28 16a3 3 0 1 0-3 3', 3))
};
const estr = (n, t = 3) =>
  `<span class="ests" role="img" aria-label="${n} de ${t} estrellas">${[...Array(t)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
const viasUI = () => {
  const h = viaHoy(),
    i = nivel(h),
    ya = ultV(h) == St.iso();
  return `<div class="grp">${row('Técnica de hoy', `${VIA[h].t} · ${VIA[h].n[i].t}${ya ? ' · hecha' : ' · 4 min'}`, `data-go="via" data-arg="${h}"`, { i: `<i class="bul">${ICV[h]}</i>` })}</div><div class="vias">${VI.map(v => `<button class="viac" data-go="via" data-arg="${v}"><i class="bul">${ICV[v]}</i><b>${VIA[v].t}</b><small>${VIA[v].s}</small><span class="pb"><i style="width:${Math.round((estV(v) / 18) * 100)}%"></i></span></button>`).join('')}</div><button class="btn" style="width:100%" data-go="virtuoso">Más: Hanon, cromáticos y mano derecha</button>`;
};
// cuánto suena cada dedo en la guía
const mezcla = ev => {
  const s = {};
  ev.forEach(e => {
    if (e.q) (s[e.q] = s[e.q] || []).push(e.v);
  });
  return `<div class="mez" role="img" aria-label="Volumen de cada dedo">${['p', 'i', 'm', 'a']
    .map(q => {
      const L = s[q];
      if (!L) return '';
      const v = L.reduce((a, b) => a + b, 0) / L.length;
      return `<span><u><i style="height:${Math.round(v * 100)}%" class="${v > 0.75 ? 'al' : ''}"></i></u><b>${q}</b></span>`;
    })
    .join('')}</div>`;
};
V.via = {
  n: 'Técnica',
  sec: 'estudio',
  f(a) {
    const [v, n0] = String(a || viaHoy()).split('@'),
      w = VIA[v] || VIA.esc,
      i = n0 != null && n0 !== '' ? Math.min(5, +n0) : nivel(v),
      L = w.n[i],
      E = te(v + i),
      mt = L.b[Math.min(2, E.e)];
    cur().a = v + '@' + i; // al repintar, sigue en el mismo nivel
    return {
      t: w.t,
      r: `<span class="nb mon2">${estr(1, 1)}<b>${estV(v)}</b></span>`,
      h: `<div class="nivs">${w.n.map((x, j) => `<button data-j="${j}" class="${j == i ? 'on' : ''} ${abierto(v, j) ? '' : 'no'}" aria-label="Nivel ${j + 1}: ${x.t}"><b>${abierto(v, j) ? j + 1 : ico.llave}</b>${estr(te(v + j).e || 0)}</button>`).join('')}</div><h2 class="nvt">${L.t}</h2><p class="nvq">${L.q}</p>${L.vs ? `<div class="tg">${L.vs.map((t, j) => `<button class="chip ${j ? '' : 'on'}" data-va="${j}">${t}</button>`).join('')}</div>` : ''}<div class="sheet" id="pt"></div><div id="tb"></div><div class="metas">${L.b.map((b, j) => `<button data-b="${b}" class="${j < E.e ? 'ya' : j == E.e ? 'on' : ''}">${estr(j + 1, j + 1)}<b>${b}</b></button>`).join('')}</div><div class="big"><button class="btn pri xl" id="lo">${E.e > 2 ? 'Repasado' : `Lo tengo a ${mt}`}</button>${E.e && i < 5 ? `<button class="btn" id="sg">Siguiente: ${w.n[i + 1].t}</button>` : ''}</div><div class="dosc"><div class="grp"><div class="pad">${L.c.map(c => `<p class="paso">${c}</p>`).join('')}</div></div>${w.mx ? '<div id="mz"></div>' : ''}</div><div class="tg"><button class="chip on" id="gu">Guitarra guía</button></div><p class="gf">Rojo: más sonido${v == 'apo' ? ' y apoyando' : ''}. Gris: menos. Arriba, la derecha; abajo, la izquierda. Después, pruébalo en ${w.a}.</p>`,
      on(e) {
        let va = 0,
          gu = 1,
          tb,
          X;
        const t0 = Date.now();
        const draw = () => {
          X = L.x(va);
          const B = X.bars,
            ch = B.flat().some(n => (n.rh || '').length > 1),
            R = Sc.engrave(
              $('#pt', e),
              {
                staves: [{ clef: 'treble', oct: 1, voices: [B], ...(St.S.set.tab ? { tab: B } : {}) }],
                key: X.key,
                ts: X.ts,
                n: B.length,
                chords: X.chords
              },
              { scale: B[0].length > 12 ? 0.74 : 0.82, top: ch ? 24 : 12, gap: B.flat().some(n => n.lh) ? 20 : 8 }
            );
          if (!R.svg) return;
          let pr = '';
          B.flat().forEach(n => {
            const h = R.hits.find(q => q.id == n.id);
            if (!h) return;
            const y = h.line * R.LH + 13;
            if (n.rh.length == 2)
              [...n.rh]
                .reverse()
                .forEach((c, j) =>
                  Sc.text(R.svg, h.x, y + j * 11, c, {
                    'font-size': 12,
                    'font-style': 'italic',
                    'font-weight': 700,
                    fill: '#1F671C',
                    'text-anchor': 'middle'
                  })
                );
            else if (n.rh && !(n.rh.length > 2 && n.rh == pr))
              Sc.text(R.svg, h.x, y + (ch ? 6 : 0), n.rh, {
                'font-size': 12,
                'font-style': 'italic',
                'font-weight': 700,
                fill: '#1F671C',
                'text-anchor': 'middle'
              });
            pr = n.rh;
            if (n.lh)
              Sc.text(R.svg, h.x, (h.line + 1) * R.LH - 7, n.lh, {
                'font-size': 11.5,
                'font-weight': 900,
                fill: '#1877C2',
                'text-anchor': 'middle'
              });
          });
          const bp = tb?.bpm || E.b || L.b[Math.min(2, E.e)],
            big = (X.ts[0] * 4) / X.ts[1];
          tb = tbar($('#tb', e), {
            bpm: bp,
            play: (b, h) =>
              Au.play({
                gen: () => ({ len: X.len, ev: X.ev.map(z => ({ ...z, mute: !gu })) }),
                bpm: b,
                beats: big,
                count: Math.ceil(big),
                click: 0.42,
                loops: 0,
                ...h,
                onBeat: k => tb.beat(k, Math.round(big)),
                onEv: (z, o) => z.ix.forEach(q => Sc.on(R, q, o))
              })
          });
          const m = $('#mz', e);
          if (m) m.innerHTML = mezcla(X.ev);
        };
        draw();
        $$('[data-j]', e).forEach(
          b =>
            (b.onclick = () => {
              const j = +b.dataset.j,
                ir = () => go('via', v + '@' + j, 1);
              if (abierto(v, j)) return ir();
              ask(
                `Nivel ${j + 1}`,
                `Se abre con una estrella en «${w.n[j - 1].t}». Si ya lo dominas, ábrelo.`,
                () => {
                  St.S.te[v + j] = { ...te(v + j), op: 1 };
                  St.save();
                  ir();
                },
                'Abrir'
              );
            })
        );
        $$('[data-va]', e).forEach(
          b =>
            (b.onclick = () => {
              const o = tb.on;
              tb.stop();
              va = +b.dataset.va;
              $$('[data-va]', e).forEach(c => c.classList.toggle('on', c == b));
              draw();
              if (o) tb.start();
            })
        );
        $$('[data-b]', e).forEach(
          b =>
            (b.onclick = () => {
              tb.bpm = +b.dataset.b;
              if (Au.cur && tb.on) Au.cur.setBpm(tb.bpm);
            })
        );
        $('#gu', e).onclick = x => {
          gu ^= 1;
          x.target.classList.toggle('on', !!gu);
          if (tb.on) {
            tb.stop();
            tb.start();
          }
        };
        const sg = $('#sg', e);
        if (sg) sg.onclick = () => go('via', v + '@' + (i + 1), 1);
        $('#lo', e).onclick = () => {
          const bp = tb.bpm;
          tb.stop();
          const fin = n => {
            const z = { ...te(v + i) },
              f = n > (z.e || 0);
            z.e = Math.max(z.e || 0, n);
            z.b = n < 3 ? L.b[n] : Math.max(bp, z.b || 0);
            z.l = St.iso();
            z.n = (z.n || 0) + 1;
            (St.S.te || (St.S.te = {}))[v + i] = z;
            St.mins(Math.min(8, (Date.now() - t0) / 6e4));
            if (f) {
              xp(10);
              if (n < 3) gana(10);
              else gana(20, 1);
            } else xp(2);
            St.save();
            closeM();
            return f;
          };
          if (E.e > 2) {
            fin(3);
            toast('Repaso apuntado');
            rachaHoy();
            mira();
            return render();
          }
          if (bp < mt)
            return modal(
              'Casi',
              `<p class="mid">Vas a <b>${bp}</b>. La estrella está en <b>${mt}</b>.</p><div class="btns"><button class="btn" data-close>Sigo a ${bp}</button><button class="btn pri" id="ok">Subir a ${mt}</button></div>`,
              x =>
                ($('#ok', x).onclick = () => {
                  closeM();
                  tb.bpm = mt;
                  tb.start();
                })
            );
          const n = bp >= L.b[2] ? 3 : bp >= L.b[1] ? 2 : 1;
          modal(
            `A ${bp}, ¿seguro?`,
            `<div class="goals pad">${w.k.map(t => `<label><input type="checkbox"><span>${t}</span></label>`).join('')}</div><p class="gf mid">No puedo oírte. Solo te engañas tú.</p><button class="btn pri xl" id="ok" disabled>${estr(n, n)}</button><button class="btn" style="width:100%;margin-top:8px" id="baja">Aún no: bajo a ${Math.max(40, bp - 6)}</button>`,
            x => {
              const C = $$('input', x);
              C.forEach(c => (c.onchange = () => ($('#ok', x).disabled = !C.every(c => c.checked))));
              $('#baja', x).onclick = () => {
                closeM();
                tb.bpm = Math.max(40, bp - 6);
                tb.start();
              };
              $('#ok', x).onclick = () => {
                const f = fin(n);
                if (f && n == 3)
                  premio({
                    k: 'estudio',
                    ic: 'copa',
                    pre: '¡Tres estrellas!',
                    t: L.t,
                    d: i < 5 ? `Siguiente: ${w.n[i + 1].t}.` : `Vía de ${minus(w.t)} completa.`,
                    co: 20,
                    gr: 1
                  });
                else if (f) {
                  fiesta(26);
                  toast(i < 5 && E.e < 1 ? `¡Estrella! Se abre «${w.n[i + 1].t}»` : `¡Estrella! Ahora, a ${L.b[n]}`, 2800);
                }
                rachaHoy();
                mira();
                render();
              };
            }
          );
        };
      }
    };
  }
};

/* ===== LECTOR: de la foto limpia a notas, en el propio teléfono =====
   1) sigue las cinco líneas, 2) lleva el renglón a un tamaño fijo, 3) una red pequeña reconoce cabezas y alteraciones,
   4) plicas, barras y puntillos dan la duración. Púa lee; quien toca corrige. */
const Lector = (() => {
  const S = 16,
    AR = 9,
    AB = 6.5,
    PW = 16,
    PH = 24; // píxeles por espacio; espacios por encima de la primera línea y por debajo de la última
  const ALTO = Math.round((AR + 4 + AB) * S),
    Y = r => AR * S + (r * S) / 2; // r: 0 = primera línea, 8 = última, de medio en medio espacio
  /* G: gris (0 = tinta), w×h. sis: [desde, hasta, línea 1, línea 5] en píxeles. Sigue las líneas aunque el papel se combe */
  function pauta(G, w, h, sis, x0 = 0, x1 = w) {
    x0 = Math.max(0, Math.floor(x0));
    x1 = Math.min(w, Math.ceil(x1));
    const [ya, yb, l0, l1] = sis,
      e0 = (l1 - l0) / 4,
      B = Math.max(8, Math.round(e0 * 1.6)),
      nb = Math.max(1, Math.ceil((x1 - x0) / B)),
      m = Math.ceil(e0 * 1.1),
      a0 = Math.floor(l0 - m - e0 * 0.3),
      n0 = Math.ceil(l1 + m + e0 * 0.3) - a0 + 1;
    // oscuridad de cada fila en cada bloque: solo cuentan las filas casi llenas
    const P = [];
    for (let b = 0; b < nb; b++) {
      const p = new Float32Array(n0 + 2),
        u = x0 + b * B,
        v = Math.min(x1, u + B);
      for (let i = 0; i < n0; i++) {
        const y = a0 + i;
        if (y < 0 || y >= h) continue;
        let s = 0;
        for (let x = u, q = y * w + u; x < v; x++, q++) s += 255 - G[q];
        p[i] = s / 255 / (v - u);
      }
      P.push(p);
    }
    const at = (p, y) => {
        const i = Math.floor(y),
          f = y - i;
        return i < 0 || i >= n0 ? 0 : p[i] * (1 - f) + (p[i + 1] || 0) * f;
      },
      punt = (p, y, e) => {
        let s = 0;
        for (let k = 0; k < 5; k++)
          s += Math.max(at(p, y + k * e - 0.25), at(p, y + k * e + 0.25)) - (k < 4 ? 0.45 * at(p, y + (k + 0.5) * e) : 0);
        return s - 0.55 * (at(p, y - e) + at(p, y + 5 * e));
      };
    // separación exacta, con todos los bloques a la vez
    const T = new Float32Array(n0 + 2);
    P.forEach(p => p.forEach((v, i) => (T[i] += v / nb)));
    let be = e0,
      bo = l0 - a0,
      bs = -1e9;
    for (let e = e0 * 0.94; e <= e0 * 1.06; e += e0 * 0.01)
      for (let y = l0 - a0 - e0 * 0.5; y <= l0 - a0 + e0 * 0.5; y += 0.5) {
        const s = punt(T, y, e) - Math.abs(y - (l0 - a0)) * 0.004;
        if (s > bs) {
          bs = s;
          be = e;
          bo = y;
        }
      }
    const N = Math.ceil(m * 4) + 1,
      y0 = bo - m,
      C = new Float32Array(N),
      R = [];
    let pv = new Float32Array(N);
    for (let b = 0; b < nb; b++) {
      const c = new Float32Array(N),
        r = new Int16Array(N);
      for (let j = 0; j < N; j++) {
        let mx = -1e9,
          k0 = j;
        for (let d = -3; d <= 3; d++) {
          const k = j + d;
          if (k < 0 || k >= N) continue;
          const v = pv[k] - Math.abs(d) * 0.12;
          if (v > mx) {
            mx = v;
            k0 = k;
          }
        }
        c[j] = (b ? mx : 0) + punt(P[b], y0 + j * 0.5, be) - Math.abs(j * 0.5 - m) * (b ? 0 : 0.02);
        r[j] = k0;
      }
      R.push(r);
      pv = c;
    }
    let j = 0;
    pv.forEach((v, i) => {
      if (v > pv[j]) j = i;
    });
    const L = new Float32Array(nb);
    for (let b = nb - 1; b >= 0; b--) {
      L[b] = a0 + y0 + j * 0.5;
      j = R[b][j];
    } // segunda vuelta: separación fina, con cada bloque ya en su sitio y el centro fijo
    const fino = (p, y, e) => {
      let v = 0;
      for (let k = 0; k < 5; k++) v += at(p, y + k * e);
      return v;
    };
    let e2 = be,
      b2 = -1;
    for (let f = -0.07; f <= 0.0701; f += 0.005) {
      const e = be * (1 + f);
      let v = 0;
      for (let b = 0; b < nb; b++) {
        let mx = 0;
        for (let d = -1.25; d <= 1.25; d += 0.25) mx = Math.max(mx, fino(P[b], L[b] - a0 + d + 2 * (be - e), e));
        v += mx;
      }
      if (v > b2) {
        b2 = v;
        e2 = e;
      }
    }
    for (let b = 0; b < nb; b++) {
      let mx = -1,
        q = 0;
      for (let d = -1.25; d <= 1.25; d += 0.125) {
        const v = fino(P[b], L[b] - a0 + d + 2 * (be - e2), e2) - Math.abs(d) * 0.02;
        if (v > mx) {
          mx = v;
          q = d;
        }
      }
      L[b] += q + 2 * (be - e2);
    }
    be = e2;
    const Lm = L.map((_, i) => (L[Math.max(0, i - 1)] + L[i] + L[Math.min(nb - 1, i + 1)]) / 3);
    const li = x => {
      const t = (x - x0) / B - 0.5,
        i = Math.max(0, Math.min(nb - 1, Math.floor(t))),
        f = Math.max(0, Math.min(1, t - i));
      return Lm[i] * (1 - f) + Lm[Math.min(nb - 1, i + 1)] * f;
    };
    // lienzo de medidas fijas. Se lee algo más fino que el original para no perder las líneas
    const z = be / S,
      W = Math.max(1, Math.ceil((x1 - x0) / z)),
      D = new Uint8Array(W * ALTO).fill(255);
    for (let X = 0; X < W; X++) {
      const x = Math.min(w - 1.01, x0 + X * z),
        xi = Math.floor(x),
        fx = x - xi,
        t = li(x);
      for (let V = 0; V < ALTO; V++) {
        const y = t + (V - AR * S) * z;
        if (y < ya || y > yb || y < 0 || y >= h - 1) continue;
        const yi = Math.floor(y),
          fy = y - yi,
          q = yi * w + xi;
        D[V * W + X] = (G[q] * (1 - fx) + G[q + 1] * fx) * (1 - fy) + (G[q + w] * (1 - fx) + G[q + w + 1] * fx) * fy;
      }
    }
    const C0 = { d: D, W, H: ALTO, z, x0, li, e: be };
    return (quita(C0), C0);
  }
  // copia sin líneas de pentagrama: se borran donde no pasa nada más por ellas
  function quita(C) {
    const { d, W, H } = C,
      s = Uint8Array.from(d),
      hs = new Int32Array(12),
      U = 150;
    const tramo = (x, y) => {
      let a = -1;
      for (const k of [0, -1, 1, -2, 2])
        if (d[(y + k) * W + x] < U) {
          a = y + k;
          break;
        }
      if (a < 0) return 0;
      let b = a;
      while (a > 0 && d[(a - 1) * W + x] < U) a--;
      while (b < H - 1 && d[(b + 1) * W + x] < U) b++;
      return [a, b];
    };
    for (let k = 0; k < 5; k++)
      for (let x = 0; x < W; x += 3) {
        const t = tramo(x, Y(k * 2));
        if (t && t[1] - t[0] < 11) hs[t[1] - t[0] + 1]++;
      }
    let g = 2;
    for (let i = 1; i < 12; i++) if (hs[i] > hs[g]) g = i;
    const mx = Math.min(6, g + 2);
    for (let r = -12; r <= 20; r += 2) {
      const fu = r < 0 || r > 8;
      for (let x = 0; x < W; x++) {
        const y = Y(r),
          t = tramo(x, y);
        if (!t || t[1] - t[0] + 1 > mx) continue;
        if (fu) {
          let n = 0;
          for (let i = -5; i < 6; i++) {
            const q = tramo(Math.max(0, Math.min(W - 1, x + i)), y);
            if (q && q[1] - q[0] + 1 <= mx) n++;
          }
          if (n < 9) continue;
        }
        for (let v = t[0] - 1; v <= t[1] + 1; v++) s[v * W + x] = 255;
      }
    }
    C.s = s;
    C.g = g;
  }
  // tinta media de un rectángulo, con una tabla de sumas para no recorrerlo cada vez
  const sumas = C => {
    const { s, W, H } = C,
      I = new Int32Array((W + 1) * (H + 1));
    for (let y = 0; y < H; y++) {
      let r = 0;
      for (let x = 0; x < W; x++) {
        r += 255 - s[y * W + x];
        I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + r;
      }
    }
    return I;
  };
  const tinta = (C, x, y, a, b) => {
    const { W, H } = C,
      I = C.I || (C.I = sumas(C)),
      x0 = Math.max(0, x - a),
      x1 = Math.min(W, x + a + 1),
      y0 = Math.max(0, y - b),
      y1 = Math.min(H, y + b + 1);
    if (x1 <= x0 || y1 <= y0) return 0;
    const w = W + 1;
    return (I[y1 * w + x1] - I[y0 * w + x1] - I[y1 * w + x0] + I[y0 * w + x0]) / ((x1 - x0) * (y1 - y0)) / 255;
  };
  // trozo de 2×3 espacios a media resolución, centrado en (x, r)
  function parche(C, x, r, o = new Float32Array(PW * PH)) {
    const y = Y(r),
      { d, W, H } = C;
    let k = 0;
    for (let j = 0; j < PH; j++)
      for (let i = 0; i < PW; i++, k++) {
        const u = x - PW + i * 2,
          v = y - PH + j * 2;
        let s = 0;
        for (let a = 0; a < 2; a++)
          for (let b = 0; b < 2; b++) s += u + b < 0 || u + b >= W || v + a < 0 || v + a >= H ? 255 : d[(v + a) * W + u + b];
        o[k] = 1 - s / 1020;
      }
    return o;
  }
  const cand = (C, f, xa = 0, xb = C.W) => {
    for (let r = -13; r <= 20; r++)
      for (let x = Math.max(2, xa) & ~1; x < xb; x += 2) {
        const t = tinta(C, x, Y(r), 5, 4);
        if (t > 0.16) f(x, r, t);
      }
  };
  // ---- red: 384 entradas, una capa oculta y siete salidas (nada, negra, blanca, redonda, ♯, ♭, ♮) ----
  const RED = {
    h: 48,
    a: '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',
    ea: [
      0.006495, 0.005829, 0.003948, 0.006235, 0.005848, 0.004427, 0.004427, 0.007971, 0.007419, 0.004773, 0.006012, 0.005831, 0.004494,
      0.0009788, 0.004633, 0.00516, 0.005239, 0.005721, 0.0008897, 0.006208, 0.007432, 0.006436, 0.003972, 0.004993, 0.007153, 0.00603,
      0.005795, 0.005186, 0.00508, 0.003819, 0.005914, 0.00575, 0.005188, 0.007131, 0.005711, 0.003184, 0.00543, 0.006522, 0.0008942,
      0.008931, 0.005672, 0.002025, 0.009379, 0.001013, 0.004731, 0.005404, 0.006768, 9.183e-5
    ],
    ba: [
      -0.0481, 0.6662, 0.0591, 0.3407, 0.8537, 0.1326, 0.8572, 0.8387, 0.2053, 0.2511, 0.8539, -0.8027, 0.7724, 0.0351, 0.2122, 0.6232,
      -0.7523, 0.2307, -0.1121, -0.2842, 0.0106, 0.0765, 0.1313, -0.3647, 0.6484, 0.4703, 0.1846, -0.1044, 0.6618, 0.0725, 0.7666, 0.7782,
      0.1552, 0.4743, 0.9792, -0.6466, -0.3945, 0.7359, -0.0484, 0.4011, -0.2203, 0.0688, 0.1939, 0.0083, -0.2791, 0.5134, 0.3031, -0.1347
    ],
    b: 'WX/fQj2EKEtUwlT1RwPFUsbQ9zIFb78hRsvvDi+5Sm87ZEPEIhf1DJHr6/z3UaABJL0EBY7Tx8Ut7sAnyOz55Ryy9x4QH+EnsYYJJe7hzeQY6qwMKfMBgTcKnA0b3uIAy9gPsx1N6gftN7cd0BAo9B2+88uZsBojPwsYEq7dpsAMqfXt2B8Qf98Inf8TIFQAouobrEHuP1Lfud0mCRRRCD40CTbGC/efyfKBA9HzEbTatevwyIv+w0IQ7PEM0hAAmgnq9x035tC9oSEqpuMkGvQ+CwheBDC4WOYtgx4N3fisJYEPBCwIwxUJRBzEqzQAG+e6oNn+C7YJOkDAEfwktvwfC8CB6ynMznAZG9L83Ob72lX30vH89tQWEgwa9OQAtswT5eET+uPqF+6xOxLo395AAdqB1xEIxzzjrjokq8IO2KYr28kJQf0KVREC20AA',
    eb: [0.00899, 0.01304, 0.01273, 0.01084, 0.009909, 0.01658, 0.01218],
    bb: [0.1238, -0.8115, 0.2956, -0.2182, 0.0039, 0.2019, 0.0242]
  };
  let N = null;
  const abre = () => {
    const de = (b, e, n) => {
      const t = atob(b),
        o = new Float32Array(t.length);
      for (let i = 0; i < t.length; i++) {
        const v = t.charCodeAt(i);
        o[i] = (v > 127 ? v - 256 : v) * e[Math.floor(i / n)];
      }
      return o;
    };
    N = { h: RED.h, A: de(RED.a, RED.ea, PW * PH), ba: RED.ba, B: de(RED.b, RED.eb, RED.h), bb: RED.bb };
  };
  function mira(p, o) {
    if (!N) abre();
    const { h, A, ba, B, bb } = N,
      n = PW * PH,
      z = mira.z || (mira.z = new Float32Array(64));
    for (let i = 0, k = 0; i < h; i++, k += n) {
      let s = ba[i];
      for (let j = 0; j < n; j++) s += A[k + j] * p[j];
      z[i] = s > 0 ? s : 0;
    }
    let t = 0;
    for (let i = 0; i < 7; i++) {
      let s = bb[i];
      for (let j = 0; j < h; j++) s += B[i * h + j] * z[j];
      o[i] = Math.exp(s > 30 ? 30 : s);
      t += o[i];
    }
    for (let i = 0; i < 7; i++) o[i] /= t;
    return o;
  }
  // signos de un renglón: se queda el mejor sitio de cada montón de respuestas
  function signos(C, xa = 0, xb = C.W) {
    const p = new Float32Array(PW * PH),
      o = new Float32Array(7),
      L = [],
      ya = new Set();
    const ve = (x, r) => {
      const k = r * 1e5 + x;
      if (ya.has(k)) return 0;
      ya.add(k);
      mira(parche(C, x, r, p), o);
      const cab = o[1] + o[2] + o[3],
        alt = o[4] + o[5] + o[6];
      if (cab > 0.4) L.push({ x, r, p: cab, t: 0, c: o[1] >= o[2] && o[1] >= o[3] ? 1 : o[2] >= o[3] ? 2 : 3 });
      else if (alt > 0.45) L.push({ x, r, p: alt, t: 1, c: o[4] >= o[5] && o[4] >= o[6] ? 4 : o[5] >= o[6] ? 5 : 6 });
      return cab + alt;
    };
    // primero de cuatro en cuatro píxeles; donde asoma algo, de dos en dos
    cand(
      C,
      (x, r) => {
        if (x % 4 == 0 && ve(x, r) > 0.04) {
          ve(x - 2, r);
          ve(x + 2, r);
        }
      },
      xa,
      xb
    );
    // peso de cada sitio: lo que dicen también sus vecinos de la misma altura
    const M = new Map();
    L.forEach(q => M.set(q.t + ',' + q.r + ',' + q.x, q));
    L.forEach(q => {
      let s = 0,
        sx = 0,
        v = [0, 0, 0, 0, 0, 0, 0];
      for (let d = -8; d <= 8; d += 2) {
        const z = M.get(q.t + ',' + q.r + ',' + (q.x + d));
        if (z) {
          s += z.p;
          sx += z.p * z.x;
          v[z.c] += z.p;
        }
      }
      q.w = s;
      q.mx = sx / s;
      q.k = v.indexOf(Math.max(...v));
    });
    L.sort((a, b) => b.w - a.w);
    const R = [];
    for (const q of L) {
      if (
        q.w < 1.3 ||
        R.some(z => {
          const dx = Math.abs(z.mx - q.mx),
            dr = Math.abs(z.r - q.r);
          return z.t == q.t ? (q.t ? dx < 13 && dr < 4 : dr == 0 ? dx < 15 : dr == 1 ? dx < 12 : 0) : dx < 9 && dr < 2;
        })
      )
        continue;
      R.push(q);
    }
    return R.map(q => ({ x: q.mx, r: q.r, c: q.k, p: Math.min(1, q.w / 5) })).sort((a, b) => a.x - b.x || b.r - a.r);
  }
  // ---- plicas, barras, puntillos y líneas divisorias ----
  const negro = (C, x, y) => x >= 0 && y >= 0 && x < C.W && y < C.H && C.s[y * C.W + x] < 135;
  // tramo vertical desde y hacia arriba (d=-1) o abajo, con algún hueco
  const tira = (C, x, y, d) => {
    let h = 0,
      u = y;
    for (let v = y; v >= 0 && v < C.H; v += d) {
      if (negro(C, x, v) || negro(C, x + 1, v)) {
        u = v;
        h = 0;
      } else if (++h > 2) break;
    }
    return Math.abs(u - y);
  };
  function plica(C, q) {
    const x = Math.round(q.x),
      y = Y(q.r);
    let b = null;
    for (const d of [-1, 1])
      for (let u = 6; u <= 13; u++) {
        const X = x - d * u,
          n = tira(C, X, y + d * 2, d);
        if (n > 28 && (!b || n > b.n + 3)) b = { n, d, x: X, y: y + d * (2 + n) };
      }
    return b;
  }
  // tramos negros de una columna entre dos alturas
  const tramos = (C, x, a, b) => {
    const o = [];
    let i = -1;
    for (let y = a; y <= b + 1; y++) {
      const k = y <= b && negro(C, x, y);
      if (k && i < 0) i = y;
      if (!k && i >= 0) {
        o.push([i, y - 1]);
        i = -1;
      }
    }
    return o;
  };
  function barras(C, p, tope) {
    let m = 0;
    const f = p.d < 0 ? [p.y - 5, Math.min(tope, p.y + 42)] : [Math.max(tope, p.y - 42), p.y + 5];
    for (const l of [-1, 1]) {
      const v = [5, 7, 9]
        .map(u => {
          const t = tramos(C, p.x + l * u, f[0], f[1]).filter(z => z[1] - z[0] >= 3);
          return t.reduce((s, z) => s + (z[1] - z[0] >= 19 ? 2 : 1), 0);
        })
        .sort((a, b) => a - b);
      m = Math.max(m, v[1]);
    }
    return Math.min(3, m);
  }
  function punto(C, q) {
    const x = Math.round(q.x);
    let b = 0;
    for (const y of q.r % 2 ? [Y(q.r)] : [Y(q.r) - 8, Y(q.r) + 8])
      for (let u = x + 14; u <= x + 31; u++)
        for (let v = y - 3; v <= y + 3; v++) {
          const d = tinta(C, u, v, 2, 2);
          if (d < 0.78 || d <= b) continue;
          const g = (tinta(C, u, v, 7, 7) * 225 - tinta(C, u, v, 4, 4) * 81) / 144;
          if (g < 0.1 && tinta(C, u - 8, v, 1, 7) < 0.12 && tinta(C, u + 8, v, 1, 7) < 0.2) b = d;
        }
    return b > 0;
  }
  function divisorias(C, R) {
    const o = [];
    for (let x = 3; x < C.W - 3; x++) {
      let n = 0;
      for (let y = Y(0); y <= Y(8); y++) if (negro(C, x, y) || negro(C, x + 1, y) || negro(C, x - 1, y)) n++;
      if (n < 61) continue;
      const t = tira(C, x, Y(4), -1),
        u = tira(C, x, Y(4), 1);
      const ok = v => v > 26 && v < 42,
        lg = t > 60 || u > 60;
      if (!((ok(t) && (ok(u) || u > 60)) || (ok(u) && t > 60))) continue;
      if (
        R.some(q => {
          const d = Math.abs(q.x - x);
          return q.c < 4 && d > 5 && d < (lg || (q.r > -4 && q.r < 12) ? 15 : 14);
        })
      )
        continue;
      if (o.length && x - o[o.length - 1] < 16) o[o.length - 1] = x;
      else o.push(x);
    }
    return o;
  }
  // armadura al principio del renglón: sostenidos o bemoles en su orden de siempre
  const ORS = [0, 3, -1, 2, 5, 1, 4],
    ORB = [4, 1, 5, 2, 6, 3, 7];
  function armadura(R) {
    const x1 = Math.min(...R.filter(q => q.c < 4 && q.x > 70).map(q => q.x), 1e9),
      A = R.filter(q => q.c > 3 && q.x < x1 - 14);
    for (const [c, o, g] of [
      [4, ORS, 1],
      [5, ORB, -1]
    ]) {
      let n = 0,
        x = -99;
      for (const q of A.filter(q => q.c == c)) {
        if (n && q.x - x > 26) break;
        if (o[n] == q.r) {
          n++;
          x = q.x;
        } else if (n) break;
      }
      if (n) return n * g;
    }
    return 0;
  }
  // une cabezas en ataques y les pone duración
  function ataques(C, R) {
    const L = R.filter(q => q.c < 4).map(q => ({ ...q, pl: q.c < 3 ? plica(C, q) : null })),
      A = [];
    L.forEach(q => {
      const a = A.find(a =>
        a.n.some(
          z =>
            Math.abs(z.x - q.x) < (Math.abs(z.r - q.r) < 2 || (z.pl && q.pl && z.pl.d == q.pl.d && Math.abs(z.pl.x - q.pl.x) < 4) ? 24 : 13)
        )
      );
      if (a) a.n.push(q);
      else A.push({ n: [q] });
    });
    A.forEach(a => {
      a.x = a.n.reduce((s, q) => s + q.x, 0) / a.n.length;
      let b = null;
      a.n.forEach(q => {
        const p = q.pl;
        let d = q.c == 3 ? 1 : q.c == 2 ? 2 : 4;
        if (q.c == 1 && p) {
          const ju = a.n.filter(z => z.pl && z.pl.d == p.d && Math.abs(z.pl.x - p.x) < 4).map(z => Y(z.r)),
            tope = p.d < 0 ? Math.min(...ju) - 11 : Math.max(...ju) + 11;
          d = 4 * 2 ** barras(C, p, tope);
        }
        q.d = d;
        q.dt = punto(C, q) ? 1 : 0;
        const v = (4 / d) * (q.dt ? 1.5 : 1);
        if (!b || v < b.v) b = { v, d, dt: q.dt };
      });
      a.d = b.d;
      a.dt = b.dt;
    });
    return A.sort((a, b) => a.x - b.x);
  }
  const LE = 'cdefgab',
    ALT = { 4: 1, 5: -1, 6: 0 },
    SO = [3, 0, 4, 1, 5, 2, 6],
    tono = (r, a) => {
      const s = 10 - r;
      return LE[((s % 7) + 7) % 7] + (a > 0 ? '#' : a < 0 ? 'b' : '') + (4 + Math.floor(s / 7));
    };
  // alteración que le toca a cada cabeza: la suya, la del compás o la de la armadura
  function altera(A, R, D, arm) {
    const K = {};
    for (let i = 0; i < Math.abs(arm); i++) K[arm > 0 ? SO[i] : SO[6 - i]] = arm > 0 ? 1 : -1;
    const ac = R.filter(q => q.c > 3),
      us = new Set();
    let M = {},
      b = 0;
    A.forEach(a => {
      while (b < D.length && D[b] < a.x) {
        M = {};
        b++;
      }
      a.b = b;
      a.n
        .sort((p, q) => q.r - p.r)
        .forEach(q => {
          let z = null;
          ac.forEach(c => {
            const dx = q.x - c.x;
            if (
              dx > 9 &&
              dx < 62 &&
              !us.has(c) &&
              (c.r == q.r || (c.c == 5 && Math.abs(c.r - q.r) < 2 && !a.n.some(n => n != q && n.r == c.r))) &&
              (!z || dx < q.x - z.x)
            )
              z = c;
          });
          const s = 10 - q.r;
          if (z) {
            us.add(z);
            M[s] = ALT[z.c];
          }
          q.a = M[s] ?? K[((s % 7) + 7) % 7] ?? 0;
          q.p = tono(q.r, q.a);
        });
    });
    return A;
  }
  /* Lee un trozo de renglón. Devuelve ataques [{x, n:[{x,r,p,a}], d, dt, b}], divisorias y armadura */
  const vale = q => q.r > -11 && q.r < 17 && q.p > 0.42,
    clave = (G, w, h, sis) => armadura(signos(pauta(G, w, h, sis, 0, Math.min(w, (sis[3] - sis[2]) * 4.6))).filter(vale));
  function lee(G, w, h, sis, x0, x1, arm) {
    const C = pauta(G, w, h, sis, x0, x1),
      R = signos(C).filter(vale);
    if (arm == null) arm = clave(G, w, h, sis);
    const D = divisorias(C, R),
      A = altera(ataques(C, R), R, D, arm);
    return { C, R, A, D, arm };
  }
  return {
    S,
    Y,
    PW,
    PH,
    lee,
    clave,
    ataques,
    altera,
    divisorias,
    armadura,
    tono,
    pauta,
    parche,
    cand,
    tinta,
    signos,
    mira,
    set red(v) {
      Object.assign(RED || {}, v);
    }
  };
})();

/* ===== ESTUDIO 2: partituras desde foto, anotaciones, pasajes y digitaciones ===== */
// ---- foto → página recta, blanca y con los renglones localizados ----
const lienzo = (w, h) => {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  },
  ctxL = c => c.getContext('2d', { willReadFrequently: true });
const imagen = u =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => no({ code: 'image_rejected' });
    i.src = u;
  });
// abre el archivo (con su giro EXIF) y lo deja en un lienzo manejable
async function abreImg(f) {
  let s;
  try {
    s = await createImageBitmap(f, { imageOrientation: 'from-image' });
  } catch (e) {
    s = await imagen(
      await new Promise((ok, no) => {
        const r = new FileReader();
        r.onload = () => ok(r.result);
        r.onerror = () => no({ code: 'image_rejected' });
        r.readAsDataURL(f);
      })
    );
  }
  const w = s.naturalWidth || s.width,
    h = s.naturalHeight || s.height,
    k = Math.min(1, 2400 / Math.max(w, h)),
    c = lienzo(w * k, h * k),
    x = ctxL(c);
  x.imageSmoothingQuality = 'high';
  x.drawImage(s, 0, 0, c.width, c.height);
  s.close?.();
  return c;
}
const gira90 = c => {
  const o = lienzo(c.height, c.width),
    x = ctxL(o);
  x.translate(o.width / 2, o.height / 2);
  x.rotate(Math.PI / 2);
  x.drawImage(c, -c.width / 2, -c.height / 2);
  return o;
};
const todoP = c => [
  [0, 0],
  [c.width, 0],
  [c.width, c.height],
  [0, c.height]
];
// busca la hoja sobre la mesa: se extiende desde el papel y se para en los saltos bruscos de luz. Si no está claro, usa la foto entera
function esquinas(c) {
  const w = 240,
    h = Math.round((c.height * w) / c.width),
    q = lienzo(w, h),
    x = ctxL(q);
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data,
    L0 = new Uint8Array(w * h);
  for (let i = 0; i < L0.length; i++) L0[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) >> 8;
  const L = suave(L0, w, h);
  const G = i => Math.hypot(L[i + 1] - L[i - 1], L[i + w] - L[i - w]),
    M = new Uint8Array(w * h),
    pila = [];
  let se = 0,
    mv = -1,
    best = 0;
  for (let y = (h * 0.25) | 0; y < h * 0.75; y++)
    for (let X = (w * 0.25) | 0; X < w * 0.75; X++) {
      const i = y * w + X;
      if (L[i] > mv && G(i) < 6) {
        mv = L[i];
        se = i;
      }
    }
  pila.push(se);
  M[se] = 1;
  while (pila.length) {
    const j = pila.pop(),
      X = j % w,
      Y = (j / w) | 0;
    best++;
    for (const [k, o] of [
      [j - 1, X > 0],
      [j + 1, X < w - 1],
      [j - w, Y > 0],
      [j + w, Y < h - 1]
    ])
      if (o && !M[k]) {
        const x2 = k % w,
          y2 = (k / w) | 0;
        if (x2 && y2 && x2 < w - 1 && y2 < h - 1 && G(k) > 13) continue;
        M[k] = 1;
        pila.push(k);
      }
  }
  const E = [[1e9], [-1e9], [-1e9], [1e9]];
  for (let i = 0; i < L.length; i++) {
    if (!M[i]) continue;
    const X = i % w,
      Y = (i / w) | 0,
      s = X + Y,
      r = X - Y;
    if (s < E[0][0]) E[0] = [s, X, Y];
    if (r > E[1][0]) E[1] = [r, X, Y];
    if (s > E[2][0]) E[2] = [s, X, Y];
    if (r < E[3][0]) E[3] = [r, X, Y];
  }
  const P = E.map((e, i) => [
      Math.max(0, Math.min(c.width, ((e[1] + (i % 3 ? 2.6 : -2.2)) * c.width) / w)),
      Math.max(0, Math.min(c.height, ((e[2] + (i > 1 ? 2.6 : -2.2)) * c.width) / w))
    ]),
    ar =
      Math.abs(
        P.reduce((a, p, i) => {
          const z = P[(i + 1) % 4];
          return a + p[0] * z[1] - z[0] * p[1];
        }, 0)
      ) /
      2 /
      (c.width * c.height),
    an = i => {
      const a = P[(i + 3) % 4],
        b = P[i],
        z = P[(i + 1) % 4],
        u = [a[0] - b[0], a[1] - b[1]],
        v = [z[0] - b[0], z[1] - b[1]];
      return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1)) * 180) / Math.PI;
    };
  // el borde de una hoja es un salto brusco de luz; una sombra cambia poco a poco
  const Q = E.map(e => [e[1], e[2]]),
    cx = Q.reduce((a, q) => a + q[0], 0) / 4,
    cy = Q.reduce((a, q) => a + q[1], 0) / 4,
    en = (X, Y) => L[Math.max(0, Math.min(h - 1, Math.round(Y))) * w + Math.max(0, Math.min(w - 1, Math.round(X)))],
    salto = i => {
      const a = Q[i],
        b = Q[(i + 1) % 4],
        or = [
          [0, 1],
          [w - 1, 0],
          [h - 1, 1],
          [0, 0]
        ][i],
        eje = i % 2 ? 0 : 1;
      if (Math.abs(a[eje] - or[0]) < 5 && Math.abs(b[eje] - or[0]) < 5) return 1;
      let nx = -(b[1] - a[1]),
        ny = b[0] - a[0];
      const l = Math.hypot(nx, ny) || 1;
      nx /= l;
      ny /= l;
      if ((cx - a[0]) * nx + (cy - a[1]) * ny < 0) {
        nx = -nx;
        ny = -ny;
      }
      const D = [];
      for (let k = 2; k < 19; k++) {
        const X = a[0] + ((b[0] - a[0]) * k) / 20,
          Y = a[1] + ((b[1] - a[1]) * k) / 20;
        D.push(en(X + nx * 4, Y + ny * 4) - en(X - nx * 6, Y - ny * 6));
      }
      D.sort((x, y) => x - y);
      return D[5] > 24;
    };
  return ar > 0.3 && ar < 0.975 && best / L.length > ar * 0.4 && [0, 1, 2, 3].every(i => an(i) > 66 && an(i) < 114 && salto(i))
    ? P
    : todoP(c);
}
// endereza el cuadrilátero P (homografía) con muestreo bilineal
function plancha(c, P) {
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
    W0 = Math.max(D(P[0], P[1]), D(P[3], P[2])),
    H0 = Math.max(D(P[0], P[3]), D(P[1], P[2])),
    k = Math.min(1, 1650 / W0, 2350 / H0),
    W = Math.max(60, Math.round(W0 * k)),
    H = Math.max(60, Math.round(H0 * k)),
    o = lienzo(W, H),
    y = ctxL(o);
  const ent = P.every((p, i) => D(p, todoP(c)[i]) < 2);
  if (ent) {
    y.imageSmoothingQuality = 'high';
    y.drawImage(c, 0, 0, W, H);
    return o;
  }
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = P,
    a1 = x1 - x2,
    a2 = x3 - x2,
    b1 = y1 - y2,
    b2 = y3 - y2,
    sx = x0 - x1 + x2 - x3,
    sy = y0 - y1 + y2 - y3,
    de = a1 * b2 - a2 * b1 || 1,
    g = (sx * b2 - a2 * sy) / de,
    h = (a1 * sy - sx * b1) / de,
    A = x1 - x0 + g * x1,
    B = x3 - x0 + h * x3,
    E = y1 - y0 + g * y1,
    F = y3 - y0 + h * y3,
    w = c.width,
    hh = c.height,
    S = ctxL(c).getImageData(0, 0, w, hh).data,
    im = y.createImageData(W, H),
    d = im.data;
  for (let j = 0, q = 0; j < H; j++) {
    const v = j / H;
    for (let i = 0; i < W; i++, q += 4) {
      const u = i / W,
        z = g * u + h * v + 1;
      let X = (A * u + B * v + x0) / z,
        Y = (E * u + F * v + y0) / z;
      X = X < 0 ? 0 : X > w - 2 ? w - 2 : X;
      Y = Y < 0 ? 0 : Y > hh - 2 ? hh - 2 : Y;
      const xi = X | 0,
        yi = Y | 0,
        fx = X - xi,
        fy = Y - yi,
        n = (yi * w + xi) * 4,
        m = n + w * 4;
      for (let t = 0; t < 3; t++)
        d[q + t] = (S[n + t] * (1 - fx) + S[n + 4 + t] * fx) * (1 - fy) + (S[m + t] * (1 - fx) + S[m + 4 + t] * fx) * fy;
      d[q + 3] = 255;
    }
  }
  y.putImageData(im, 0, 0);
  return o;
}
const aGris = d => {
  const L = new Uint8Array(d.length / 4);
  for (let i = 0, j = 0; i < L.length; i++, j += 4) L[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
  return L;
};
// papel blanco y tinta negra: cada zona se mide con su propia luz
// cuanto más borrosa la foto, más enfoque
function blanquea(L, W, H) {
  const C = 28,
    gw = Math.ceil(W / C) + 1,
    gh = Math.ceil(H / C) + 1;
  let g = new Float32Array(gw * gh);
  const hs = new Uint16Array(64);
  for (let b = 0; b < gh; b++)
    for (let a = 0; a < gw; a++) {
      hs.fill(0);
      let n = 0;
      const X0 = Math.max(0, (a * C - C / 2) | 0),
        X1 = Math.min(W, (a * C + C / 2) | 0),
        Y0 = Math.max(0, (b * C - C / 2) | 0),
        Y1 = Math.min(H, (b * C + C / 2) | 0);
      for (let y = Y0; y < Y1; y += 2)
        for (let z = X0; z < X1; z += 2) {
          hs[L[y * W + z] >> 2]++;
          n++;
        }
      let q = n * 0.22,
        v = 63;
      while (v > 0 && (q -= hs[v]) > 0) v--;
      g[b * gw + a] = n ? v * 4 + 2 : 0;
    }
  for (let r = 0; r < 2; r++) {
    const o = new Float32Array(g.length);
    for (let b = 0; b < gh; b++)
      for (let a = 0; a < gw; a++) {
        let s = 0,
          n = 0;
        for (let i = -2; i < 3; i++)
          for (let j = -2; j < 3; j++) {
            const A = a + j,
              B = b + i;
            if (A < 0 || B < 0 || A >= gw || B >= gh || !g[B * gw + A]) continue;
            s += g[B * gw + A];
            n++;
          }
        o[b * gw + a] = n ? s / n : 200;
      }
    g = o;
  }
  // máscara de enfoque: las líneas finas del pentagrama no se pierden
  const D = suave(L, W, H);
  let na = 0,
    nt = 1;
  for (let i = W * 40; i < L.length - W * 40; i += 3) {
    const q = Math.abs(D[i + 3] - D[i - 3]) + Math.abs(D[i + 3 * W] - D[i - 3 * W]);
    if (q > 40) {
      na += Math.abs(L[i] - D[i]) / q;
      nt++;
    }
  }
  const ni = (blanquea.ni = na / nt),
    nit = ni < 0.12 ? 3.6 : ni < 0.2 ? 1.8 : 1.1;
  for (let y = 0; y < H; y++) {
    const gy = y / C,
      b = gy | 0,
      fy = gy - b,
      B = Math.min(gh - 1, b + 1);
    for (let z = 0; z < W; z++) {
      const gx = z / C,
        a = gx | 0,
        fx = gx - a,
        A = Math.min(gw - 1, a + 1),
        f = (g[b * gw + a] * (1 - fx) + g[b * gw + A] * fx) * (1 - fy) + (g[B * gw + a] * (1 - fx) + g[B * gw + A] * fx) * fy,
        i = y * W + z;
      let t = ((L[i] * (1 + nit) - D[i] * nit) / Math.max(40, f) - 0.5) / 0.4;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      D[i] = (t * 255) | 0;
    }
  }
  return D;
}
// foto limpia, recta y con los pentagramas a nivel
function hojaDe(base, P, limpio = 1) {
  let c = plancha(base, P);
  const W = c.width,
    H = c.height,
    x = ctxL(c);
  let ang = 0;
  if (limpio) {
    const im = x.getImageData(0, 0, W, H),
      d = im.data,
      L = aGris(d),
      D = blanquea(L, W, H);
    for (let i = 0, j = 0; i < L.length; i++, j += 4) d[j] = d[j + 1] = d[j + 2] = D[i];
    L.set(D);
    x.putImageData(im, 0, 0);
    ang = inclina(L, W, H);
    if (Math.abs(ang) > 0.15) {
      const n = lienzo(W, H),
        y = ctxL(n);
      y.fillStyle = '#fff';
      y.fillRect(0, 0, W, H);
      y.translate(W / 2, H / 2);
      y.rotate((-ang * Math.PI) / 180);
      y.drawImage(c, -W / 2, -H / 2);
      c = n;
    }
    {
      const y = ctxL(c),
        i2 = y.getImageData(0, 0, W, H),
        e2 = i2.data,
        pl = aplana(aGris(e2), W, H);
      if (pl) {
        for (let i = 0, j = 0; i < pl.length; i++, j += 4) e2[j] = e2[j + 1] = e2[j + 2] = pl[i];
        y.putImageData(i2, 0, 0);
      }
    }
  }
  return { c, w: W, h: H, ang, sis: renglones(c), bor: limpio && blanquea.ni < 0.12 };
}
// hoja combada (un libro abierto): mide cuánto sube o baja la música de una franja a la siguiente y la deja plana
function aplana(L, W, H) {
  const w = 1000,
    z = W / w,
    h = Math.floor(H / z),
    N = 26,
    B = w / N,
    P = [];
  for (let s = 0; s < N; s++) {
    const p = new Float32Array(h),
      a = Math.floor(s * B * z),
      b = Math.floor((s + 1) * B * z);
    for (let y = 0; y < h; y++) {
      let t = 0,
        n = 0;
      const r = Math.floor(y * z) * W;
      for (let x = a; x < b; x += 2) {
        t += 255 - L[r + x];
        n++;
      }
      p[y] = t / n;
    }
    P.push(p);
  }
  // en tres alturas, porque arriba y abajo no se comban igual
  const G = 4,
    F = [0.2, 0.5, 0.8].map(c => {
      const a = Math.floor(h * (c - 0.2)) + 8,
        b = Math.floor(h * (c + 0.2)) - 8,
        S = [[0, 0]];
      let o = 0,
        ant = 0;
      for (let s = 1; s < N; s++) {
        const p = P[s - 1],
          q = P[s];
        let mp = 0,
          mq = 0;
        for (let y = a; y < b; y++) {
          mp += p[y];
          mq += q[y];
        }
        mp /= b - a;
        mq /= b - a;
        let best = -1,
          d = 0,
          pp = 1e-6,
          qq = 1e-6;
        for (let y = a; y < b; y++) {
          pp += (p[y] - mp) ** 2;
          qq += (q[y] - mq) ** 2;
        }
        for (let e = -5; e <= 5; e += 0.25) {
          const i = Math.floor(e),
            f = e - i;
          let t = 0;
          for (let y = a; y < b; y++) t += (p[y] - mp) * (q[y + i] * (1 - f) + q[y + i + 1] * f - mq);
          const c = t / Math.sqrt(pp * qq) - Math.abs(e - ant) * 0.02;
          if (c > best) {
            best = c;
            d = e;
          }
        }
        const ok = best > 0.45;
        if (ok) ant = d;
        o += ok ? d : ant;
        S.push([o, ok ? best : 0.02]);
      }
      // curva suave: polinomio de grado 4 por mínimos cuadrados
      const A = [...Array(G + 1)].map(() => new Float64Array(G + 2));
      S.forEach(([v, k], s) => {
        const x = (s / (N - 1)) * 2 - 1;
        for (let i = 0; i <= G; i++) {
          for (let j = 0; j <= G; j++) A[i][j] += k * x ** (i + j);
          A[i][G + 1] += k * v * x ** i;
        }
      });
      for (let i = 0; i <= G; i++) {
        A[i][i] += 1e-3;
        for (let k = 0; k <= G; k++)
          if (k != i) {
            const f = A[k][i] / A[i][i];
            for (let j = i; j <= G + 1; j++) A[k][j] -= f * A[i][j];
          }
      }
      const c5 = A.map((r, i) => r[G + 1] / r[i]),
        cu = x => c5.reduce((t, c, i) => t + c * x ** i, 0),
        o0 = new Float32Array(W);
      let m = 0;
      for (let x = 0; x < W; x++) {
        o0[x] = cu(((x / z / B - 0.5) / (N - 1)) * 2 - 1) * z;
        m += o0[x] / W;
      }
      return o0.map(v => v - m);
    });
  const mx = Math.max(...F.map(f => f.reduce((a, v) => Math.max(a, Math.abs(v)), 0)));
  if (mx < 1.2 * z || mx > H * 0.12) return null;
  const o = new Uint8Array(W * H).fill(255);
  for (let x = 0; x < W; x++)
    for (let y = 0; y < H; y++) {
      const t = Math.max(0, Math.min(1.9999, (y / H - 0.2) / 0.3)),
        i = Math.floor(t),
        v = y + F[i][x] * (1 - t + i) + F[i + 1][x] * (t - i),
        a = Math.floor(v),
        f = v - a;
      if (a < 0 || a >= H - 1) continue;
      o[y * W + x] = L[a * W + x] * (1 - f) + L[(a + 1) * W + x] * f;
    }
  return o;
}
// media de 5×5, en dos pasadas
function suave(L, W, H) {
  const T1 = new Uint8Array(L.length),
    o = new Uint8Array(L.length);
  for (let y = 0; y < H; y++) {
    let s = 0;
    const r = y * W;
    for (let x = -2; x < 3; x++) s += L[r + Math.max(0, x)];
    for (let x = 0; x < W; x++) {
      T1[r + x] = s / 5;
      s += L[r + Math.min(W - 1, x + 3)] - L[r + Math.max(0, x - 2)];
    }
  }
  for (let x = 0; x < W; x++) {
    let s = 0;
    for (let y = -2; y < 3; y++) s += T1[Math.max(0, y) * W + x];
    for (let y = 0; y < H; y++) {
      o[y * W + x] = s / 5;
      s += T1[Math.min(H - 1, y + 3) * W + x] - T1[Math.max(0, y - 2) * W + x];
    }
  }
  return o;
}
// ángulo en el que las líneas del pentagrama mejor se apilan
function inclina(L, W, H) {
  const r = Math.max(1, Math.round(W / 640)),
    P = [];
  for (let y = 0; y < H; y += r) for (let x = 0; x < W; x += r) if (L[y * W + x] < 120) P.push(x / r, y / r);
  const n = P.length / 2;
  if (n < 400) return 0;
  const st = Math.max(1, Math.floor(n / 45000)),
    hh = Math.ceil(H / r) + 400,
    sc = a => {
      const h = new Int32Array(hh),
        t = Math.tan((a * Math.PI) / 180);
      for (let i = 0; i < P.length; i += 2 * st) {
        const y = (P[i + 1] - P[i] * t + 200) | 0;
        if (y >= 0 && y < hh) h[y]++;
      }
      let s = 0;
      for (let i = 0; i < hh; i++) s += h[i] * h[i];
      return s;
    };
  let b = 0,
    bs = -1;
  for (let a = -7; a <= 7; a += 0.5) {
    const s = sc(a);
    if (s > bs) {
      bs = s;
      b = a;
    }
  }
  for (let a = b - 0.45, e = b + 0.46; a < e; a += 0.1) {
    const s = sc(a);
    if (s > bs) {
      bs = s;
      b = a;
    }
  }
  return +b.toFixed(2);
}
// pentagramas: [desde, hasta, primera línea, última línea], en milésimas del ancho
function renglones(c) {
  const w = 1200,
    h = Math.round((c.height * w) / c.width),
    q = lienzo(w, h),
    x = ctxL(q);
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data,
    P = new Float32Array(h + 8),
    f = w * 4;
  // cuánto ancho ocupa la tinta en cada fila: una línea de pentagrama cruza la página; una línea adicional o una barra, no
  for (let y = 1; y < h - 1; y++) {
    let n = 0;
    for (let z = 0, i = y * f; z < w; z++, i += 4) if (d[i] < 205 || d[i - f] < 205 || d[i + f] < 205) n++;
    P[y] = n / w;
  }
  const or = [...P].sort((a, b) => b - a),
    mx = or[Math.floor(h * 0.012)];
  if (mx < 0.3) return [];
  // separación entre líneas: el desfase en el que el perfil se parece más a sí mismo
  const m = P.reduce((a, b) => a + b, 0) / h,
    A = [];
  for (let l = 5; l < 50; l++) {
    let a = 0;
    for (let y = 0; y + l < h; y++) a += (P[y] - m) * (P[y + l] - m);
    A[l] = a / (h - l);
  }
  let sp = 10,
    bs = -1;
  for (let l = 6; l < 49; l++)
    if (A[l] >= A[l - 1] && A[l] >= A[l + 1] && A[l] > bs) {
      bs = A[l];
      sp = l;
    }
  // un pentagrama son cinco filas llenas y separadas por igual: manda la más floja de las cinco
  const at = y => {
      const i = Math.floor(y),
        t = y - i;
      return i < 0 || i >= h - 1 ? 0 : P[i] * (1 - t) + P[i + 1] * t;
    },
    L = [];
  for (let y = 1; y < h - sp * 4; y += 0.5) {
    let b = 0,
      e0 = sp;
    for (let e = sp * 0.92; e <= sp * 1.08; e += sp * 0.02) {
      let mn = 9,
        su = 0,
        hu = 0;
      for (let k = 0; k < 5; k++) {
        const v = Math.max(at(y + k * e - 0.5), at(y + k * e), at(y + k * e + 0.5));
        mn = Math.min(mn, v);
        su += v;
        if (k < 4) hu += at(y + (k + 0.5) * e);
      }
      const s = mn + su * 0.12 - hu * 0.1;
      if (s > b) {
        b = s;
        e0 = e;
      }
    }
    if (b > mx * 0.62) L.push([b, y, y + 4 * e0]);
  }
  L.sort((a, b) => b[0] - a[0]);
  const S = [];
  for (const l of L) if (!S.some(z => l[1] < z[2] + sp * 2 && l[2] > z[1] - sp * 2)) S.push(l);
  S.sort((a, b) => a[1] - b[1]);
  const k = 1000 / w;
  return S.map(([, a, b], i) => {
    const t = b - a,
      p = S[i - 1],
      n = S[i + 1];
    return [
      Math.max(0, p ? Math.max(a - t * 1.6, (p[2] + a) / 2) : a - t * 1.6),
      Math.min(h, n ? Math.min(b + t * 1.6, (n[1] + b) / 2) : b + t * 1.6)
    ]
      .map(v => Math.round(v * k))
      .concat([+(a * k).toFixed(1), +(b * k).toFixed(1)]);
  }).slice(0, 16);
}
const aBlob = (c, q = 0.86) => new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no({ code: 'image_rejected' })), 'image/jpeg', q));
async function guardaPg(id, R, l = 1) {
  const b = await aBlob(R.c),
    p = St.ob[id],
    k = nid();
  if (!p) return;
  await Fotos.mete(k, b);
  p.pgs.push({ id: nid(), as: k, w: R.w, h: R.h, sis: R.sis, an: [], ...(l ? {} : { cr: 1 }) });
  St.saveOb(p);
}
const ERF = {
  QuotaExceededError: 'No queda sitio en el móvil para más fotos.',
  image_rejected: 'No puedo abrir esa imagen. Prueba con otra.'
};
const falloF = e => toast(ERF[e?.code] || ERF[e?.name] || 'No he podido guardar la foto. Prueba otra vez.', 3600);
async function sube(id, F) {
  if (!F.length) return;
  if (F.length > 1) {
    for (let i = 0; i < F.length; i++) {
      toast(`Limpiando foto ${i + 1} de ${F.length}…`, 9e3);
      await new Promise(r => setTimeout(r, 40));
      try {
        const b = await abreImg(F[i]);
        await guardaPg(id, hojaDe(b, esquinas(b)));
      } catch (e) {
        falloF(e);
        break;
      }
    }
    render();
    return;
  }
  modal(
    'Foto',
    `<div class="prv" id="pv"><p class="dim">Limpiando la foto…</p></div><p class="cap" id="avf"></p>${seg(
      'li',
      [
        [1, 'Limpia'],
        [0, 'Original']
      ],
      1
    )}<div class="btns tres3"><button class="btn" id="gi">Girar</button><button class="btn" id="es4">Esquinas</button><button class="btn pri" id="ok" disabled>Guardar</button></div>`,
    async x => {
      let s,
        P,
        l = 1,
        R,
        ed = 0;
      const pv = $('#pv', x),
        ok = $('#ok', x),
        ver = () => {
          ed = 0;
          $('#es4', x).textContent = 'Esquinas';
          ok.disabled = true;
          setTimeout(() => {
            if (!pv.isConnected) return;
            try {
              R = hojaDe(s, P, l);
            } catch (e) {
              return falloF(e);
            }
            pv.innerHTML = '';
            pv.appendChild(R.c);
            $('#avf', x).textContent = R.bor
              ? 'Sale algo borrosa. Si puedes, repítela con más luz y el móvil quieto.'
              : l && !R.sis.length
                ? 'No veo pentagramas. Púa no podrá leerla, pero puedes anotarla.'
                : '';
            ok.disabled = false;
          }, 30);
        };
      try {
        s = await abreImg(F[0]);
        P = esquinas(s);
      } catch (e) {
        closeM();
        return falloF(e);
      }
      ver();
      bindSeg(x, 'li', v => {
        l = +v;
        ver();
      });
      $('#gi', x).onclick = () => {
        s = gira90(s);
        P = esquinas(s);
        ver();
      };
      $('#es4', x).onclick = b => {
        if (ed) return ver();
        ed = 1;
        b.target.textContent = 'Listo';
        ok.disabled = true;
        const W = s.width,
          H = s.height;
        pv.innerHTML = `<div class="esq" style="aspect-ratio:${W}/${H};width:min(100%,calc(54vh*${(W / H).toFixed(3)}))"><svg viewBox="0 0 ${W} ${H}"><path/>${P.map((_, i) => `<circle data-i="${i}" r="${W * 0.045}"/>`).join('')}</svg></div>`;
        const q = $('.esq', pv),
          v = $('svg', q);
        q.prepend(s);
        const pin = () => {
          $('path', v).setAttribute('d', 'M' + P.map(p => p.join(' ')).join('L') + 'Z');
          $$('circle', v).forEach((c, i) => {
            c.setAttribute('cx', P[i][0]);
            c.setAttribute('cy', P[i][1]);
          });
        };
        pin();
        let k = -1;
        const pt = e => {
          const r = v.getBoundingClientRect();
          return [
            Math.max(0, Math.min(W, ((e.clientX - r.left) / r.width) * W)),
            Math.max(0, Math.min(H, ((e.clientY - r.top) / r.height) * H))
          ];
        };
        v.onpointerdown = e => {
          const p = pt(e);
          k = P.map((z, i) => [Math.hypot(z[0] - p[0], z[1] - p[1]), i]).sort((a, b) => a[0] - b[0])[0][1];
          v.setPointerCapture(e.pointerId);
          P[k] = p;
          pin();
        };
        v.onpointermove = e => {
          if (k < 0) return;
          P[k] = pt(e);
          pin();
        };
        v.onpointerup = v.onpointercancel = () => (k = -1);
      };
      ok.onclick = async () => {
        ok.disabled = true;
        ok.textContent = 'Guardando…';
        try {
          await guardaPg(id, R, l);
          closeM();
          const p = St.ob[id];
          if (p.pgs.length == 1 && St.una('foto')) gana(10);
          go('hoja', id + '@' + (p.pgs.length - 1));
        } catch (e) {
          ok.disabled = false;
          ok.textContent = 'Guardar';
          falloF(e);
        }
      };
    }
  );
}
// ---- anotaciones (coordenadas: 1000 = ancho de la página) ----
// un trazo se guarda como «x,y;» y dos letras por punto, para que quepan muchos
const pk = d => {
    let o = d[0] + ',' + d[1] + ';',
      x = d[0],
      y = d[1];
    for (let i = 2; i < d.length; i += 2) {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(d[i] - x), Math.abs(d[i + 1] - y)) / 44)),
        dx = d[i] - x,
        dy = d[i + 1] - y;
      let px = 0,
        py = 0;
      for (let k = 1; k <= n; k++) {
        const qx = Math.round((dx * k) / n),
          qy = Math.round((dy * k) / n);
        o += String.fromCharCode(79 + qx - px, 79 + qy - py);
        px = qx;
        py = qy;
      }
      x = d[i];
      y = d[i + 1];
    }
    return o;
  },
  un = s => {
    if (Array.isArray(s)) return s;
    const i = s.indexOf(';'),
      o = s.slice(0, i).split(',').map(Number);
    let [x, y] = o;
    for (let k = i + 1; k < s.length; k += 2) {
      x += s.charCodeAt(k) - 79;
      y += s.charCodeAt(k + 1) - 79;
      o.push(x, y);
    }
    return o;
  };
const DCO = { 1: '#E0A100', 2: '#E8752E', 3: '#D63F2E' },
  TIN = ['#D63F2E', '#1877C2', '#298625', '#2E3440'],
  CIR = '①②③④⑤⑥';
const corta = (t, n) => {
  const o = [''];
  String(t)
    .split(/\s+/)
    .forEach(w => {
      if ((o[o.length - 1] + ' ' + w).trim().length > n && o[o.length - 1]) o.push(w);
      else o[o.length - 1] = (o[o.length - 1] + ' ' + w).trim();
    });
  return o.slice(0, 6);
};
const traz = (a, x) => {
  const d = un(a.d);
  let p = 'M' + d[0] + ' ' + d[1];
  for (let z = 2; z < d.length; z += 2) p += 'L' + d[z] + ' ' + d[z + 1];
  return `<path ${x} d="${p}${d.length == 2 ? 'l.1 0' : ''}" fill="none" stroke="${a.c}" stroke-width="${a.k == 'm' ? 30 : 5.5}" ${a.k == 'm' ? 'stroke-opacity=".34"' : ''} stroke-linecap="round" stroke-linejoin="round"/>`;
};
const dibAn = (g, p, i) => {
  const o = (p.pas || []).map((q, j) =>
    q.pg != i
      ? ''
      : `<g class="pz" data-p="${q.id}"><rect x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" rx="12" fill="${DCO[q.d]}" fill-opacity=".15" stroke="${DCO[q.d]}" stroke-width="5"/><circle cx="${q.x + 6}" cy="${q.y + 6}" r="22" fill="${DCO[q.d]}"/><text x="${q.x + 6}" y="${q.y + 16}" font-size="29" font-weight="900" text-anchor="middle" fill="${q.d < 2 ? '#3B2600' : '#fff'}">${j + 1}</text></g>`
  );
  (g.an || []).forEach((a, n) => {
    const x = `data-a="${n}"`;
    if (a.k == 'p' || a.k == 'm') o.push(traz(a, x));
    else if (a.k == 'd') {
      const c = CIR.indexOf(a.t) + 1,
        ce = /^C(\d+)$/.exec(a.t);
      if (ce) {
        const t = 'C' + (ROM[ce[1]] || ce[1]),
          w = t.length * 15 + 16;
        o.push(
          `<g ${x}><rect x="${a.x - w / 2}" y="${a.y - 19}" width="${w}" height="36" rx="12" fill="#fff" fill-opacity=".9" stroke="${a.c}" stroke-width="3.5" ${a.vio ? 'stroke-dasharray="7 5"' : ''}/><text x="${a.x}" y="${a.y + 9}" font-size="25" font-weight="900" text-anchor="middle" fill="${a.c}">${t}</text></g>`
        );
      } else
        o.push(
          `<g ${x}><circle cx="${a.x}" cy="${a.y}" r="${c ? 18 : 20}" fill="#fff" fill-opacity="${c ? 1 : 0.85}" ${c || a.vio ? `stroke="${a.c}" stroke-width="3.5" ${a.vio && !c ? 'stroke-dasharray="7 5"' : ''}` : ''}/><text x="${a.x}" y="${a.y + (c ? 10 : 12)}" font-size="${c ? 27 : a.t.length > 1 ? 24 : 34}" font-weight="900" ${/^[pima]$/.test(a.t) ? 'font-style="italic"' : ''} text-anchor="middle" fill="${a.c}">${esc(c || a.t)}</text></g>`
        );
    } else if (a.k == 't') {
      const L = corta(a.t, 24),
        w = Math.max(...L.map(s => s.length)) * 12.6 + 24;
      o.push(
        `<g ${x}><rect x="${a.x}" y="${a.y}" width="${w}" height="${L.length * 29 + 13}" rx="11" fill="#FFF1B8" stroke="${a.c}" stroke-width="2.5"/>${L.map((s, k) => `<text x="${a.x + 12}" y="${a.y + 29 + k * 29}" font-size="24" font-weight="700" fill="#2E3440">${esc(s)}</text>`).join('')}</g>`
      );
    }
  });
  return o.join('');
};
// quita puntos casi alineados
const simple = d => {
  if (d.length < 9) return d;
  const o = [d[0], d[1]];
  for (let i = 2; i < d.length - 2; i += 2) {
    const ax = o[o.length - 2],
      ay = o[o.length - 1],
      bx = d[i],
      by = d[i + 1],
      cx = d[i + 2],
      cy = d[i + 3],
      s = Math.abs((bx - ax) * (cy - ay) - (by - ay) * (cx - ax)) / (Math.hypot(cx - ax, cy - ay) || 1);
    if (s > 1.4 || Math.hypot(bx - ax, by - ay) > 60) o.push(bx, by);
  }
  o.push(d[d.length - 2], d[d.length - 1]);
  return o;
};
const HT = { t: 'mano', c: TIN[0], m: '#FFC02E', d: '1', z: 1 },
  TOL = [
    ['mano', 'mano', 'Mover'],
    ['lapiz', 'com', 'Lápiz'],
    ['marca', 'marca', 'Marcar'],
    ['dedo', 'dedo', 'Dedos'],
    ['pas', 'pas', 'Pasaje'],
    ['nota', 'letra', 'Nota'],
    ['goma', 'goma', 'Goma']
  ];
V.hoja = {
  n: 'Partitura',
  full: 1,
  sec: 'estudio',
  f(a) {
    const [id, i0, t0] = String(a).split('@'),
      p = St.ob[id],
      i = Math.max(0, Math.min((p?.pgs?.length || 1) - 1, +i0 || 0)),
      g = p?.pgs?.[i];
    if (!g) return { t: 'Partitura', h: '<p class="pad">No encuentro esa página.</p>' };
    HT.t = t0 || 'mano';
    HT.z = 1;
    g.an = g.an || [];
    p.pas = p.pas || [];
    const H = Math.round((1000 * g.h) / g.w),
      n = p.pgs.length;
    return {
      t: (n > 1 ? `${i + 1} de ${n}` : esc(p.t)) + '<span id="tmz"></span>',
      r: '<button class="nb" id="mr">Más</button>',
      h: `<div class="hj"><div class="hjs" id="hs"><div class="pap" id="pp" style="aspect-ratio:${g.w}/${g.h}"><img src="${urlPg(g)}" alt="Partitura" draggable="false"><svg id="ov" viewBox="0 0 1000 ${H}"></svg></div></div><div class="hjp" id="hp"></div><div class="hjt">${TOL.map(([k, ic, t]) => `<button data-t="${k}" aria-label="${t}">${ico[ic]}<span>${t}</span></button>`).join('')}</div></div>`,
      on(e) {
        hoja(e, p, g, i, H);
      }
    };
  }
};
function hoja(e, p, g, i, H) {
  const ov = $('#ov', e),
    hs = $('#hs', e),
    pp = $('#pp', e),
    hp = $('#hp', e),
    und = [];
  let tr = null,
    dd = null,
    mueve = null,
    lleno = 0;
  const guarda = () => {
      if (new Blob([JSON.stringify(p)]).size > 9e5) {
        if (!lleno) toast('Esta obra ya tiene demasiadas anotaciones. Borra algunas.', 3200);
        lleno = 1;
        return 0;
      }
      lleno = 0;
      St.saveOb(p);
      return 1;
    },
    pinta = () => {
      ov.innerHTML = dibAn(g, p, i);
    },
    foto = () => {
      und.push(JSON.stringify([g.an, p.pas]));
      if (und.length > 30) und.shift();
    },
    hecho = () => {
      guarda();
      pinta();
      pal();
    };
  const zoom = (z, cx = 0.5, cy = 0.3) => {
    const r0 = HT.z;
    z = Math.max(1, Math.min(4.5, z));
    const X = (hs.scrollLeft + hs.clientWidth * cx) / r0,
      Y = (hs.scrollTop + hs.clientHeight * cy) / r0;
    HT.z = z;
    pp.style.width = z * 100 + '%';
    hs.scrollLeft = X * z - hs.clientWidth * cx;
    hs.scrollTop = Y * z - hs.clientHeight * cy;
  };
  const BD = d =>
    `<button class="chip ${d == HT.d ? 'on' : ''}" data-d="${d}">${CIR.includes(d) ? `<u>${CIR.indexOf(d) + 1}</u>` : /[pima]/.test(d) ? `<i>${d}</i>` : /^C\d/.test(d) ? 'C' + ROM[d.slice(1)] : d}</button>`;
  const pal = () => {
    $$('.hjt button', e).forEach(b => b.classList.toggle('on', b.dataset.t == HT.t));
    ov.style.touchAction = HT.t == 'mano' && !mueve ? 'pan-x pan-y' : 'none';
    const u = `<button class="chip" id="ud" ${und.length ? '' : 'disabled'} aria-label="Deshacer">${ico.desh}</button>`,
      co = (L, k, a) =>
        L.map(c => `<button class="col ${c == a ? 'on' : ''}" data-${k}="${c}" style="--k:${c}" aria-label="Color"></button>`).join('');
    hp.innerHTML = mueve
      ? '<span>Toca el sitio nuevo.</span>'
      : HT.t == 'mano'
        ? `${g.an.some(a => a.vio) ? '<button class="chip on" id="si">Aceptar dedos</button><button class="chip" id="no">Quitarlos</button>' : ''}<button class="chip" data-z="-1" aria-label="Alejar">−</button><button class="chip" data-z="1" aria-label="Acercar">+</button>${p.pgs.length > 1 ? `<button class="chip" data-pg="-1" ${i ? '' : 'disabled'}>Anterior</button><button class="chip" data-pg="1" ${i < p.pgs.length - 1 ? '' : 'disabled'}>Siguiente</button>` : ''}`
        : HT.t == 'lapiz'
          ? u + co(TIN, 'c', HT.c)
          : HT.t == 'marca'
            ? u + co(['#FFC02E', '#5DC46B', '#4DA8F0', '#FF8FB1'], 'm', HT.m)
            : HT.t == 'dedo'
              ? u + ['1', '2', '3', '4', '0', 'p', 'i', 'm', 'a', ...CIR, 'C2', 'C5', 'C7', '>'].map(BD).join('')
              : u +
                `<span>${{ pas: 'Arrastra sobre los compases que cuestan.', nota: 'Toca donde quieras la nota.', goma: 'Pasa el dedo por lo que sobre.' }[HT.t]}</span>`;
    $$('[data-c]', hp).forEach(
      b =>
        (b.onclick = () => {
          HT.c = b.dataset.c;
          pal();
        })
    );
    $$('[data-m]', hp).forEach(
      b =>
        (b.onclick = () => {
          HT.m = b.dataset.m;
          pal();
        })
    );
    $$('[data-d]', hp).forEach(
      b =>
        (b.onclick = () => {
          HT.d = b.dataset.d;
          $$('[data-d]', hp).forEach(c => c.classList.toggle('on', c == b));
        })
    );
    $$('[data-z]', hp).forEach(b => (b.onclick = () => zoom(HT.z + +b.dataset.z * 0.6)));
    $$('[data-pg]', hp).forEach(b => (b.onclick = () => go('hoja', p.id + '@' + (i + +b.dataset.pg), 1)));
    const U = $('#ud', hp);
    if (U)
      U.onclick = () => {
        const s = und.pop();
        if (s) {
          [g.an, p.pas] = JSON.parse(s);
          hecho();
        }
      };
    const s = $('#si', hp),
      n = $('#no', hp);
    if (s)
      s.onclick = () => {
        foto();
        g.an.forEach(a => {
          if (a.vio) {
            a.c = /[pima]/.test(a.t) ? TIN[2] : TIN[1];
            delete a.vio;
          }
        });
        hecho();
        toast('Guardado en la partitura');
      };
    if (n)
      n.onclick = () => {
        foto();
        g.an = g.an.filter(a => !a.vio);
        hecho();
      };
  };
  $$('.hjt button', e).forEach(
    b =>
      (b.onclick = () => {
        HT.t = b.dataset.t;
        mueve = null;
        pal();
      })
  );
  const pt = x => {
    const r = ov.getBoundingClientRect();
    return [Math.round(((x.clientX - r.left) / r.width) * 1000), Math.round(((x.clientY - r.top) / r.height) * H)];
  };
  const cerca = ([x, y], a) => {
    if (a.k == 'd') return Math.hypot(a.x - x, a.y - y) < 32;
    if (a.k == 't') {
      const L = corta(a.t, 24);
      return x > a.x - 8 && x < a.x + Math.max(...L.map(s => s.length)) * 12.6 + 32 && y > a.y - 8 && y < a.y + L.length * 29 + 22;
    }
    const d = un(a.d),
      r = a.k == 'm' ? 25 : 18;
    for (let z = 0; z < d.length; z += 2) {
      if (Math.hypot(d[z] - x, d[z + 1] - y) < r) return true;
      if (z) {
        const ax = d[z - 2],
          ay = d[z - 1],
          bx = d[z] - ax,
          by = d[z + 1] - ay,
          t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by || 1)));
        if (Math.hypot(ax + bx * t - x, ay + by * t - y) < r) return true;
      }
    }
    return false;
  };
  const borra = q => {
    const n = g.an.length;
    g.an = g.an.filter(a => !cerca(q, a));
    if (g.an.length != n) {
      pinta();
      return 1;
    }
  };
  const vivo = (n, o) => {
    let t = $('#vivo', ov);
    if (!t) {
      t = document.createElementNS('http://www.w3.org/2000/svg', n);
      t.id = 'vivo';
      ov.appendChild(t);
    }
    for (const k in o) t.setAttribute(k, o[k]);
  };
  ov.onpointerdown = x => {
    if (x.button > 0 || (HT.t == 'mano' && !mueve)) return;
    if (dd != null && dd != x.pointerId) {
      tr = null;
      pinta();
      return;
    }
    dd = x.pointerId;
    try {
      ov.setPointerCapture(dd);
    } catch (q) {}
    const q = pt(x);
    if (mueve) tr = { mv: q };
    else if (HT.t == 'lapiz' || HT.t == 'marca') tr = { k: HT.t == 'marca' ? 'm' : 'p', c: HT.t == 'marca' ? HT.m : HT.c, d: q };
    else if (HT.t == 'pas') tr = { r: q, f: q };
    else if (HT.t == 'goma') {
      tr = { g: JSON.stringify([g.an, p.pas]), n: 0 };
      if (borra(q)) tr.n = 1;
    } else tr = { tap: q };
  };
  ov.onpointermove = x => {
    if (!tr || x.pointerId != dd) return;
    const L = tr.d ? x.getCoalescedEvents?.() || [] : [];
    (L.length ? L : [x]).forEach(x => {
      const q = pt(x);
      if (tr.d) {
        const n = tr.d.length;
        if (Math.hypot(q[0] - tr.d[n - 2], q[1] - tr.d[n - 1]) > 3.5) tr.d.push(...q);
      } else if (tr.r) tr.f = q;
      else if (tr.g && borra(q)) tr.n = 1;
      else if (tr.tap) tr.tap = q;
    });
    if (tr.d) {
      let d = 'M' + tr.d[0] + ' ' + tr.d[1];
      for (let z = 2; z < tr.d.length; z += 2) d += 'L' + tr.d[z] + ' ' + tr.d[z + 1];
      vivo('path', {
        d,
        fill: 'none',
        stroke: tr.c,
        'stroke-width': tr.k == 'm' ? 30 : 5.5,
        'stroke-opacity': tr.k == 'm' ? 0.34 : 1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      });
    } else if (tr.r)
      vivo('rect', {
        x: Math.min(tr.r[0], tr.f[0]),
        y: Math.min(tr.r[1], tr.f[1]),
        width: Math.abs(tr.f[0] - tr.r[0]),
        height: Math.abs(tr.f[1] - tr.r[1]),
        rx: 12,
        fill: '#E8752E',
        'fill-opacity': 0.18,
        stroke: '#E8752E',
        'stroke-width': 5
      });
  };
  ov.onpointerup = x => {
    if (x.pointerId != dd) return;
    dd = null;
    const z = tr;
    tr = null;
    if (!z) return;
    if (z.mv) {
      foto();
      mueve.x = z.mv[0];
      mueve.y = z.mv[1];
      mueve = null;
      hecho();
    } else if (z.d) {
      foto();
      g.an.push({ k: z.k, c: z.c, d: pk(simple(z.d)) });
      hecho();
    } else if (z.g) {
      if (z.n) {
        und.push(z.g);
        hecho();
      }
    } else if (z.r) {
      const [x0, y0] = z.r,
        [x1, y1] = z.f,
        q = { x: Math.max(0, Math.min(x0, x1)), y: Math.max(0, Math.min(y0, y1)), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0) };
      pinta();
      if (q.w < 40) return toast('Arrastra para marcar los compases');
      const my = (y0 + y1) / 2,
        s = (g.sis || []).find(s => my > s[0] && my < s[1]);
      // si el dedo solo cruza el renglón, el marco se ajusta a él
      if (s && q.h < (s[1] - s[0]) * 0.75) {
        q.y = s[0];
        q.h = s[1] - s[0];
      } else if (q.h < 45) {
        q.y = Math.max(0, q.y - 50);
        q.h = 110;
      }
      q.w = Math.min(q.w, 1000 - q.x);
      nuevoPas(p, i, q, () => {
        und.length = 0;
        hecho();
      });
    } else if (z.tap) {
      const [X, Y] = z.tap;
      if (HT.t == 'dedo') {
        foto();
        g.an.push({ k: 'd', t: HT.d, x: X, y: Y, c: /[pima]/.test(HT.d) ? TIN[2] : TIN[0] });
        hecho();
      } else if (HT.t == 'nota')
        modal(
          'Nota',
          `<textarea class="ta" id="tn" rows="3" maxlength="140" placeholder="Respira antes del si"></textarea><button class="btn pri" id="ok">Poner</button>`,
          m => {
            $('#tn', m).focus();
            $('#ok', m).onclick = () => {
              const t = $('#tn', m).value.trim();
              closeM();
              if (!t) return;
              foto();
              g.an.push({ k: 't', t, x: Math.min(X, 680), y: Y, c: '#E0A100' });
              hecho();
            };
          }
        );
    }
  };
  ov.onpointercancel = x => {
    if (x.pointerId == dd) {
      dd = null;
      tr = null;
      pinta();
    }
  };
  ov.onclick = x => {
    if (HT.t != 'mano' || mueve) return;
    const z = x.target.closest('[data-a]'),
      b = x.target.closest('[data-p]');
    if (z) {
      const q = g.an[+z.dataset.a];
      if (!q || !q.t) return;
      const ql = () => g.an.indexOf(q);
      return modal(
        q.vio ? 'Idea de Púa' : q.k == 't' ? 'Nota' : 'Digitación',
        `<p class="mid">${q.vio && !/^C\d/.test(q.t) ? `<b>${esc(q.t)}</b><br>` : ''}${esc(q.why || q.t)}</p><div class="btns"><button class="btn" id="de">Quitar</button><button class="btn" id="mv">Mover</button>${q.vio ? '<button class="btn pri" id="ok">Aceptar</button>' : ''}</div>`,
        m => {
          $('#de', m).onclick = () => {
            foto();
            g.an.splice(ql(), 1);
            closeM();
            hecho();
          };
          $('#mv', m).onclick = () => {
            mueve = q;
            closeM();
            pal();
          };
          const k = $('#ok', m);
          if (k)
            k.onclick = () => {
              foto();
              delete q.vio;
              q.c = /[pima]/.test(q.t) ? TIN[2] : TIN[1];
              closeM();
              hecho();
            };
        }
      );
    }
    if (b) go('pasaje', p.id + '@' + b.dataset.p);
  };
  // dos dedos: ampliar y mover con cualquier herramienta
  let pz = null;
  const D = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY),
    M = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  hs.addEventListener(
    'touchstart',
    x => {
      if (x.touches.length == 2) {
        x.preventDefault();
        if (tr?.g && tr.n) und.push(tr.g);
        tr = null;
        dd = null;
        pinta();
        const t = x.touches,
          m = M(t);
        pz = { d: D(t) || 1, z: HT.z, x: m[0], y: m[1] };
      }
    },
    { passive: false }
  );
  hs.addEventListener(
    'touchmove',
    x => {
      if (!pz || x.touches.length != 2) return;
      x.preventDefault();
      const t = x.touches,
        r = hs.getBoundingClientRect(),
        [cx, cy] = M(t);
      hs.scrollLeft -= cx - pz.x;
      hs.scrollTop -= cy - pz.y;
      pz.x = cx;
      pz.y = cy;
      zoom((pz.z * D(t)) / pz.d, (cx - r.left) / r.width, (cy - r.top) / r.height);
    },
    { passive: false }
  );
  hs.addEventListener('touchend', () => (pz = null));
  $('#mr').onclick = () =>
    modal(
      'Página',
      grp('', [
        row('Que Púa la mire', 'Busca lo difícil y propone dedos', 'id="o1"'),
        row('Borrar anotaciones', 'Los pasajes se quedan', 'id="o2"'),
        row('Borrar página', '', 'id="o3"')
      ]),
      m => {
        $('#o1', m).onclick = () => {
          closeM();
          go('obra', p.id, 1);
          setTimeout(() => $('#an')?.click(), 80);
        };
        $('#o2', m).onclick = () =>
          ask(
            'Borrar',
            '¿Quitar las anotaciones de esta página?',
            () => {
              foto();
              g.an = [];
              hecho();
            },
            'Borrar'
          );
        $('#o3', m).onclick = () =>
          ask(
            'Borrar',
            '¿Borrar esta página, su foto y sus pasajes? No se puede deshacer.',
            async () => {
              p.pgs.splice(p.pgs.indexOf(g), 1);
              p.pas = p.pas.filter(q => q.pg != i).map(q => ({ ...q, pg: q.pg > i ? q.pg - 1 : q.pg }));
              St.saveOb(p);
              Fotos.borra(g.as);
              back();
            },
            'Borrar'
          );
      }
    );
  pinta();
  pal();
}
// ---- pasajes ----
const PQ = ['Cambio de posición', 'Estiramiento', 'Ligado', 'Velocidad', 'Sonido', 'Cejilla', 'Memoria', 'Ritmo'];
function nuevoPas(p, pg, r, fin, ed) {
  const q = ed || {
    id: nid(),
    pg,
    ...r,
    d: 2,
    t: `Pasaje ${(p.pas || []).length + 1}`,
    por: '',
    como: '',
    bpm: 0,
    meta: 80,
    r: 0,
    f: 0,
    s: 0,
    due: 0
  };
  let d = q.d,
    por = q.por;
  modal(
    ed ? 'Pasaje' : 'Nuevo pasaje',
    `<h3 class="gh">¿Cuánto cuesta?</h3>${seg(
      'pd',
      [
        [1, 'Algo'],
        [2, 'Bastante'],
        [3, 'Mucho']
      ],
      d
    )}<h3 class="gh">¿Qué falla?</h3><div class="tg">${PQ.map(t => `<button class="chip ${por == t ? 'on' : ''}" data-q="${t}">${t}</button>`).join('')}</div><div class="opts"><label class="fl">Nombre<input id="pn" maxlength="50" value="${esc(q.t)}" placeholder="c. 12–14"></label><label class="fl">Tempo final<input id="pm" type="number" inputmode="numeric" min="40" max="220" value="${q.meta}"></label></div><button class="btn pri xl" id="ok">Guardar</button>`,
    x => {
      bindSeg(x, 'pd', v => (d = +v));
      $$('[data-q]', x).forEach(
        b =>
          (b.onclick = () => {
            por = por == b.dataset.q ? '' : b.dataset.q;
            $$('[data-q]', x).forEach(c => c.classList.toggle('on', c.dataset.q == por));
          })
      );
      $('#ok', x).onclick = () => {
        q.t = $('#pn', x).value.trim() || q.t;
        q.d = d;
        q.por = por;
        q.meta = Math.max(40, Math.min(220, Math.round(+$('#pm', x).value) || 80));
        if (!q.bpm || q.bpm > q.meta) q.bpm = Math.max(40, Math.round(q.meta * 0.3) * 2);
        if (!ed) (p.pas = p.pas || []).push(q);
        closeM();
        fin(q);
      };
    }
  );
}
const TIP = {
  'Cambio de posición': [
    'Toca solo el cambio: la nota de antes y la de después.',
    'Mueve primero el brazo. Los dedos llegan con él.',
    'Mira el traste de llegada, no el de salida.'
  ],
  Estiramiento: [
    'Adelanta el pulgar hacia el centro del mástil.',
    'Coloca primero el dedo más lejano.',
    'Descansa cada cuatro repeticiones. Si duele, para.'
  ],
  Ligado: [
    'Sin ligar primero: que las dos suenen igual.',
    'En el descendente, tira hacia abajo, no hacia fuera.',
    'Deja quieto el dedo de apoyo.'
  ],
  Velocidad: ['Ráfagas de cuatro notas y para.', 'Cambia el ritmo: largo-corto y corto-largo.', 'Sube solo con tres seguidas bien.'],
  Sonido: [
    'A medio volumen, escucha el final de cada nota.',
    'Apoya la melodía. El resto, tirando.',
    'Prueba más cerca y más lejos del puente.'
  ],
  Cejilla: [
    'Que pese el brazo. El pulgar no aprieta.',
    'Gira un poco el índice hacia su lado.',
    'Comprueba cuerda a cuerda cuál no suena.'
  ],
  Memoria: ['Empieza por el último compás y ve hacia atrás.', 'Cántalo sin guitarra.', 'Di en voz alta los acordes.'],
  Ritmo: ['Palmas y pie, sin guitarra.', 'Cuenta en voz alta la subdivisión.', 'Con el metrónomo a la mitad.']
};
const recorte = (p, q) => {
  const g = p.pgs[q.pg];
  if (!g) return '<p class="dim mid">Esa página ya no está.</p>';
  const m = 14,
    x = Math.max(0, q.x - m),
    y = Math.max(0, q.y - m),
    H = Math.round((1000 * g.h) / g.w);
  return `<svg class="rcp" viewBox="${x} ${y} ${Math.min(1000 - x, q.w + m * 2)} ${Math.min(H - y, q.h + m * 2)}" role="img" aria-label="${esc(q.t)}"><image href="${urlPg(g)}" x="0" y="0" width="1000" height="${H}"/>${(q.fr?.at || []).map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="6.5" fill="#1877C2" fill-opacity=".5"/>`).join('')}${dibAn({ an: g.an }, {}, 0)}</svg>`;
};
const otroPas = (p, q) => p.pas.filter(z => z != q && (z.due || 0) <= Date.now()).sort((a, b) => (a.u || 0) - (b.u || 0))[0];
V.pasaje = {
  n: 'Pasaje',
  sec: 'estudio',
  f(a) {
    const [id, pid] = String(a).split('@'),
      p = St.ob[id],
      q = p?.pas?.find(q => q.id == pid);
    if (!q) return { t: 'Pasaje', h: '<p class="pad">Este pasaje ya no existe.</p>' };
    const tp = TIP[q.por] || [
        'Más lento de lo que crees. Luego, un poco más lento.',
        'Dos notas, luego tres, luego el compás.',
        'Tres veces seguidas bien, y sube.'
      ],
      ot = otroPas(p, q);
    return {
      t: esc(q.t),
      r: '<button class="nb" id="mr">Más</button>',
      h: `<div class="sheet rcw">${recorte(p, q)}</div>${q.fr?.at?.length ? '<p class="cap">En azul, las notas que ha visto Púa.</p>' : ''}${q.fr ? '<div id="fr"></div>' : '<div id="tb"></div>'}<div class="grp tre"><div class="pad mid"><p id="ms1"></p><div class="tres" id="t3"></div><div class="pb"><i id="b1"></i></div><div class="btns"><button class="btn mal" id="no">No ha salido</button><button class="btn pri bie" id="si">Ha salido</button></div></div></div>${ot ? `<button class="btn" style="width:100%" id="ot">Cambia a «${esc(ot.t)}»</button>` : ''}
 ${grp('Consejo de Púa', `<div class="pad">${q.como ? `<p>${esc(q.como)}</p>` : ''}${tp.map(s => `<p class="paso">${s}</p>`).join('')}</div>`)}${p.pgs[q.pg] ? `<button class="btn ${q.fr ? '' : 'pri'} xl" id="cl" ${Vista[a]?.on ? 'disabled' : ''}>${q.fr ? 'Leer la foto otra vez' : 'Pásalo a notas y digítalo'}</button>${q.fr ? '' : '<button class="btn xl" id="ma">Escribir las notas a mano</button>'}<p class="gf">Púa lee la foto y propone tres digitaciones. Compara con el original: si una nota no coincide, tócala y cámbiala.</p><div id="ro">${vistaEst(a)}</div>` : ''}`,
      on(e) {
        q.u = Date.now();
        let tb;
        const pinta = () => {
            $('#ms1', e).innerHTML = q.ok
              ? `Dominado a <b>${q.meta}</b>. Repásalo de vez en cuando.`
              : `Tres seguidas bien y subes. Ahora <b>${q.bpm}</b>, meta <b>${q.meta}</b>.`;
            $('#t3', e).innerHTML = [0, 1, 2].map(i => `<i class="${i < q.r ? 'on' : ''}">${ico.ok}</i>`).join('');
            $('#b1', e).style.width = Math.round(Math.min(1, Math.max(0, (q.bpm - q.meta * 0.4) / (q.meta * 0.6))) * 100) + '%';
          },
          ritmo = v => {
            q.bpm = v;
            if (tb) {
              tb.bpm = v;
              if (Au.cur && tb.on) Au.cur.setBpm(v);
            }
          };
        if (q.fr) tb = frag($('#fr', e), p, q, pinta);
        else
          tb = tbar($('#tb', e), {
            bpm: q.bpm || 60,
            change: b => {
              q.bpm = b;
              St.saveOb(p);
              pinta();
            },
            play: (b, h) =>
              Au.play({ nom: q.t, gen: () => ({ len: 4, ev: [] }), bpm: b, beats: 4, click: 0.9, loops: 0, ...h, onBeat: k => tb.beat(k) })
          });
        pinta();
        $('#si', e).onclick = () => {
          q.r = (q.r || 0) + 1;
          q.n = (q.n || 0) + 1;
          q.f = 0;
          St.mins(0.3);
          Au.one([76 + q.r * 3], 'ep', 0.15, 0, 0.4, 1);
          if (q.r >= 3) {
            q.r = 0;
            if (q.bpm >= q.meta) {
              const ya = q.ok;
              q.ok = 1;
              q.s = Math.min(60, (q.s || 1) * 2.6);
              q.due = Date.now() + q.s * 864e5;
              if (!ya) {
                St.S.pdo = (St.S.pdo || 0) + 1;
                gana(12, 1);
                xp(20);
                premio({
                  k: 'estudio',
                  ic: 'ok',
                  pre: '¡Pasaje dominado!',
                  t: esc(q.t),
                  d: `A ${q.meta} por minuto. Volverá en ${Math.round(q.s)} días, para que no se oxide.`,
                  co: 12,
                  gr: 1
                });
                rachaHoy();
                mira();
              } else toast(`Repasado. Vuelve ${cuando(q.due)}.`);
            } else {
              ritmo(Math.min(q.meta, q.bpm + (q.meta - q.bpm > 24 ? 6 : 4)));
              q.due = Date.now() + 16 * 36e5;
              xp(4);
              const D = St.day();
              if ((D.pq || 0) < 8) {
                D.pq = (D.pq || 0) + 1;
                gana(2);
              }
              toast(`Sube a ${q.bpm}`);
            }
          }
          St.saveOb(p);
          pinta();
        };
        $('#no', e).onclick = () => {
          q.r = 0;
          q.f = (q.f || 0) + 1;
          q.n = (q.n || 0) + 1;
          if (q.ok) {
            q.ok = 0;
            q.s = 1;
          }
          if (q.f >= 2) {
            q.f = 0;
            ritmo(Math.max(40, q.bpm - 6));
            toast(`Baja a ${q.bpm} y limpia`);
          }
          q.due = 0;
          St.saveOb(p);
          pinta();
        };
        const o = $('#ot', e);
        if (o) o.onclick = () => go('pasaje', id + '@' + ot.id, 1);
        const c = $('#cl', e);
        if (c) c.onclick = () => lee(p, q);
        const ma = $('#ma', e);
        if (ma)
          ma.onclick = () => {
            q.fr = { mn: 'e4/4 f4 g4 a4', arm: p.arm || 0, ts: p.ts || [4, 4], fix: {}, pf: 0, mano: 1 };
            St.saveOb(p);
            render();
            toast('Toca una nota para cambiarla. Con + añades otra.', 3200);
          };
        $('#mr').onclick = () =>
          modal(
            'Pasaje',
            grp('', [
              row('Editar', 'Nombre, dificultad y tempo', 'id="o1"'),
              row('Ver en la partitura', '', 'id="o2"'),
              row('Borrar pasaje', '', 'id="o3"')
            ]),
            m => {
              $('#o1', m).onclick = () =>
                nuevoPas(
                  p,
                  q.pg,
                  0,
                  () => {
                    St.saveOb(p);
                    render();
                  },
                  q
                );
              $('#o2', m).onclick = () => {
                closeM();
                go('hoja', id + '@' + q.pg);
              };
              $('#o3', m).onclick = () =>
                ask(
                  'Borrar',
                  `¿Borrar «${esc(q.t)}»?`,
                  () => {
                    p.pas = p.pas.filter(z => z != q);
                    St.saveOb(p);
                    back();
                  },
                  'Borrar'
                );
            }
          );
      }
    };
  }
};
// ---- Púa lee la partitura: todo pasa en el móvil ----
const espera = t => `<div class="espera">${pua('normal', 84, { a: 'baila' })}<p>${t}</p></div>`;
// lo que Púa tiene entre manos: sobrevive a un repintado o a cambiar de pantalla
const Vista = {},
  vistaEst = k => {
    const z = Vista[k];
    return !z ? '' : z.on ? espera(z.on) : Date.now() - z.t < 9e4 ? `<p class="err">${z.err}</p>` : '';
  },
  vistaFin = (k, v, a, err) => {
    if (err) Vista[k] = { err, t: Date.now() };
    else delete Vista[k];
    if (cur().v != v || cur().a != a) return;
    const r = $('#ro'),
      c = $('#cl,#an');
    if (Au.on || !$('#mo').hidden) {
      if (r) r.innerHTML = vistaEst(k);
      if (c) c.disabled = false;
    } else render();
  };
const ARM = {
  0: 'C',
  1: 'G',
  2: 'D',
  3: 'A',
  4: 'E',
  5: 'B',
  6: 'F#',
  '-1': 'F',
  '-2': 'Bb',
  '-3': 'Eb',
  '-4': 'Ab',
  '-5': 'Db',
  '-6': 'Gb'
};
const respira = () => new Promise(r => setTimeout(r, 16));
let pgG = null;
async function grisPg(g) {
  if (pgG?.as == g.as) return pgG;
  const u = urlPg(g);
  if (!u) throw { code: 'nofoto' };
  const im = await imagen(u),
    c = lienzo(im.naturalWidth, im.naturalHeight),
    x = ctxL(c);
  x.drawImage(im, 0, 0);
  const w = c.width,
    h = c.height;
  let G = aGris(x.getImageData(0, 0, w, h).data);
  if (g.cr) G = blanquea(G, w, h);
  return (pgG = { as: g.as, G, w, h });
}
// armadura: la que más se repite al principio de los renglones
const armaPg = (Q, g) => {
  if (g.arm == null) {
    const k = Q.w / 1000;
    g.arm = mas1(g.sis.map((s, j) => Lector.clave(Q.G, Q.w, Q.h, pxSis(g, j, k, Q.h)))) ?? 0;
  }
  return g.arm;
};
// renglón j en píxeles, con su sitio hasta los vecinos
const pxSis = (g, j, k, h) => {
  const S = g.sis,
    s = S[j];
  return [j ? ((S[j - 1][3] + s[2]) / 2) * k : 0, S[j + 1] ? ((S[j + 1][2] + s[3]) / 2) * k : h, s[2] * k, s[3] * k];
};
// ataques → compases de notas como las del editor, con su sitio en la página
const compases = (q, k) => {
  const B = [],
    li = [q.C.x0, ...q.D.map(x => q.C.x0 + x * q.C.z)];
  q.A.forEach(a => {
    const b = a.b || 0;
    (B[b] = B[b] || { n: [], i: b }).n.push({
      p: a.n.map(n => n.p),
      d: a.d,
      dt: a.dt,
      b: (4 / a.d) * (a.dt ? 1.5 : 1),
      at: a.n.map(n => {
        const X = q.C.x0 + n.x * q.C.z;
        return [Math.round(X / k), Math.round((q.C.li(X) + (n.r / 2) * q.C.e) / k)];
      })
    });
  });
  return B.map(
    (b, i) =>
      b && {
        ...b,
        x0: Math.round(i ? (li[i] ?? li[li.length - 1]) / k : Math.min(...b.n[0].at.map(a => a[0])) - 24),
        x1: li[i + 1] ? Math.round(li[i + 1] / k) : null
      }
  ).filter(Boolean);
};
const mas1 = L => {
  const c = {};
  let b = null;
  L.forEach(v => {
    c[v] = (c[v] || 0) + 1;
    if (b == null || c[v] > c[b]) b = v;
  });
  return b;
};
// compás: el total de pulsos que más se repite
const TSS = { 2: [2, 4], 3: [3, 4], 4: [4, 4], 1.5: [3, 8], 4.5: [9, 8], 6: [12, 8], 5: [5, 4] },
  queTs = B => {
    const v = mas1(B.map(b => b.n.reduce((a, n) => a + n.b, 0)).filter(x => TSS[x]));
    return v ? TSS[v] : null;
  };
const arTx = a =>
    a ? `${Math.abs(a)} ${a > 0 ? 'sostenido' : 'bemol'}${Math.abs(a) > 1 ? (a > 0 ? 's' : 'es') : ''}` : 'sin alteraciones en la clave',
  ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];
// ---- qué cuesta de verdad: se mira la digitación, no solo las notas ----
function cuesta(b, R, i0) {
  const z = { pos: 0, est: 0, cej: 0, vel: 0, de: null, a: null, tr: 0, cf: 0, vm: 0 };
  let an = b.ant;
  b.n.forEach((n, j) => {
    const r = R[i0 + j];
    if (n.d >= 16) {
      z.vel++;
    }
    z.vm = Math.max(z.vm, n.d);
    if (!r) return;
    const F = r.tab.map(t => t[1]).filter(f => f > 0),
      ab = F.length ? Math.max(...F) - Math.min(...F) : 0;
    if (ab >= 4 || (ab == 3 && F.length > 2)) {
      z.est += ab - 2;
      if (ab > z.tr) {
        z.tr = ab;
        z.t0 = Math.min(...F);
        z.t1 = Math.max(...F);
      }
    }
    const uno = r.tab.filter((t, q) => r.lh[q] == 1).map(t => t[1]);
    if (uno.length > 1 && uno.every(f => f == uno[0])) {
      z.cej++;
      z.cf = uno[0];
    }
    if (r.ps && an && Math.abs(r.ps - an) > 1) {
      const s = Math.abs(r.ps - an);
      z.pos += s * (n.d >= 16 ? 1.5 : 1);
      if (!z.de || s > Math.abs(z.de - z.a)) {
        z.de = an;
        z.a = r.ps;
        z.j = j;
      }
    }
    if (r.ps) an = r.ps;
  });
  z.fin = an;
  z.s = z.pos * 0.42 + z.est * 0.8 + z.cej * 1.1 + z.vel * 0.16 + b.n.filter(n => n.p.length > 2).length * 0.35;
  const V = { 'Cambio de posición': z.pos * 0.42, Estiramiento: z.est * 0.8, Cejilla: z.cej * 1.1, Velocidad: z.vel * 0.16 };
  z.por = Object.keys(V).sort((x, y) => V[y] - V[x])[0];
  if (!V[z.por]) z.por = '';
  return z;
}
const explica = z =>
  z.por == 'Cambio de posición' && z.de
    ? `De la posición ${ROM[z.de]} a la ${ROM[z.a]}.`
    : z.por == 'Estiramiento'
      ? `Abarca del traste ${z.t0} al ${z.t1}.`
      : z.por == 'Cejilla'
        ? `Cejilla en ${ROM[z.cf] || z.cf}.`
        : z.por == 'Velocidad'
          ? `${z.vel} notas rápidas casi seguidas.`
          : '';
// una página entera: lo difícil, con su digitación puesta encima
async function analiza(id) {
  if (Vista[id]?.on) return;
  const p = St.ob[id];
  let i = 0;
  if (p.pgs.length > 1)
    i = await new Promise(ok =>
      modal(
        '¿Qué página?',
        `<div class="pgs">${p.pgs.map((g, k) => `<button data-k="${k}"><img src="${urlPg(g)}" alt="Página ${k + 1}"><b>${k + 1}</b></button>`).join('')}</div>`,
        x =>
          $$('[data-k]', x).forEach(
            q =>
              (q.onclick = () => {
                closeM();
                ok(+q.dataset.k);
              })
          )
      )
    );
  const g = p.pgs[i],
    S = g.sis || [];
  if (!S.length) {
    Vista[id] = { err: 'No encuentro pentagramas en esa página. Prueba con una foto más recta y con más luz.', t: Date.now() };
    return render();
  }
  Vista[id] = { on: 'Púa está leyendo la página.' };
  render();
  try {
    const Q = await grisPg(g),
      k = Q.w / 1000,
      arm = armaPg(Q, g),
      L = [];
    for (let j = 0; j < S.length; j++) {
      const r = $('#ro .espera p');
      if (r) r.textContent = `Renglón ${j + 1} de ${S.length}`;
      await respira();
      L.push(Lector.lee(Q.G, Q.w, Q.h, pxSis(g, j, k, Q.h), 0, Q.w, arm));
    }
    const N = L.reduce((a, q) => a + q.A.reduce((b, x) => b + x.n.length, 0), 0);
    if (N < 8) throw { code: 'nada' };
    const B = L.flatMap((q, j) =>
        compases(q, k).map((b, c) => ({
          ...b,
          s: j,
          c: c + 1,
          x1: b.x1 || Math.round(Math.min(1000, (q.C.x0 + (q.A[q.A.length - 1]?.x + 30) * q.C.z) / k))
        }))
      ),
      ts = queTs(B);
    const R = digita(
      B.map(b => b.n),
      0
    );
    let n0 = 0,
      ant = null;
    B.forEach(b => {
      b.i0 = n0;
      b.ant = ant;
      b.z = cuesta(b, R, n0);
      ant = b.z.fin;
      n0 += b.n.length;
    });
    if (St.ob[id] !== p || !p.pgs.includes(g)) return vistaFin(id, 'obra', id);
    const md = B.reduce((a, b) => a + b.z.s, 0) / B.length || 1,
      mios = p.pas.filter(q => q.pg == i && !q.vio),
      pisa = b => mios.some(q => q.y + q.h / 2 > S[b.s][0] && q.y + q.h / 2 < S[b.s][1] && q.x < b.x1 - 20 && q.x + q.w > b.x0 + 20),
      E = [];
    B.slice()
      .sort((x, y) => y.z.s - x.z.s)
      .forEach(b => {
        if (E.length < 3 && b.z.s > Math.max(1, md * 1.25) && b.z.por && !pisa(b) && !E.some(e => e.s == b.s && Math.abs(e.c - b.c) < 2))
          E.push(b);
      });
    E.sort((x, y) => x.s - y.s || x.c - y.c);
    const nom = b => `Renglón ${b.s + 1}, c. ${b.c}`;
    p.pas = p.pas.filter(q => !(q.vio && q.pg == i && !q.n));
    g.an = (g.an || []).filter(a => !a.vio);
    const yo = p.pas.filter(q => q.vio && q.pg == i);
    E.forEach(b => {
      const s = S[b.s],
        t = nom(b);
      if (!yo.some(q => q.t == t))
        p.pas.push({
          id: nid(),
          pg: i,
          x: Math.max(0, b.x0),
          y: s[0],
          w: Math.max(60, b.x1 - b.x0),
          h: s[1] - s[0],
          d: b.z.s > md * 2.4 ? 3 : b.z.s > md * 1.7 ? 2 : 1,
          t,
          por: b.z.por,
          como: explica(b.z),
          bpm: 48,
          meta: 80,
          r: 0,
          f: 0,
          s: 0,
          due: 0,
          vio: 1
        });
      dedos(g, b, R, s);
    });
    p.arm = arm;
    if (ts) p.ts = ts;
    const por = [...new Set(E.map(b => b.z.por.toLowerCase()))];
    p.vio = {
      leo: `${S.length} renglones, ${B.length} compases y ${N} notas. ${arTx(arm)[0].toUpperCase() + arTx(arm).slice(1)}${ts ? ', ' + ts.join('/') : ''}.`,
      resumen: E.length
        ? `Lo que más te va a costar: ${lista([...new Set(E.map(b => b.s))].map(s => `renglón ${s + 1} (c. ${lista(E.filter(b => b.s == s).map(b => String(b.c)))})`))}. Ahí lo difícil es ${lista(por.map(x => (({ velocidad: 'la', cejilla: 'la' })[x] || 'el') + ' ' + x))}.`
        : 'Página pareja: nada sobresale. Léela entera despacio.',
      plan: E.length
        ? [
            ...E.slice(0, 2).map(b => `Cinco minutos: ${nom(b).toLowerCase()}. ${(TIP[b.z.por] || [''])[0]}`),
            'Luego ese renglón entero, sin parar aunque falles.'
          ]
        : ['Lee la página a la mitad de tempo, sin parar.', 'Marca tú lo que se te resista.'],
      f: St.iso(),
      pg: i
    };
    St.saveOb(p);
    if (St.una('vio' + id)) {
      xp(10);
      gana(5);
    }
    vistaFin(id, 'obra', id);
    toast(E.length ? `${E.length} ${E.length == 1 ? 'pasaje señalado' : 'pasajes señalados'} en «${esc(p.t)}».` : 'Página leída', 3200);
  } catch (x) {
    vistaFin(id, 'obra', id, ERL[x?.code] || ERL.nada);
  }
}
const ERL = {
  nofoto: 'La foto de esa página no está en este móvil.',
  nada: 'No he podido leerla. Prueba con más luz, la hoja plana y la foto desde arriba.'
};
// dedos de la izquierda donde ayudan: al empezar, al cambiar de posición y en los acordes
function dedos(g, b, R, s) {
  let an = b.ant,
    q = 0;
  const pon = (x, y, t, why) => {
    while (g.an.some(a => a.vio && Math.hypot(a.x - x, a.y - y) < 36)) y -= 38;
    g.an.push({ k: 'd', t, x, y: Math.max(22, y), c: '#9349B2', vio: 1, why });
  };
  b.n.forEach((n, j) => {
    const r = R[b.i0 + j];
    if (!r || q > 5) return;
    const salto = r.ps && an && Math.abs(r.ps - an) > 1;
    if (j && !salto && n.p.length < 3) return;
    if (r.ps) an = r.ps;
    const o = r.tab.map((t, k) => [t, r.lh[k], n.at[k]]).reverse(),
      top = Math.min(s[2], ...n.at.map(a => a[1]));
    if (b.z.cf && r.lh.filter(d => d == 1).length > 1) {
      pon(n.at[0][0], top - 30, 'C' + b.z.cf, `Cejilla en ${ROM[b.z.cf]}.`);
      q++;
      return;
    }
    const [t, d, a] = o[0];
    pon(
      a[0],
      top - 30,
      String(d),
      `${t[1] ? `${d}º dedo, ${t[0]}ª cuerda, traste ${t[1]}` : `${t[0]}ª al aire`}. ${r.ps ? 'Posición ' + ROM[r.ps] + '.' : ''}`
    );
    q++;
  });
}
const vistaHtml = a =>
  `${a.leo ? `<p class="dim">${esc(a.leo)}</p>` : ''}<p>${esc(a.resumen)}</p>${(a.plan || []).map(s => `<p class="paso">${esc(s)}</p>`).join('')}<p class="dim">Púa puede leer mal alguna nota. Manda tu profe.</p>`;
// un pasaje marcado: de la foto a notas, renglón a renglón
async function lee(p, q) {
  const k0 = p.id + '@' + q.id;
  if (Vista[k0]?.on) return;
  Vista[k0] = { on: 'Púa está copiando el pasaje.' };
  const R0 = $('#ro'),
    C0 = $('#cl');
  if (R0) R0.innerHTML = vistaEst(k0);
  if (C0) C0.disabled = true;
  await respira();
  try {
    const g = p.pgs[q.pg],
      Q = await grisPg(g),
      k = Q.w / 1000,
      S = g.sis || [],
      J = S.map((s, j) => j).filter(j => {
        const a = Math.max(q.y, S[j][2]),
          b = Math.min(q.y + q.h, S[j][3]);
        return b - a > (S[j][3] - S[j][2]) * 0.5;
      });
    if (!J.length) throw { code: 'sinsis' };
    const arm = armaPg(Q, g),
      L = [];
    for (const j of J) {
      L.push(Lector.lee(Q.G, Q.w, Q.h, pxSis(g, j, k, Q.h), Math.max(0, q.x - 4) * k, Math.min(1000, q.x + q.w + 4) * k, arm));
      await respira();
    }
    const B = L.flatMap(z => compases(z, k));
    if (!B.length) throw { code: 'nada' };
    const ts = p.ts || queTs(B) || [4, 4],
      mn = ser(B.map(b => b.n.map(n => ({ ...n, tup: 0 }))));
    q.fr = { mn, arm, ts, fix: {}, pf: 0, at: B.flatMap(b => b.n.flatMap(n => n.at)) };
    p.arm = arm;
    if (!q.como || q.vio) {
      const b = { n: B.flatMap(b => b.n), ant: null },
        z = cuesta(b, digita([b.n], 0), 0);
      if (z.por) {
        q.como = explica(z);
        if (!q.por) q.por = z.por;
      }
    }
    St.saveOb(p);
    Au.stop();
    vistaFin(k0, 'pasaje', k0);
    $('#fr')?.scrollIntoView({ block: 'start' });
    toast('Pasado a notas. Comprueba que coincide.', 2600);
  } catch (x) {
    vistaFin(
      k0,
      'pasaje',
      k0,
      x?.code == 'sinsis'
        ? 'Ahí no veo ningún pentagrama entero. Marca el renglón de arriba abajo.'
        : ERL[x?.code] || 'No he podido leer ese pasaje. Marca un trozo más corto y nítido, o escríbelo a mano.'
    );
  }
}
// ---- pasaje en notas: lee, escribe y digita ----
const lim = s => {
  const o = [];
  let d = '/4';
  s = String(s)
    .replace(/♯/g, '#')
    .replace(/♭/g, 'b')
    .replace(/\b([A-G])(?=[#b]*\d)/g, m => m.toLowerCase());
  // si vienen las alturas que suenan y no las escritas, se suben una octava
  const al = (s.match(/[a-g](?:##|bb|#|b)?\d/g) || []).map(x => T.P(x)?.m).filter(Boolean);
  if (al.length && Math.min(...al) < 52 && Math.max(...al) < 84) s = s.replace(/([a-g](?:##|bb|#|b)?)(\d)/g, (_, a, b) => a + (+b + 1));
  s.split('|').forEach(b => {
    if (!b.trim()) return;
    const L = [];
    let tup = 0;
    b.trim()
      .split(/\s+/)
      .forEach(k => {
        if (k == '(3') {
          tup = (Date.now() % 1e6) + Math.floor(Math.random() * 1e6) + 1;
          return;
        }
        if (k == ')') {
          tup = 0;
          return;
        }
        const u = /\/(\d+)(\.?)/.exec(k);
        if (u) {
          if (![1, 2, 4, 8, 16, 32].includes(+u[1])) return;
          d = u[0];
        } else k = k.replace(/(~?)$/, d + '$1');
        try {
          const n = MN.parse(k)[0][0];
          if (!n) return;
          if (n.p) {
            n.p = [...new Set(n.p)]
              .filter(x => {
                const m = T.P(x)?.m;
                return m >= 52 && m <= 95;
              })
              .sort((a, b) => T.P(a).m - T.P(b).m)
              .slice(0, 6);
            if (!n.p.length) return;
          }
          n.tup = tup;
          n.b = (4 / n.d) * (2 - 2 ** -n.dt) * (tup ? 2 / 3 : 1);
          L.push(n);
        } catch (x) {}
      });
    if (L.length) o.push(L.slice(0, 40));
  });
  return o.slice(0, 10);
};
const ser = B =>
  B.map(b => {
    let t = 0,
      o = '';
    b.forEach(n => {
      if ((n.tup || 0) != t) {
        if (t) o += ') ';
        if (n.tup) o += '(3 ';
        t = n.tup || 0;
      }
      o += (n.p ? n.p.join('+') : 'r') + '/' + n.d + '.'.repeat(n.dt || 0) + (n.tie ? '~' : '') + ' ';
    });
    return (o + (t ? ')' : '')).trim();
  }).join(' | ');
/* Digitación: programación dinámica sobre cuerda, traste y posición de la mano.
   Cuesta cambiar de posición, estirar, repetir dedo y saltar de cuerda; lo que pesa cada cosa depende del estilo. */
const ESTI = [
  { n: 'Cómoda', d: 'Pocos saltos, cerca de la cejuela.', pos: 0.1, sh: 1, op: -0.1, hi: 0 },
  { n: 'Al aire', d: 'Aprovecha las cuerdas al aire: más resonancia.', pos: 0.42, sh: 0.8, op: -0.8, hi: 0 },
  { n: 'Cerrada', d: 'Sin cuerdas al aire: un solo color y vibrato.', pos: 0.02, sh: 1.1, op: 1.9, hi: 0.14 }
];
function formas(ps) {
  const M = ps.map(p => T.P(p).m - 12),
    o = [];
  const rec = (i, us, L) => {
    if (i == M.length) {
      const F = L.filter(x => x[1] > 0).map(x => x[1]);
      if (!F.length) return o.push({ L, ps: null, fi: L.map(() => 0), c: 0 });
      const mn = Math.min(...F),
        mx = Math.max(...F);
      if (mx - mn > (mn >= 7 ? 5 : 4)) return;
      for (let pos = Math.max(1, mx - 4); pos <= mn; pos++) {
        const fi = [],
          ya = {};
        let c = 0;
        L.map((x, j) => [x[1], x[0], j])
          .filter(x => x[0] > 0)
          .sort((a, b) => a[0] - b[0] || b[1] - a[1])
          .forEach(([f, s, j]) => {
            let d = Math.min(4, f - pos + 1);
            if (f - pos + 1 > 4) c += 2;
            if (ya[d] != null) {
              if (ya[d] == f && d == 1) c += 0.7;
              else {
                while (ya[d] != null && d < 4) d++;
                c += ya[d] != null ? 2.5 : 0.2;
              }
            }
            ya[d] = f;
            fi[j] = d;
          });
        L.forEach((x, j) => {
          if (!x[1]) fi[j] = 0;
        });
        c += F.length > 1 ? (mx - mn >= 4 ? 0.9 : mx - mn == 3 ? 0.25 : 0) : fi.some(z => z == 4) ? 0.18 : 0;
        o.push({ L, ps: pos, fi, c });
      }
      return;
    }
    for (let s = 6; s; s--) {
      if (us & (1 << s) || (i && L[i - 1][0] <= s)) continue;
      const f = M[i] - T.fm(s, 0);
      if (f >= 0 && f <= 16) rec(i + 1, us | (1 << s), [...L, [s, f]]);
    }
  };
  rec(0, 0, []);
  return o;
}
function digita(B, pf = 0, fix = {}) {
  const E = ESTI[pf] || ESTI[0],
    ev = [];
  B.flat().forEach((n, i) => {
    if (!n.p) return;
    n.p = n.p.slice().sort((a, b) => T.P(a).m - T.P(b).m);
    let f = formas(n.p);
    if (fix[i]) {
      const g = f.filter(x => x.L[x.L.length - 1][0] == fix[i]);
      if (g.length) f = g;
    }
    if (f.length) ev.push({ i, f, rap: n.d >= 16 ? 1.5 : 1 });
  });
  if (!ev.length) return {};
  ev.forEach((v, k) =>
    v.f.forEach(a => {
      const op = a.L.filter(x => !x[1]).length;
      a.b = a.c + op * E.op + (a.ps ? a.ps * E.pos + (a.ps > 9 ? 0.3 : 0) + Math.max(0, 7 - a.ps) * E.hi : 0);
      if (!k) {
        a.t = a.b;
        a.q = a.ps || 1;
        return;
      }
      a.t = 1e9;
      ev[k - 1].f.forEach(z => {
        const pz = z.q,
          pa = a.ps ?? pz,
          l = z.L[z.L.length - 1],
          m = a.L[a.L.length - 1],
          fl = z.fi[z.fi.length - 1],
          fm = a.fi[a.fi.length - 1],
          ds = Math.abs(l[0] - m[0]);
        let c = z.t + a.b + (pa != pz ? (0.7 + Math.abs(pa - pz) * 0.5) * E.sh * v.rap : 0);
        if (a.L.length == 1 && z.L.length == 1) {
          if (ds > 1) c += 0.25 * ds;
          if (fl && fl == fm) c += l[1] != m[1] ? (ds ? 1.1 : 0.9) : ds ? 0.5 : 0;
        }
        if (c < a.t) {
          a.t = c;
          a.q = pa;
          a.z = z;
        }
      });
    })
  );
  let a = ev[ev.length - 1].f.reduce((x, y) => (y.t < x.t ? y : x));
  const R = {};
  for (let k = ev.length - 1; k >= 0; k--) {
    R[ev[k].i] = { tab: a.L, lh: a.fi, ps: a.ps };
    a = a.z;
  }
  // mano derecha. Arpegio (cuerdas distintas seguidas): un dedo por cuerda. Línea: i-m alternos. Bajos: p
  const C = ev.map(v => R[v.i].tab.map(x => x[0])),
    tp = k => C[k][C[k].length - 1],
    por = {};
  for (let k = 0; k < ev.length;) {
    let j = k;
    while (j + 1 < ev.length && tp(j + 1) != tp(j)) j++;
    const D = [...new Set(C.slice(k, j + 1).flat())].sort((a, b) => b - a),
      ds = new Set(C.slice(k, j + 1).map((_, n) => tp(k + n))).size;
    if (ds > 2 || (ds == 2 && j - k > 3)) {
      let t = D.slice(-3);
      if (t.length > 2 && (t[0] > 4 || (t[0] == 4 && t[1] < 3))) t = t.slice(1);
      const m = {};
      t.forEach((q, n) => (m[q] = t.length > 2 ? 'ima'[n] : t.length > 1 ? 'im'[n] : 'm'));
      for (let n = k; n <= j; n++) por[n] = m;
    }
    k = j + 1;
  }
  let u = 'm',
    an = '';
  ev.forEach((v, k) => {
    const r = R[v.i],
      S = C[k],
      m = por[k],
      n = S.length;
    if (n > 1) {
      const ag = S[0] < 4,
        al = (ag ? { 2: 'im', 3: 'ima' } : { 2: S[1] == 1 ? 'pa' : 'pm', 3: 'pim' })[n] || 'pima';
      r.rh = S.map((s, j) => (!j && !ag ? 'p' : m?.[s] || al[j] || 'p'));
      if (new Set(r.rh).size < n) r.rh = S.map((_, j) => al[j] || 'p');
    } else if (m) r.rh = [m[S[0]] || 'p'];
    else {
      const s = S[0],
        lej = (C[k + 1] && tp(k + 1) <= s - 2) || (C[k - 1] && tp(k - 1) <= s - 2);
      r.rh = [s >= 4 && lej ? 'p' : u == 'i' ? 'm' : 'i'];
    }
    // nunca el mismo dedo dos veces seguidas en una nota suelta
    if (n < 2 && r.rh[0] != 'p' && r.rh[0] == an) r.rh = [an == 'i' ? 'm' : an == 'm' ? 'i' : 'm'];
    an = r.rh[n - 1];
    if (an == 'i' || an == 'm') u = an;
  });
  return R;
}
// dedos sobre la partitura: derecha arriba, izquierda debajo de la tablatura
const rotula = (R, q) =>
  R.hits.forEach(h => {
    const r = q(h.id);
    if (!r) return;
    const tx = (y, t, z, x) => Sc.text(R.svg, h.x, y, t, { 'font-size': z, 'font-weight': 900, 'text-anchor': 'middle', ...x }),
      d = (r.rh || []).slice().reverse(),
      V = { 'font-style': 'italic', fill: '#1F671C' };
    if (d.length > 2) tx(h.line * R.LH + 13, r.rh.join(''), 10.5, V);
    else d.forEach((t, j) => tx(h.line * R.LH + 13 + j * 11, t, 12, V));
    (r.lh || [])
      .slice()
      .reverse()
      .filter(Boolean)
      .forEach((t, j) => tx((h.line + 1) * R.LH - r.alto + j * 11, t, 11.5, { fill: '#1877C2' }));
  });
const DUR2 = [
  [2, 0],
  [4, 1],
  [4, 0],
  [8, 1],
  [8, 0],
  [16, 0]
];
function frag(e, p, q, pinta) {
  const F = q.fr;
  let sel = -1,
    gu = 1,
    tb;
  const B = lim(F.mn),
    N = () => B.flat(),
    guarda = () => {
      F.mn = ser(B);
      St.saveOb(p);
    };
  e.innerHTML = `<div class="sheet" id="pt"></div><p class="gf" id="av"></p><div id="ed"></div><div id="t2"></div>${seg(
    'pf',
    ESTI.map((x, i) => [i, x.n]),
    F.pf
  )}<p class="gf mid" id="pe"></p><div class="tg"><button class="chip on" id="gu">Guitarra guía</button></div>`;
  const draw = () => {
    const L = N(),
      R0 = digita(B, F.pf, F.fix || {}),
      big = (F.ts[0] * 4) / F.ts[1],
      alto = Math.max(1, ...Object.values(R0).map(r => r.lh.filter(Boolean).length)),
      dob = Object.values(R0).some(r => r.rh.length == 2);
    L.forEach((n, i) => {
      n.id = i;
      n.b = (4 / n.d) * (2 - 2 ** -(n.dt || 0)) * (n.tup ? 2 / 3 : 1);
      n.tab = R0[i]?.tab || null;
      n.col = i == sel ? '#1877C2' : null;
    });
    const mal = B.map((b, i) => (Math.abs(b.reduce((a, n) => a + n.b, 0) - big) > 0.02 ? i + 1 : 0)).filter(Boolean);
    $('#av', e).innerHTML = [
      F.duda ? esc(F.duda) : '',
      mal.length && mal.length < B.length
        ? `Revisa ${mal.length == 1 ? 'el compás ' + mal[0] : 'los compases ' + lista(mal.map(String))}: no ${mal.length == 1 ? 'cuadra' : 'cuadran'} con ${F.ts.join('/')}.`
        : '',
      sel < 0 ? 'Toca una nota para corregirla o cambiarla de cuerda.' : ''
    ]
      .filter(Boolean)
      .join(' ');
    $('#pe', e).textContent = ESTI[F.pf].d;
    const bars = B.map(b => b.map(n => ({ ...n }))),
      R = Sc.engrave(
        $('#pt', e),
        { staves: [{ clef: 'treble', oct: 1, voices: [bars], tab: bars }], key: ARM[F.arm] || 'C', ts: F.ts, n: bars.length, open: 1 },
        { scale: 0.84, nums: 1, top: dob ? 22 : 12, gap: 9 + alto * 11 }
      );
    if (R.svg) rotula(R, i => R0[i] && { ...R0[i], alto: alto * 11 - 4 });
    const bp = tb?.bpm || q.bpm || 60;
    tb = tbar($('#t2', e), {
      bpm: bp,
      change: b => {
        q.bpm = b;
        St.saveOb(p);
        pinta();
      },
      play: (b, h) =>
        Au.play({
          gen: () => {
            const v = MN.events(B, { shift: -12, v: 0.8 });
            v.ev.forEach(z => (z.mute = !gu));
            return { ev: v.ev, len: Math.max(1, Math.ceil(v.len - 0.01)) };
          },
          bpm: b,
          beats: big,
          count: Math.ceil(big),
          click: 0.45,
          loops: 0,
          ...h,
          onBeat: k => tb.beat(k, Math.max(2, Math.round(big))),
          onEv: (v, x) => v.ix.forEach(z => Sc.on(R, z, x))
        })
    });
    api.t = tb;
    if (R.svg)
      $('#pt', e).onclick = x => {
        const r = R.svg.getBoundingClientRect(),
          X = (x.clientX - r.left) / R.scale,
          Y = (x.clientY - r.top) / R.scale;
        let b = null,
          bd = 1e9;
        R.hits.forEach(h => {
          const d = Math.hypot(h.x - X, (h.line * R.LH + R.LH * 0.4 - Y) * 0.25);
          if (d < bd) {
            bd = d;
            b = h;
          }
        });
        sel = b && bd < 26 && sel != b.id ? b.id : -1;
        draw();
        suena1();
      };
    teclas(L, R0);
  };
  const suena1 = () => {
    const n = N()[sel];
    if (n?.p)
      Au.one(
        n.p.map(z => T.P(z).m - 12),
        'gtr',
        0.8,
        0,
        0.6
      );
  };
  const teclas = (L, R0) => {
    const n = L[sel],
      o = $('#ed', e);
    if (!n) {
      o.innerHTML = '';
      return;
    }
    o.innerHTML = `<div class="grp edn"><div class="pad"><div class="kr"><button data-x="-1">−½</button><button data-x="1">+½</button><button data-x="-12">−8ª</button><button data-x="12">+8ª</button><button data-x="s">${n.p ? 'Silencio' : 'Nota'}</button><button data-x="n" aria-label="Insertar otra">${ico.mete}</button><button data-x="b" aria-label="Borrar">${ico.borra}</button></div><div class="kr">${DUR2.map(([d, t], k) => `<button data-u="${k}" class="${n.d == d && (n.dt || 0) == t ? 'on' : ''}">${figu(d, t)}</button>`).join('')}</div>${n.p && R0[sel] ? `<div class="kr">${[1, 2, 3, 4, 5, 6].map(s => `<button data-s="${s}" class="${R0[sel].tab[R0[sel].tab.length - 1][0] == s ? 'on' : ''}" ${formas(n.p).some(f => f.L[f.L.length - 1][0] == s) ? '' : 'disabled'}>${s}ª</button>`).join('')}</div>` : ''}</div></div>`;
    $$('[data-x]', o).forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.x,
            f = F.fix || (F.fix = {}),
            c = B.find(z => z.includes(n)),
            i = c.indexOf(n);
          if (k == 'b') {
            if (L.length < 2) return;
            c.splice(i, 1);
            if (!c.length) B.splice(B.indexOf(c), 1);
            F.fix = {};
            sel = -1;
          } else if (k == 'n') {
            c.splice(i + 1, 0, { ...n, tie: false });
            F.fix = {};
            sel++;
          } else if (k == 's') {
            n.p = n.p ? null : ['b4'];
            n.tie = false;
            delete f[sel];
          } else if (n.p) {
            const v = n.p.map(z => {
              const a = T.P(z),
                m = a.m + +k;
              return m < 52 || m > 95
                ? null
                : Math.abs(+k) == 12
                  ? T.pstr({ ...a, o: a.o + Math.sign(+k) })
                  : T.written({ n: T.note((F.arm < 0 ? T.FL : T.SHN)[m % 12]), m: m - 12 });
            });
            if (v.every(Boolean)) n.p = v;
            delete f[sel];
          }
          guarda();
          draw();
          suena1();
        })
    );
    $$('[data-u]', o).forEach(
      b =>
        (b.onclick = () => {
          const [d, t] = DUR2[b.dataset.u];
          n.d = d;
          n.dt = t;
          guarda();
          draw();
        })
    );
    $$('[data-s]', o).forEach(
      b =>
        (b.onclick = () => {
          F.fix = { ...(F.fix || {}), [sel]: +b.dataset.s };
          guarda();
          draw();
        })
    );
  };
  const api = {
    t: null,
    get bpm() {
      return api.t.bpm;
    },
    set bpm(v) {
      api.t.bpm = v;
    },
    get on() {
      return api.t.on;
    },
    stop() {
      api.t.stop();
    },
    start() {
      api.t.start();
    }
  };
  draw();
  bindSeg(e, 'pf', v => {
    const o = tb.on;
    tb.stop();
    F.pf = +v;
    F.fix = {};
    guarda();
    draw();
    if (o) tb.start();
  });
  $('#gu', e).onclick = x => {
    gu ^= 1;
    x.target.classList.toggle('on', !!gu);
    if (tb.on) {
      tb.stop();
      tb.start();
    }
  };
  return api;
}
// figuras dibujadas, sin depender de la tipografía del móvil
const figu = (d, t) =>
  `<svg viewBox="0 0 26 32" aria-hidden="true"><ellipse cx="9" cy="25" rx="5.6" ry="4.2" transform="rotate(-18 9 25)" ${d < 4 ? 'fill="none" stroke="currentColor" stroke-width="2.4"' : 'fill="currentColor"'}/><path d="M14 24V4" stroke="currentColor" stroke-width="2.2"/>${d > 4 ? '<path d="M14 4c1 5 7 5 6 12-1-4-4-5-6-5z" fill="currentColor"/>' : ''}${d > 8 ? '<path d="M14 11c1 5 7 5 6 12-1-4-4-5-6-5z" fill="currentColor"/>' : ''}${t ? '<circle cx="20" cy="25" r="2.2" fill="currentColor"/>' : ''}</svg>`;
