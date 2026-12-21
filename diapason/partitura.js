/* ===== PARTITURA: grabado con VexFlow, canto llano, diapasón y diagramas ===== */
const Sc = (() => {
  const NS = 'http://www.w3.org/2000/svg',
    VF = () => window.Vex && window.Vex.Flow;
  const DUR = { 1: 'w', 2: 'h', 4: 'q', 8: '8', 16: '16', 32: '32' };
  const el = (svg, n, a, t) => {
    const e = document.createElementNS(NS, n);
    for (const k in a) e.setAttribute(k, a[k]);
    if (t != null) e.textContent = t;
    svg.appendChild(e);
    return e;
  };
  const text = (svg, x, y, t, a = {}) =>
    el(svg, 'text', { x, y, 'font-family': 'Helvetica Neue,Helvetica,Arial,sans-serif', 'font-size': 11, fill: '#222', ...a }, t);
  const ctx2 = (() => {
    let c;
    return () => c || (c = document.createElement('canvas').getContext('2d'));
  })();
  const tw = (t, s, b) => {
    const c = ctx2();
    c.font = `${b ? 'bold ' : ''}${s}px Helvetica,Arial`;
    return c.measureText(t).width;
  };
  // Cifrado sobre el pentagrama
  function chord(svg, x, y, c, st, z = 15) {
    const k = T.csym(c, st),
      g = el(svg, 'text', {
        x,
        y,
        'font-family': 'Helvetica Neue,Helvetica,Arial,sans-serif',
        'font-weight': 'bold',
        'font-size': z,
        fill: '#111',
        class: 'cs'
      });
    const a = document.createElementNS(NS, 'tspan');
    a.textContent = k.r + k.h;
    g.appendChild(a);
    let w = tw(k.r + k.h, z, 1);
    if (k.t) {
      const b = document.createElementNS(NS, 'tspan');
      b.setAttribute('font-size', z * 0.68);
      b.setAttribute('dy', -z * 0.34);
      b.textContent = k.t;
      g.appendChild(b);
      w += tw(k.t, z * 0.68, 1);
    }
    if (k.b) {
      const b = document.createElementNS(NS, 'tspan');
      b.setAttribute('font-size', z * 0.85);
      if (k.t) b.setAttribute('dy', z * 0.34);
      b.textContent = '/' + k.b;
      g.appendChild(b);
      w += tw('/' + k.b, z * 0.85, 1);
    }
    return w;
  }
  const cw = (c, st, z = 15) => {
    const k = T.csym(c, st);
    return tw(k.r + k.h, z, 1) + (k.t ? tw(k.t, z * 0.68, 1) : 0) + (k.b ? tw('/' + k.b, z * 0.85, 1) : 0) + 5;
  };
  const wOf = b => {
    const s = getComputedStyle(b);
    return (b.clientWidth || 340) - parseFloat(s.paddingLeft || 0) - parseFloat(s.paddingRight || 0);
  };
  const key = p => {
    const q = T.P(p);
    return T.LET[q.s].toLowerCase() + ['bb', 'b', '', '#', '##'][q.a + 2] + '/' + q.o;
  };
  /* d: {staves:[{clef,voices:[[bar][nota]],tab:bars,stem}], key, ts:[4,4], n, chords:[[{t,s}]], marks:{i:'A'}, rep:{s:[],e:[]}, lyr}
   nota: {p:['c4',…]|null, d, dt, tie, tup, l, f(dedo), id}  ·  devuelve {map:id→[nodos], hits, w, h} */
  function engrave(box, d, o = {}) {
    const F = VF();
    box.textContent = '';
    if (!F) {
      box.innerHTML =
        '<p class="dim">' +
        (window.vfErr ? 'No he podido abrir la partitura. Cierra la app y vuelve a entrar.' : 'Cargando la partitura…') +
        '</p>';
      return { map: {}, hits: [] };
    }
    F.setMusicFont(...(o.font == 'jazz' ? ['Petaluma', 'Gonville', 'Custom'] : ['Bravura', 'Gonville', 'Custom']));
    const z = o.scale || 0.82,
      W = Math.max(250, o.width || wOf(box)) / z,
      st = o.cif || 0,
      n = d.n,
      map = {},
      hits = [];
    const spec = d.key || 'C',
      fi = Math.abs(T.FIF[spec] || 0),
      [num, den] = d.ts || [4, 4],
      big = (num * 4) / den;
    const tabs = d.staves.some(s => s.tab),
      nS = d.staves.length;
    // 1. construir compases
    const bars = [];
    for (let b = 0; b < n; b++) {
      const row = d.staves.map((s, si) => {
        const multi = s.voices.length > 1;
        const vs = s.voices.map((v, vi) => {
          const src = v[b] || [];
          const list = src.map(m => {
            let x;
            const du = DUR[m.d];
            if (m.ghost) x = new F.GhostNote({ duration: du, dots: m.dt || 0 });
            else {
              const a = {
                keys: m.p
                  ? m.p.map(key)
                  : [s.clef == 'bass' ? (multi ? (vi ? 'a/2' : 'f/3') : 'd/3') : multi ? (vi ? 'c/4' : 'f/5') : 'b/4'],
                duration: du + (m.p ? '' : 'r'),
                clef: s.clef || 'treble',
                dots: m.dt || 0
              };
              if (m.slash) {
                a.keys = ['b/4'];
                a.duration = du + 's';
              }
              if (multi && m.p) a.stem_direction = vi ? -1 : 1;
              else if (s.stem) a.stem_direction = s.stem;
              else a.auto_stem = true;
              x = new F.StaveNote(a);
              if (m.dt) for (let q = 0; q < m.dt; q++) F.Dot.buildAndAttach([x], { all: true });
              if (m.f != null && m.f !== '') x.addModifier(new F.FretHandFinger(String(m.f)).setPosition(F.Modifier.Position.ABOVE), 0);
              if (m.nostem) x.setStemStyle({ strokeStyle: 'none', fillStyle: 'none' });
              if (m.kc) m.kc.forEach((c, q) => c && x.setKeyStyle(q, { fillStyle: c, strokeStyle: c }));
              if (m.gr && m.p) {
                const g = new F.GraceNoteGroup(
                  m.gr.map(
                    z =>
                      new F.GraceNote({
                        keys: [key(z.p)],
                        duration: m.gr.length > 1 ? '16' : '8',
                        slash: m.gr.length < 2,
                        clef: s.clef || 'treble',
                        stem_direction: 1
                      })
                  ),
                  m.p.length < 2
                );
                m._g = g;
                if (m.gr.length > 1) g.beamNotes();
                x.addModifier(g, 0);
              }
              if (m.col) x.setStyle({ fillStyle: m.col, strokeStyle: m.col });
            }
            m._n = x;
            return x;
          });
          const tg = {};
          src.forEach((m, i) => {
            if (m.tup) (tg[m.tup] = tg[m.tup] || []).push(list[i]);
          });
          const tups = Object.values(tg).map(
            g =>
              new F.Tuplet(g, {
                num_notes: 3,
                notes_occupied: 2,
                ratioed: false,
                ...(d.chords || o.top ? { location: F.Tuplet.LOCATION_BOTTOM } : {})
              })
          );
          const nb = list.filter((x, i) => !src[i].ghost && !src[i].nostem);
          const beams = F.Beam.generateBeams(nb, {
            groups: den == 8 ? [new F.Fraction(3, 8)] : o.beam ? [new F.Fraction(o.beam, 8)] : F.Beam.getDefaultBeamGroups(num + '/' + den),
            ...(multi ? { stem_direction: vi ? -1 : 1 } : {})
          });
          if (d.chords || o.top) tups.forEach(t => t.setTupletLocation(F.Tuplet.LOCATION_BOTTOM));
          list.forEach((x, i) => {
            const m = src[i];
            if (m.ac || m.st)
              x.addModifier(
                new F.Articulation(m.ac ? 'a>' : 'a.').setPosition(
                  x.getStemDirection() > 0 && m.d > 1 ? F.Modifier.Position.BELOW : F.Modifier.Position.ABOVE
                ),
                0
              );
          });
          const voice = new F.Voice({ num_beats: big, beat_value: 4 }).setMode(F.Voice.Mode.SOFT).addTickables(list);
          return { voice, list, tups, beams, src };
        });
        let tab = null;
        if (s.tab) {
          const src = s.tab[b] || [];
          const list = src.map((m, i) => {
            if (!m.tab) return new F.GhostNote({ duration: DUR[m.d], dots: m.dt || 0 });
            const x = new F.TabNote({ positions: m.tab.map(([s, f]) => ({ str: s, fret: f })), duration: DUR[m.d], dots: 0 });
            for (let q = 0; q < (m.dt || 0); q++) x.applyTickMultiplier?.(1, 1);
            m._t = x;
            return x;
          });
          // mismas duraciones reales que la voz
          const ref = vs[0];
          list.forEach((x, i) => {
            const r = ref.list[i];
            if (r && x.getTicks && !x.getTicks().equals(r.getTicks())) {
              x.setIntrinsicTicks?.(r.getIntrinsicTicks());
              const a = r.getTicks(),
                c = x.getTicks();
              if (!a.equals(c)) x.applyTickMultiplier(a.numerator * c.denominator, a.denominator * c.numerator);
            }
          });
          tab = { voice: new F.Voice({ num_beats: big, beat_value: 4 }).setMode(F.Voice.Mode.SOFT).addTickables(list), list, src };
        }
        const all = vs.map(v => v.voice);
        if (all.length) F.Accidental.applyAccidentals(all, spec);
        return { vs, tab };
      });
      const fm = new F.Formatter();
      let V = [];
      row.forEach(r => {
        const a = r.vs.map(v => v.voice);
        if (a.length) fm.joinVoices(a);
        V.push(...a);
        if (r.tab) {
          fm.joinVoices([r.tab.voice]);
          V.push(r.tab.voice);
        }
      });
      let mw = 40;
      try {
        mw = fm.preCalculateMinTotalWidth(V);
      } catch (e) {}
      const ch = (d.chords && d.chords[b]) || [];
      const nn = Math.max(1, ...row.map(r => Math.max(0, ...r.vs.map(v => v.list.length))));
      let lw = 0;
      row.forEach(r =>
        r.vs.forEach(v =>
          v.src.forEach(m => {
            if (m.l) lw += tw(m.l, 12) + 7;
          })
        )
      );
      const cwid = ch.reduce(
        (s, c, i) => Math.max(s, (cw(c.s, st) * big) / ((ch[i + 1] ? ch[i + 1].t : big) - c.t)),
        ch.reduce((s, c) => s + cw(c.s, st), 0)
      );
      const dw =
        Math.max(
          ...row.map(r =>
            Math.max(
              0,
              ...r.vs.map(v =>
                v.src.reduce((s, m) => s + ({ 1: 46, 2: 36, 4: 27, 8: 20, 16: 16 }[m.d] || 18) * (m.tup ? 0.8 : 1) * (m.ghost ? 0.6 : 1), 0)
              )
            )
          )
        ) + 14;
      bars.push({ row, fm, V, ch, w: Math.max(mw * 1.18 + 16 + nn * 2.5, dw, cwid + 16, lw + 14, o.minBar || 58) });
    }
    // 2. repartir en sistemas
    const hw = f => {
        const s = new F.Stave(0, 0, 400);
        if (d.staves[0].clef) s.addClef(d.staves[0].clef);
        if (fi) s.addKeySignature(spec);
        if (f && d.ts && !o.nots) s.addTimeSignature(den == 2 && num == 2 ? 'C|' : num + '/' + den);
        return Math.max(12, s.getNoteStartX() - 8);
      },
      h1 = hw(1),
      h2 = hw(0),
      head = first => (first ? h1 : h2);
    const lines = [];
    let cur = null;
    bars.forEach((b, i) => {
      const h = cur ? 0 : head(i == 0);
      if (!cur || cur.w + b.w > W - 12 - (nS > 1 ? 10 : 0) || (o.perLine && cur.ix.length >= o.perLine)) {
        cur = { ix: [], w: head(i == 0) };
        lines.push(cur);
      }
      cur.ix.push(i);
      cur.w += b.w;
    });
    // 3. altura de cada pentagrama según el ámbito
    const ext = d.staves.map((s, si) => {
      let hi = 0,
        lo = 0;
      bars.forEach(b =>
        b.row[si].vs.forEach((v, vi) => {
          const tn = new Set(v.tups.flatMap(t => t.notes || t.getNotes()));
          v.list.forEach((x, i) => {
            const m = v.src[i];
            if (m.p && !m.ghost) {
              const ls = x.getKeyProps().map(k => k.line - 1),
                mx = Math.max(...ls),
                mn = Math.min(...ls),
                up = x.getStemDirection() > 0 && m.d > 1 && !m.nostem,
                dn = x.getStemDirection() < 0 && m.d > 1 && !m.nostem;
              hi = Math.max(hi, mx * 10 - 40 + (up ? 0 : 5), up ? mx * 10 - 5 : 0);
              lo = Math.max(lo, -mn * 10 + 5, dn ? 35 - mn * 10 : 0);
              if (m.ac || m.st) {
                if (up) lo = Math.max(lo, -mn * 10 + 18, 16);
                else hi = Math.max(hi, mx * 10 - 24, 14);
              }
              if (m.lg || v.src[i - 1]?.lg) hi = Math.max(hi, mx * 10 - 28);
              if (m.gr) hi = Math.max(hi, mx * 10 - 6);
              if (tn.has(x)) lo = Math.max(lo, (dn ? 35 - mn * 10 : -mn * 10 + 6) + 26);
            }
          });
        })
      );
      return { hi: Math.max(0, hi), lo: Math.max(0, lo), tab: !!s.tab };
    });
    const hasCh = !!d.chords,
      hasL = d.staves.some(s => s.voices.some(v => v.some(b => b.some(m => m.l)))),
      hasM = d.marks || d.volta;
    const topPad = (hasCh ? 24 : 10) + (hasM ? 16 : 0) + (o.top || 0);
    const yoff = [];
    let acc = topPad + ext[0].hi;
    d.staves.forEach((s, si) => {
      yoff.push(acc);
      acc += 40 + Math.max(si < nS - 1 ? 16 : 10, ext[si].lo + 8) + (hasL && (si == 0 || o.lyrAll) ? 17 : 0);
      if (ext[si].tab) {
        acc += 18;
        ext[si].ty = acc;
        acc += 72;
      }
      if (si < nS - 1) acc += ext[si + 1].hi + (nS > 1 ? 8 : 0);
    });
    const LH = acc + (o.gap ?? 6);
    const r = new F.Renderer(box, F.Renderer.Backends.SVG),
      H = lines.length * LH + 8;
    r.resize(W * z, H * z);
    const c = r.getContext();
    c.scale(z, z);
    const svg = c.svg;
    svg.style.display = 'block';
    const ties = [],
      gh = {},
      arcos = [],
      slu = {},
      arco = (a, b) => {
        const x1 = a.getAbsoluteX() + 9,
          y1 = Math.min(...a.getYs()) - 6,
          x2 = b.getAbsoluteX() + 5,
          y2 = Math.min(...b.getYs()) - 7,
          mx = (x1 + x2) / 2,
          my = Math.min(y1, y2) - 7;
        el(svg, 'path', { d: `M${x1} ${y1}Q${mx} ${my - 1.4} ${x2} ${y2}Q${mx} ${my + 1.4} ${x1} ${y1}z`, fill: '#222' });
      };
    let carry = {};
    lines.forEach((L, li) => {
      const y0 = li * LH + 4,
        x0 = nS > 1 ? 14 : 2,
        avail = W - x0 - 4,
        last = li == lines.length - 1;
      const nat = L.w,
        hd = head(li == 0);
      let k = (avail - hd) / (nat - hd);
      if (last && k > 1.45 && !o.fill) k = Math.min(k, 1.35);
      let x = x0;
      const row0 = [];
      L.ix.forEach((bi, q) => {
        const B = bars[bi],
          w = B.w * k + (q == 0 ? hd : 0);
        const sts = d.staves.map((s, si) => {
          const y = y0 + yoff[si] - 40;
          const sv = new F.Stave(x, y, w, { left_bar: q == 0 && nS > 1 });
          if (q == 0) {
            if (s.clef) sv.addClef(s.clef, 'default', s.oct ? '8vb' : undefined);
            if (fi) sv.addKeySignature(spec);
            if (li == 0 && d.ts && !o.nots) sv.addTimeSignature(den == 2 && num == 2 ? 'C|' : num + '/' + den);
          }
          if (d.rep?.s?.includes(bi)) sv.setBegBarType(F.Barline.type.REPEAT_BEGIN);
          if (d.rep?.e?.includes(bi)) sv.setEndBarType(F.Barline.type.REPEAT_END);
          else if (bi == n - 1) sv.setEndBarType(d.open ? F.Barline.type.SINGLE : F.Barline.type.END);
          else if (d.dbl?.includes(bi)) sv.setEndBarType(F.Barline.type.DOUBLE);
          if (d.volta && d.volta[bi] && si == 0) sv.setVoltaType(d.volta[bi][1], d.volta[bi][0], -2);
          if (s.lines === 1) sv.setConfigForLines([0, 1, 2, 3, 4].map(i => ({ visible: i == 2 })));
          sv.setContext(c);
          return sv;
        });
        const tbs = d.staves.map((s, si) => {
          if (!s.tab) return null;
          const t = new F.TabStave(x, y0 + ext[si].ty - 44, w, { spacing_between_lines_px: 11, left_bar: false });
          if (q == 0) t.addClef('tab');
          t.setContext(c);
          return t;
        });
        const all = [...sts, ...tbs.filter(Boolean)];
        const nx = Math.max(...all.map(s => s.getNoteStartX()));
        all.forEach(s => s.setNoteStartX(nx));
        all.forEach(s => s.draw());
        if (q == 0 && nS > 1) {
          const a = sts[0],
            b = sts[nS - 1];
          const t = F.StaveConnector.type;
          new F.StaveConnector(a, b)
            .setType(o.brace === 0 ? t.BRACKET : t.BRACKET)
            .setContext(c)
            .draw();
          new F.StaveConnector(a, b).setType(t.SINGLE_LEFT).setContext(c).draw();
        }
        if (nS > 1)
          new F.StaveConnector(sts[0], sts[nS - 1])
            .setType(bi == n - 1 && !d.open ? F.StaveConnector.type.BOLD_DOUBLE_RIGHT : F.StaveConnector.type.SINGLE_RIGHT)
            .setContext(c)
            .draw();
        try {
          B.fm.format(B.V, Math.max(20, x + w - nx - 12));
        } catch (e) {
          console.error(e);
        }
        B.row.forEach((rw, si) => {
          rw.vs.forEach((v, vi) => {
            v.voice.draw(c, sts[si]);
            v.beams.forEach(b => b.setContext(c).draw());
            v.tups.forEach(t => t.setContext(c).draw());
            v.src.forEach((m, i) => {
              const x1 = v.list[i];
              if (m.ghost) {
                const g = gh[m.cv ?? si + '.' + vi];
                if (!g) gh[m.cv ?? si + '.' + vi] = { x: i ? x1.getAbsoluteX() : nx + 2, y: y0 + yoff[si], bar: bi };
                return;
              }
              const e = x1.getSVGElement?.();
              if (m.id != null) {
                (map[m.id] = map[m.id] || []).push(e);
              }
              if (m._g && m.p.length > 1) {
                const gn = m._g.getGraceNotes()[0];
                if (gn) arco(gn, x1);
              }
              const nb = x1.getAbsoluteX();
              const ys = m.p ? x1.getYs() : [sts[si].getYForLine(2)];
              hits.push({ id: m.id, x: nb + 6, y: ys[0], ys: [...ys], v: m.v, bar: bi, line: li, m });
              if (m.lg && !slu[si + '.' + vi]) slu[si + '.' + vi] = x1;
              else if (!m.lg && slu[si + '.' + vi]) {
                arcos.push([slu[si + '.' + vi], x1]);
                slu[si + '.' + vi] = null;
              }
              if (m.l) {
                const yl = y0 + yoff[si] + 40 + Math.max(16, ext[si].lo + 13);
                text(svg, nb + 6, yl, m.l, { 'text-anchor': 'middle', 'font-size': 12, 'font-family': 'Times New Roman,Times,serif' });
              }
              const ck = si + '.' + vi;
              if (carry[ck]) {
                const a = carry[ck];
                if (a.li == li) ties.push([a.n, x1, m.p.length]);
                else {
                  ties.push([a.n, null, m.p.length]);
                  ties.push([null, x1, m.p.length]);
                }
                carry[ck] = null;
              }
              if (m.tie && m.p) carry[ck] = { n: x1, li };
            });
          });
          if (rw.tab) {
            rw.tab.voice.draw(c, tbs[si]);
            rw.tab.src.forEach((m, i) => {
              if (m.id != null && m._t) (map[m.id] = map[m.id] || []).push(rw.tab.list[i].getSVGElement?.());
              if (m.gr && m._t) {
                const x0 = rw.tab.list[i].getAbsoluteX(),
                  n = m.gr.length;
                m.gr.forEach((z, q) => {
                  const gx = x0 - (n - q) * 8 - 5,
                    gy = tbs[si].getYForLine(z.tab[0] - 1);
                  el(svg, 'rect', { x: gx - 3.6, y: gy - 5, width: 7.2, height: 10, fill: '#fff', stroke: 'none' });
                  text(svg, gx, gy + 3.2, z.tab[1], { 'font-size': 9, 'text-anchor': 'middle' });
                });
              }
            });
          }
        });
        if (hasCh) {
          const yc = y0 + yoff[0] - ext[0].hi - 11;
          const usable = x + w - nx;
          let le = -99;
          B.ch.forEach((ch, i) => {
            let cx = nx + usable * (ch.t / big) * 0.97;
            const f = B.row[0].vs[0];
            if (f) {
              let t = 0;
              for (let j = 0; j < f.src.length; j++) {
                if (Math.abs(t - ch.t) < 0.01 && !f.src[j].ghost) {
                  cx = f.list[j].getAbsoluteX();
                  break;
                }
                t += f.src[j].b ?? 4 / f.src[j].d;
              }
            }
            if (i == 0) cx = Math.min(cx, nx + 4);
            cx = Math.max(cx, le + 4);
            le = cx + chord(svg, cx, yc, ch.s, st);
          });
        }
        if (d.marks && d.marks[bi]) {
          const yy = y0 + 12;
          const t = d.marks[bi];
          if (t.length < 3) {
            el(svg, 'rect', { x: x + 1, y: yy - 12, width: tw(t, 12, 1) + 8, height: 15, fill: '#111' });
            text(svg, x + 5, yy, t, { 'font-weight': 'bold', 'font-size': 12, fill: '#fff' });
          } else text(svg, x + 2, yy - 1, t, { 'font-style': 'italic', 'font-size': 12 });
        }
        if (o.nums && q == 0 && bi) text(svg, x + (nS > 1 ? -10 : 0), y0 + yoff[0] - 5, String(bi + 1), { 'font-size': 9, fill: '#777' });
        if (o.bad && o.bad[bi])
          el(svg, 'rect', { x: x + 2, y: y0 + yoff[0] - 8, width: w - 4, height: LH - yoff[0], fill: '#c0392b', 'fill-opacity': 0.07 });
        x += w;
      });
    });
    ties.forEach(([a, b, k]) => {
      const ix = [...Array(k).keys()];
      try {
        new F.StaveTie({ first_note: a || undefined, last_note: b || undefined, first_indices: ix, last_indices: ix }).setContext(c).draw();
      } catch (e) {}
    });
    arcos.forEach(([a, b]) => {
      try {
        if (a.getYs().length > 1 || b.getYs().length > 1) {
          arco(a, b);
          return;
        }
        new F.Curve(a, b, {
          thickness: 1.6,
          y_shift: 8,
          cps: [
            { x: 0, y: 9 },
            { x: 0, y: 9 }
          ]
        })
          .setContext(c)
          .draw();
      } catch (e) {}
    });
    return { map, hits, svg, scale: z, W, H, LH, gh };
  }
  const on = (R, id, v) => (R.map[id] || []).forEach(e => e && e.classList.toggle('on', !!v));

  // --- Melodía o ejercicio desde mini-notación ---
  function melody(box, s, o = {}) {
    let bars = typeof s.m == 'string' ? MN.parse(s.m) : s.m;
    let iv = o.iv;
    if (iv) bars = bars.map(b => b.map(n => (n.p ? { ...n, p: n.p.map(p => T.pstr(T.trP(T.P(p), iv))) } : n)));
    let id = 0;
    const B = bars.map(b => b.map(n => ({ ...n, id: id++ })));
    const chords = s.ch ? (typeof s.ch == 'string' ? Band.prog(s.ch, s.ts?.[0] || 4) : s.ch) : null;
    const pu = s.pu ? 1 : 0;
    const pr = chords ? (iv ? Band.trProg(chords, iv) : chords) : null;
    const st = { clef: s.clef || 'treble', oct: s.oct, voices: [B] };
    if (o.tab) st.tab = fingers(B);
    const d = {
      staves: [st],
      key: iv ? T.nstr(T.simp(T.trN(T.note(s.k || 'C'), iv))) : s.k || 'C',
      ts: s.ts || [4, 4],
      n: B.length,
      chords: pr ? (pu ? [[], ...pr] : pr).slice(0, B.length) : null,
      marks: s.marks,
      rep: s.rep,
      volta: s.volta,
      dbl: s.dbl
    };
    if (d.key && !(d.key in T.FIF)) d.key = 'C';
    return Object.assign(engrave(box, d, o), { bars: B, chords: pr });
  }
  // Digitación automática para guitarra: programación dinámica (escrito = suena 8ª abajo)
  function fingers(B, pref = 5) {
    const fl = B.flat().filter(n => n.p);
    const opt = fl.map(n => {
      const ms = n.p.map(p => T.P(p).m - 12);
      if (ms.length > 1)
        return [
          {
            t: ms.map(m => {
              for (let s = 1; s < 7; s++) {
                const f = m - T.TUN[s];
                if (f >= 0 && f <= 4) return [s, f];
              }
              return [1, Math.max(0, m - 64)];
            }),
            f: 2
          }
        ];
      const L = [];
      for (let s = 1; s <= 6; s++) {
        const f = ms[0] - T.TUN[s];
        if (f >= 0 && f <= 14) L.push({ t: [[s, f]], f });
      }
      return L.length ? L : [{ t: [[6, 0]], f: 0, bad: 1 }];
    });
    let C = [opt[0]?.map(a => ({ c: Math.abs(a.f - pref) * 0.4, p: -1 }))];
    for (let i = 1; i < opt.length; i++)
      C.push(
        opt[i].map(a => {
          let b = 1e9,
            p = 0;
          opt[i - 1].forEach((q, j) => {
            const jump = a.f && q.f ? Math.max(0, Math.abs(a.f - q.f) - 3) * 2.2 + Math.abs(a.f - q.f) * 0.25 : 0.8;
            const c = C[i - 1][j].c + jump + Math.abs(a.t[0][0] - q.t[0][0]) * 0.35 + Math.abs(a.f - pref) * 0.22;
            if (c < b) {
              b = c;
              p = j;
            }
          });
          return { c: b, p };
        })
      );
    if (opt.length) {
      let j = C[C.length - 1].reduce((b, x, i, a) => (x.c < a[b].c ? i : b), 0);
      for (let i = opt.length - 1; i >= 0; i--) {
        fl[i].tab = opt[i][j].t;
        j = C[i][j].p;
      }
    }
    return B;
  }

  // --- Canto llano en notación moderna sin plicas. syl: [{s:'A',p:['d4'],dot}|{bar:','|';'|':'|'::'}] ---
  function chant(box, syl, o = {}) {
    const F = VF();
    box.textContent = '';
    if (!F) {
      box.innerHTML =
        '<p class="dim">' +
        (window.vfErr ? 'No he podido abrir la partitura. Cierra la app y vuelve a entrar.' : 'Cargando la partitura…') +
        '</p>';
      return { map: {}, hits: [] };
    }
    F.setMusicFont('Bravura', 'Gonville', 'Custom');
    const z = o.scale || 0.9,
      W = Math.max(250, o.width || wOf(box)) / z;
    const flat = o.flat,
      map = {},
      hits = [];
    const L0 = o.clef == 'bass' ? 18 : 30; // índice diatónico de la 1ª línea (mi4 / sol2)
    const yP = p => {
      const q = T.P(p);
      return q.s + 7 * q.o - L0;
    };
    let all = syl
      .flatMap(s => s.p || [])
      .filter(Boolean)
      .map(yP);
    const hi = Math.max(8, ...all),
      lo = Math.min(0, ...all);
    const top = 18 + (hi - 8) * 5,
      LH = top + 40 + -lo * 5 + (o.nolyr ? 22 : 38);
    const head = 44 + (flat ? 10 : 0);
    const rows = [[]];
    let x = head;
    const it = [];
    let id = 0;
    syl.forEach((s, i) => {
      if (s.bar) {
        it.push({ b: s.bar, w: s.bar == '::' ? 22 : s.bar == ',' ? 14 : 20, i });
        return;
      }
      const ns = s.p.map((p, k) => ({
        p,
        id: s.ids ? s.ids[k] : id++,
        dot: s.dots ? s.dots[k] : s.dot && k == s.p.length - 1,
        col: s.cols ? s.cols[k] : null
      }));
      const nw = ns.reduce((a, n) => a + 14 + (n.dot ? 6 : 0) + (T.P(n.p || 'c4').a && !(flat && /^bb/.test(n.p || '')) ? 10 : 0), 0);
      it.push({ s: s.s || '', ns, w: Math.max(nw + 9, tw(s.s || '', 13) + 9), i, sp: s.sp, v: s.v });
    });
    it.forEach((e, i) => {
      if (x + (e.b ? 12 : e.w + (it[i + 1]?.b ? 12 : 0)) > W - 2 && rows[rows.length - 1].length) {
        rows.push([]);
        x = head;
      }
      e.x = x;
      x += e.w;
      rows[rows.length - 1].push(e);
    });
    const r = new F.Renderer(box, F.Renderer.Backends.SVG),
      H = rows.length * LH + 4;
    r.resize(W * z, H * z);
    const c = r.getContext();
    c.scale(z, z);
    const svg = c.svg;
    svg.style.display = 'block';
    rows.forEach((R, ri) => {
      const y0 = ri * LH + top,
        Y = v => y0 + 40 - v * 5;
      const xe = ri == rows.length - 1 ? Math.min(W - 4, R.length ? R[R.length - 1].x + R[R.length - 1].w + 4 : head + 60) : W - 4;
      for (let k = 0; k < 5; k++) el(svg, 'line', { x1: 2, x2: xe, y1: y0 + k * 10, y2: y0 + k * 10, stroke: '#555', 'stroke-width': 1 });
      if (o.clef == 'bass') F.Glyph.renderGlyph(c, 8, y0 + 10, 38, 'fClef');
      else {
        F.Glyph.renderGlyph(c, 8, y0 + 30, 38, 'gClef');
        text(svg, 16, y0 + 66, '8', { 'font-size': 11, 'font-style': 'italic', 'font-family': 'Times' });
      }
      if (flat) F.Glyph.renderGlyph(c, 36, Y(4), 38, 'accidentalFlat');
      R.forEach(e => {
        if (e.b) {
          const X = e.x + 6;
          if (e.b == ',') el(svg, 'line', { x1: X, x2: X, y1: y0 - 5, y2: y0 + 5, stroke: '#222', 'stroke-width': 1.3 });
          else if (e.b == ';') el(svg, 'line', { x1: X, x2: X, y1: y0 + 10, y2: y0 + 30, stroke: '#222', 'stroke-width': 1.3 });
          else {
            el(svg, 'line', { x1: X, x2: X, y1: y0, y2: y0 + 40, stroke: '#222', 'stroke-width': 1.3 });
            if (e.b == '::') el(svg, 'line', { x1: X + 4, x2: X + 4, y1: y0, y2: y0 + 40, stroke: '#222', 'stroke-width': 2.4 });
          }
          return;
        }
        let nx = e.x + Math.max(0, (e.w - 9 - e.ns.length * 14) / 2);
        const xs = [];
        e.ns.forEach(n => {
          if (!n.p) return;
          const q = T.P(n.p),
            v = yP(n.p),
            y = Y(v);
          if (q.a && !(flat && q.s == 6 && q.a == -1)) {
            F.Glyph.renderGlyph(c, nx, y, 34, q.a < 0 ? 'accidentalFlat' : 'accidentalSharp');
            nx += 10;
          }
          const g = el(svg, 'g', { class: 'nh' });
          for (let k = -2; k >= v; k -= 2) el(g, 'line', { x1: nx - 3, x2: nx + 13, y1: Y(k), y2: Y(k), stroke: '#555' });
          for (let k = 10; k <= v; k += 2) el(g, 'line', { x1: nx - 3, x2: nx + 13, y1: Y(k), y2: Y(k), stroke: '#555' });
          el(g, 'ellipse', { cx: nx + 5, cy: y, rx: 5.6, ry: 4.3, transform: `rotate(-18 ${nx + 5} ${y})`, fill: n.col || '#111' });
          if (n.dot) el(g, 'circle', { cx: nx + 15, cy: v % 2 ? y : y - 4, r: 1.7, fill: '#111' });
          (map[n.id] = map[n.id] || []).push(g);
          hits.push({ id: n.id, x: nx + 5, y, line: ri });
          xs.push([nx + 5, y]);
          nx += 14 + (n.dot ? 6 : 0);
        });
        if (xs.length > 1) {
          const a = xs[0],
            b = xs[xs.length - 1],
            up = Math.min(...xs.map(q => q[1])) - 8;
          el(svg, 'path', {
            d: `M${a[0]} ${a[1] - 7}Q${(a[0] + b[0]) / 2} ${up - 9} ${b[0]} ${b[1] - 7}`,
            fill: 'none',
            stroke: '#444',
            'stroke-width': 1.1
          });
        }
        if (e.s)
          text(svg, e.x + (e.w - 9) / 2, y0 + 40 + Math.max(20, -lo * 5 + 18), e.s, {
            'text-anchor': 'middle',
            'font-size': 13,
            'font-family': 'Times New Roman,Times,serif'
          });
      });
    });
    return { map, hits, svg, scale: z, W, H };
  }

  // --- Diapasón. o: {dots:[{s,f,t,k(clase),ring}], lo, hi, left, h, tap, dim} → SVG en texto ---
  const DC = { 1: '#D63F2E', 3: '#1877C2', 5: '#5F6878', 7: '#B27000', o: '#7a4b9a', n: '#2b2b2b' };
  const dcol = g =>
    /1$/.test(g) && g != '11' ? DC[1] : /3$/.test(g) && g != '13' ? DC[3] : /5$/.test(g) ? DC[5] : /7$/.test(g) ? DC[7] : '#f3efe6';
  // Pieles del mástil (tienda). b tablero, e canto, f trastes, n cejuela, i puntos, c1 cuerdas lisas, c2 entorchadas, q un color por cuerda
  const PIEL = {
    pal: { b: '#7A4E33', e: '#593621', f: '#D9CDB8', n: '#F4EBD7', i: '#E9DFC9', c1: '#F4F0E6', c2: '#E0C083' },
    ebano: { b: '#34303A', e: '#1B181E', f: '#B9B4C2', n: '#F4F0F8', i: '#D6EDF0', c1: '#F4F4F8', c2: '#E0C083' },
    arce: { b: '#EBC98F', e: '#BC9150', f: '#A88F66', n: '#FFFFFF', i: '#4A3420', c1: '#7C808C', c2: '#9A6B22' },
    surf: { b: '#7FCFB8', e: '#4E9D88', f: '#E9FBF5', n: '#FFFFFF', i: '#FFFFFF', c1: '#3C6E62', c2: '#8A5A1C' },
    arco: {
      b: '#2A2D36',
      e: '#14161C',
      f: '#6B7080',
      n: '#F4F4F8',
      i: '#8F96A8',
      c1: '#fff',
      c2: '#fff',
      q: ['#FF8FB1', '#B07FE8', '#4DA8F0', '#5DC46B', '#FFC02E', '#FF6B5E']
    }
  };
  let pl = PIEL.pal;
  const piel = k => {
    pl = PIEL[k] || PIEL.pal;
    return pl;
  };
  let uid = 0;
  function neck(o = {}) {
    const lo = o.lo ?? 0,
      hi = o.hi ?? 12,
      id = 'nk' + uid++;
    const open = lo == 0,
      N = hi - Math.max(lo, 1) + 1,
      FW = o.fw || 56,
      SG = o.sg || 23,
      x0 = open ? 30 : 14,
      wd = x0 + N * FW + 8,
      ht = SG * 5 + 30,
      yS = s => 15 + (s - 1) * SG,
      fx = f => (f == 0 ? x0 - 15 : x0 + (f - Math.max(lo, 1)) * FW + FW / 2);
    const L = o.left;
    const X = x => (L ? wd - x : x);
    const S = [];
    S.push(
      `<svg class="neck" viewBox="0 0 ${wd} ${ht + 16}" ${o.fix ? `width="${wd}" height="${ht + 16}"` : 'width="100%"'} role="img" aria-label="Diapasón, trastes ${lo} a ${hi}">`
    );
    const r = (x, y, w, h, f, e = '') => `<rect x="${L ? wd - x - w : x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
    S.push(
      r(open ? x0 - 4 : 4, 8, wd - (open ? x0 - 4 : 4) - 2, ht - 8, pl.e, 'rx="9"'),
      r(open ? x0 - 4 : 4, 4, wd - (open ? x0 - 4 : 4) - 2, ht - 8, pl.b, 'rx="9"')
    );
    if (open) S.push(r(x0 - 6, 3, 6, ht - 6, pl.n, 'rx="2"'));
    for (let f = Math.max(lo, 1); f <= hi; f++) {
      const x = x0 + (f - Math.max(lo, 1) + 1) * FW;
      if (f < hi) S.push(r(x - 1.5, 4, 3, ht - 8, pl.f));
      const m = f % 12;
      if ([3, 5, 7, 9].includes(m)) S.push(`<circle cx="${X(x - FW / 2)}" cy="${yS(3.5)}" r="5" fill="${pl.i}" fill-opacity=".75"/>`);
      if (m == 0)
        S.push(
          `<circle cx="${X(x - FW / 2)}" cy="${yS(2.5)}" r="5" fill="${pl.i}" fill-opacity=".75"/><circle cx="${X(x - FW / 2)}" cy="${yS(4.5)}" r="5" fill="${pl.i}" fill-opacity=".75"/>`
        );
      if ([3, 5, 7, 9, 0].includes(m) || N < 8)
        S.push(`<text x="${X(x - FW / 2)}" y="${ht + 11}" font-size="12" text-anchor="middle" class="nf">${f}</text>`);
    }

    for (let s = 1; s < 7; s++)
      S.push(
        `<line x1="${X(open ? x0 - 4 : 4)}" x2="${X(wd - 2)}" y1="${yS(s)}" y2="${yS(s)}" stroke="${pl.q ? pl.q[s - 1] : s > 3 ? pl.c2 : pl.c1}" stroke-width="${[0, 1.1, 1.3, 1.6, 1.9, 2.4, 3][s]}"/>`
      );
    if (o.heat)
      for (const h of o.heat) {
        const c = h.v <= 0 ? null : h.v < 0.34 ? '#E07038' : h.v < 0.67 ? '#F5A81C' : h.v < 1 ? '#FFD54A' : '#FFF6C9';
        if (c)
          S.push(`<circle cx="${X(fx(h.f))}" cy="${yS(h.s)}" r="${h.f ? 8.5 : 6.5}" fill="${c}" stroke="#593621" stroke-width="1.5"/>`);
      }
    const R = o.r || Math.min(11, FW * 0.36, SG * 0.47);
    (o.dots || []).forEach(d => {
      if (d.f < lo || d.f > hi) return;
      const c = d.c || (d.g ? dcol(d.g) : DC.n),
        li = c == '#f3efe6';
      S.push(
        `<g class="dt" data-k="${d.s}.${d.f}"><circle cx="${X(fx(d.f))}" cy="${yS(d.s)}" r="${d.f ? R : Math.min(R, 10)}" fill="${c}" stroke="${li ? '#5a4a3a' : '#fff'}" stroke-width="1.8"/>${d.t != null ? `<text x="${X(fx(d.f))}" y="${yS(d.s) + R * 0.38}" font-size="${('' + d.t).length > 2 ? R * 0.92 : R * 1.12}" font-weight="bold" text-anchor="middle" fill="${li ? '#222' : '#fff'}">${d.t}</text>` : ''}</g>`
      );
    });
    if (o.tap)
      for (let s = 1; s < 7; s++)
        for (let f = lo; f <= hi; f++) {
          const w = f == 0 ? 28 : FW;
          S.push(
            `<rect class="tp" data-tap="${s}.${f}" x="${L ? wd - (fx(f) + w / 2) : fx(f) - w / 2}" y="${yS(s) - SG / 2}" width="${w}" height="${SG}" fill="transparent"/>`
          );
        }
    S.push('</svg>');
    return S.join('');
  }
  // Diagrama de acorde vertical. v: trastes absolutos [6ª..1ª]
  function box(v, o = {}) {
    const fr = v.filter(f => f != null && f > 0),
      mn = fr.length ? Math.min(...fr) : 1,
      mx = fr.length ? Math.max(...fr) : 1,
      base = mx <= 4 ? 1 : mn,
      R = Math.max(4, mx - base + 1),
      g = 11,
      h = 14,
      x0 = 19,
      y0 = o.n ? 30 : 14;
    const S = [
      `<svg class="cbox" viewBox="0 0 ${x0 + 5 * g + 14} ${y0 + R * h + (o.deg ? 18 : 8)}" width="${(x0 + 5 * g + 14) * (o.z || 1)}" role="img" aria-label="${o.n || 'Diagrama de acorde'}">`
    ];
    if (o.n) S.push(`<text x="${x0 + 2.5 * g}" y="11" font-size="12.5" font-weight="bold" text-anchor="middle" class="bn">${o.n}</text>`);
    for (let s = 0; s < 6; s++) S.push(`<line x1="${x0 + s * g}" x2="${x0 + s * g}" y1="${y0}" y2="${y0 + R * h}" class="cl"/>`);
    for (let f = 0; f <= R; f++)
      S.push(
        `<line x1="${x0}" x2="${x0 + 5 * g}" y1="${y0 + f * h}" y2="${y0 + f * h}" class="cl" ${f == 0 && base == 1 ? 'stroke-width="3"' : ''}/>`
      );
    if (base > 1) S.push(`<text x="${x0 - 7}" y="${y0 + h * 0.75}" font-size="9.5" text-anchor="end" class="bn">${base}</text>`);
    v.forEach((f, i) => {
      const X = x0 + i * g;
      if (f == null) S.push(`<text x="${X}" y="${y0 - 3}" font-size="9" text-anchor="middle" class="bn">×</text>`);
      else if (f == 0) S.push(`<circle cx="${X}" cy="${y0 - 6}" r="3" fill="none" class="cl"/>`);
      else {
        const d = o.c ? T.tones(o.c).find(t => T.pc(t.n) == T.mod(T.fm(6 - i, f), 12)) : null;
        const col = d ? dcol(d.g) : '#222';
        S.push(`<circle cx="${X}" cy="${y0 + (f - base + 0.5) * h}" r="4.9" fill="${col == '#f3efe6' ? '#7a4b9a' : col}"/>`);
      }
      if (o.deg && f != null && o.c) {
        const d = T.tones(o.c).find(t => T.pc(t.n) == T.mod(T.fm(6 - i, f), 12));
        S.push(`<text x="${X}" y="${y0 + R * h + 12}" font-size="9" text-anchor="middle" class="bn">${d ? T.gname(d.g) : ''}</text>`);
      }
    });
    S.push('</svg>');
    return S.join('');
  }
  return { PIEL, piel, engrave, melody, fingers, chant, neck, box, on, text, dcol, tw };
})();

/* ===== COMPOSICIÓN: modelo, corrector de reglas, exportación ===== */
/* Pieza: {id,t,ty:'canto'|'coro'|'gtr',k,m,ts,bpm,sp,v:[{n,c,a:[{p,d,l}|{bar}],fix}]}  ·  d en corcheas */
const Cp = (() => {
  const RNG = { S: [60, 79], A: [55, 74], T: [48, 67], B: [40, 60], G: [52, 88], M: [55, 77] },
    VN = { S: 'Soprano', A: 'Alto', T: 'Tenor', B: 'Bajo', G: 'Guitarra', M: 'Melodía' };
  const FIG = { 8: [1, 0], 6: [2, 1], 4: [2, 0], 3: [4, 1], 2: [4, 0], 1: [8, 0] };
  const split = u => {
    const o = [];
    for (const k of [8, 6, 4, 3, 2, 1])
      while (u >= k) {
        o.push(k);
        u -= k;
      }
    return o;
  };
  const mn = m => T.name(T.note(T.FL[m % 12])) + (m < 48 ? ' grave' : m < 60 ? ' de la 2ª octava' : m < 72 ? ' central' : ' agudo');
  const nm = p => {
    const q = T.P(p);
    return T.name({ s: q.s, a: q.a });
  };
  const blen = p => (p.ts ? (p.ts[0] * 8) / p.ts[1] : 8);
  // De mini-notación a notas con duración en corcheas (une ligaduras)
  const notes = str => {
    const o = [];
    let tie = 0;
    MN.parse(str)
      .flat()
      .forEach(n => {
        const d = Math.round(n.b * 2),
          p = n.p ? n.p[0] : null;
        if (tie && o.length && o[o.length - 1].p == p) o[o.length - 1].d += d;
        else o.push({ p, d });
        tie = n.tie;
      });
    return o;
  };
  const piece = o => ({
    id: o.id || 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36),
    t: o.t || 'Sin título',
    ty: o.ty,
    k: o.k || 'D',
    m: o.m || 'dorian',
    ts: o.ts === undefined ? [4, 4] : o.ts,
    bpm: o.bpm || 72,
    sp: o.sp || o.ty,
    les: o.les || null,
    ...(o.ch ? { ch: o.ch } : {}),
    ...(o.st ? { st: o.st } : {}),
    ...(o.canon ? { canon: o.canon } : {}),
    ...(o.tin ? { tin: o.tin } : {}),
    v: o.v.map(v => ({
      n: v.n,
      c: v.c || { S: 'treble', A: 'treble', T: 'bass', B: 'bass' }[v.n] || 'treble',
      fix: !!v.fix,
      a: typeof v.a == 'string' ? notes(v.a) : v.a || []
    }))
  });
  const tl = v => {
    let t = 0;
    return v.a
      .map((n, i) => {
        if (n.bar) return { bar: 1, i, t0: t, t1: t };
        const r = { i, t0: t, t1: t + n.d, q: n.p ? T.P(n.p) : null, p: n.p };
        t += n.d;
        return r;
      })
      .filter(x => !x.bar);
  };
  const total = p => Math.max(0, ...p.v.map(v => v.a.reduce((s, n) => s + (n.d || 0), 0)));
  // Notas listas para grabar, partidas por compás
  function layout(p, o = {}) {
    const L = blen(p),
      N = Math.max(1, Math.ceil(total(p) / L) + (o.extra || 0));
    const vb = p.v.map((v, vi) => {
      const B = [...Array(N)].map(() => []);
      let t = 0;
      v.a.forEach((n, i) => {
        if (n.bar) return;
        let r = n.d,
          first = 1;
        while (r > 0) {
          const b = Math.floor(t / L),
            room = L - (t - b * L),
            u = Math.min(r, room),
            sp = split(u);
          sp.forEach((k, q) => {
            const more = r - k > 0;
            if (B[b])
              B[b].push({
                p: n.p ? [n.p] : null,
                d: FIG[k][0],
                dt: FIG[k][1],
                b: k / 2,
                tie: more && !!n.p,
                id: vi + '.' + i,
                v: vi,
                l: first ? n.l : '',
                f: first ? n.f : null,
                col: o.col?.[vi + '.' + i]
              });
            first = 0;
            r -= k;
            t += k;
          });
        }
      });
      B.forEach(b => {
        let u = b.reduce((s, n) => s + n.b * 2, 0);
        split(Math.round(L - u)).forEach((k, q) => b.push({ p: null, d: FIG[k][0], dt: FIG[k][1], b: k / 2, ghost: 1, cv: vi }));
      });
      return B;
    });
    const st = [];
    if (p.ty == 'gtr') st.push({ clef: 'treble', oct: 1, voices: vb });
    else if (p.v.length == 4) {
      st.push({ clef: 'treble', voices: [vb[0], vb[1]] }, { clef: 'bass', voices: [vb[2], vb[3]] });
    } else p.v.forEach((v, i) => st.push({ clef: v.c, voices: [vb[i]] }));
    return {
      staves: st,
      key: T.sig(p.k, p.m),
      ts: p.ts || [4, 4],
      n: N,
      open: o.open,
      chords: o.ana ? ana(p, N, L) : p.ch ? (c => [...Array(N)].map((_, i) => c[i % c.length]))(Band.prog(p.ch, L / 2)) : null
    };
  }
  const ana = (p, N, L) => {
    const o = [...Array(N)].map(() => []);
    let pv = '';
    slices(p).forEach(s => {
      const c = ident(
          s.n.filter(Boolean).map(n => n.q),
          p.k
        ),
        b = Math.floor(s.t / L);
      if (c && o[b] && s.n.filter(Boolean).length > 2) {
        const k =
          c.n +
          (c.inv
            ? '/' +
              (b => T.nstr({ s: b.s, a: b.a }))(
                s.n
                  .filter(Boolean)
                  .map(n => n.q)
                  .reduce((a, b) => (b.m < a.m ? b : a))
              )
            : '');
        if (k != pv || !o[b].length) o[b].push({ t: (s.t - b * L) / 2, s: k });
        pv = k;
      }
    });
    return o;
  };
  // Voces automáticas: canon y tintinnabuli
  function derive(p) {
    if (p.canon) {
      const { lag, oct } = p.canon,
        a = [{ p: null, d: lag }];
      let t = lag;
      const tot = p.v[0].a.reduce((s, n) => s + n.d, 0);
      p.v[0].a.forEach(n => {
        if (t >= tot) return;
        const d = Math.min(n.d, tot - t);
        a.push({ p: n.p ? T.pstr((q => ({ ...q, o: q.o + oct }))(T.P(n.p))) : null, d });
        t += d;
      });
      p.v[1].a = tot > lag ? a : [];
    }
    if (p.tin) {
      const tri = (['ionian', 'lydian', 'mixolydian'].includes(p.m) ? ['1', '3', '5'] : ['1', 'b3', '5']).map(g => T.up(p.k, g)),
        by = {};
      tri.forEach(n => (by[T.pc(n)] = n));
      const { pos, dir } = p.tin;
      let alt = 1;
      p.v[1].a = p.v[0].a.map(n => {
        if (!n.p) return { p: null, d: n.d };
        const d = dir || (alt = -alt);
        let m = T.P(n.p).m,
          k = 0;
        while (k < pos) {
          m += d;
          if (by[T.mod(m, 12)]) k++;
        }
        return { p: T.pstr(T.at(by[T.mod(m, 12)], m)), d: n.d };
      });
    }
    return p;
  }
  // Completa las voces que falten en homofonía a 4 (programación dinámica sobre acordes y disposiciones)
  function fill(p, free) {
    if (p.v.length != 4) return null;
    const L = p.v.map(tl),
      dr = i => (L[i].some(n => n.q) ? L[i].reduce((s, n) => s + n.t1 - n.t0, 0) : 0),
      gv = dr(0) >= dr(3) ? 0 : 3;
    if (!dr(gv)) return null;
    const cols = L[gv].map(n => ({ t: n.t0, d: n.t1 - n.t0 }));
    const given = vi =>
      cols.map(c => {
        const n = L[vi].find(n => n.t0 <= c.t && c.t < n.t1);
        return n && n.q ? n.q : null;
      });
    const S = given(0),
      B = given(3),
      gA = free ? [] : given(1),
      gT = free ? [] : given(2);
    const ton = T.pc(T.note(p.k)),
      tonal = p.m == 'ionian' || p.m == 'aeolian' || p.m == 'harmonic';
    const sc = T.SC[p.m][0].split(' ').map(g => T.up(p.k, g));
    const tri = [];
    sc.forEach((r, i) => {
      const t = [r, sc[(i + 2) % 7], sc[(i + 4) % 7]];
      tri.push({ i, t });
      if (p.m == 'aeolian' && i == 4) tri.push({ i, t: [r, T.up(p.k, '7'), sc[1]], dom: 1 });
    });
    tri.forEach(c => {
      const z = T.mod(T.pc(c.t[2]) - T.pc(c.t[0]), 12);
      c.dim = z == 6;
      c.p = c.t.map(T.pc);
    });
    const N = cols.length,
      LT = T.mod(ton - 1, 12);
    const tp = tri[0].p,
      okT = (!S[N - 1] || tp.includes(T.mod(S[N - 1].m, 12))) && (!B[N - 1] || tp.includes(T.mod(B[N - 1].m, 12)));
    const opt = cols.map((c, j) => {
      const out = [];
      tri.forEach(ch => {
        if (S[j] && !ch.p.includes(T.mod(S[j].m, 12))) return;
        if (B[j] && !ch.p.includes(T.mod(B[j].m, 12))) return;
        if (j == N - 1 && ch.i != 0 && okT) return;
        const name = {};
        ch.t.forEach((n, k) => (name[ch.p[k]] = n));
        const ms = (lo, hi) => {
          const a = [];
          for (let m = lo; m <= hi; m++) if (name[T.mod(m, 12)]) a.push(m);
          return a;
        };
        const bs = B[j] ? [B[j].m] : ms(41, 60),
          ss = S[j] ? [S[j].m] : ms(62, 77);
        bs.forEach(b => {
          const bi = ch.p.indexOf(T.mod(b, 12));
          if (bi == 2 && !B[j]) return;
          if (ch.dim && bi == 0) return;
          if (j == N - 1 && bi && !B[j]) return;
          ss.forEach(s =>
            (gA[j] ? [gA[j].m] : ms(55, 74)).forEach(a => {
              if (a >= s || s - a > 12) return;
              (gT[j] ? [gT[j].m] : ms(48, 67)).forEach(t => {
                if (t >= a || a - t > 12 || t < b) return;
                const pcs = [s, a, t, b].map(m => T.mod(m, 12)),
                  has = k => pcs.includes(ch.p[k]);
                if (!has(0) || !has(1)) return;
                if (tonal && pcs.filter(x => x == LT).length > 1) return;
                let k =
                  (bi == 1 ? 1.2 : bi == 2 ? 4 : 0) +
                  (has(2) ? 0 : 1) +
                  (ch.dim ? 1 : 0) +
                  (pcs.filter(x => x == ch.p[1]).length > 1 ? 1 : 0) +
                  Math.abs(a - 65) * 0.05 +
                  Math.abs(t - 56) * 0.05 +
                  (t - b > 19 ? 1 : 0) +
                  (p.m != 'ionian' && !tonal && ch.i == 6 ? 0 : 0);
                if (j == N - 2 && (tonal ? ch.i != 4 : ![4, 6, 3].includes(ch.i))) k += 2;
                if (p.m == 'aeolian' && ch.i == 4 && !ch.dom) k += 1.5;
                if (j == 0 && ch.i != 0) k += 2;
                out.push({ v: [s, a, t, b], k, ch, name });
              });
            })
          );
        });
      });
      out.sort((x, y) => x.k - y.k);
      return out.slice(0, 140);
    });
    if (opt.some(o => !o.length))
      return !free && (gA.some(Boolean) || gT.some(Boolean)) ? fill(p, 1) : { fail: opt.findIndex(o => !o.length) };
    const tr = (x, y) => {
      let k = 0;
      const X = x.v,
        Y = y.v;
      for (let u = 0; u < 4; u++)
        for (let l = u + 1; l < 4; l++) {
          const a = T.mod(X[u] - X[l], 12),
            b = T.mod(Y[u] - Y[l], 12),
            mu = Y[u] - X[u],
            ml = Y[l] - X[l];
          if (mu && ml && a == b && (b == 0 || b == 7)) k += mu * ml > 0 ? 60 : 9;
          if (u == 0 && l == 3 && mu * ml > 0 && (b == 0 || b == 7) && Math.abs(mu) > 2) k += 3;
        }
      for (let u = 0; u < 4; u++) {
        const d = Math.abs(Y[u] - X[u]);
        k += u == 3 ? (d > 7 && d != 12 ? 2 : d * 0.04) : d * 0.22 + (d > 4 ? 1.5 : 0) + (d == 6 ? 6 : 0);
        if (u < 3 && (Y[u + 1] > X[u] || Y[u] < X[u + 1])) k += 1.5;
      }
      if (x.ch.i != y.ch.i) {
        const r = T.mod(y.ch.i - x.ch.i, 7);
        k += [0, 0.6, 1.6, 0, 0.5, 0.4, 1][r];
      } else k += 0.9;
      if (tonal) for (let u = 0; u < 3; u++) if (T.mod(X[u], 12) == LT && y.ch.i == 0 && Y[u] != X[u] + 1 && Y[u] != X[u]) k += 3;
      return k;
    };
    let C = [opt[0].map(o => ({ c: o.k, p: -1 }))];
    for (let j = 1; j < N; j++)
      C.push(
        opt[j].map(o => {
          let b = 1e9,
            pi = 0;
          opt[j - 1].forEach((q, i) => {
            const c = C[j - 1][i].c;
            if (c < b) {
              const z = c + tr(q, o);
              if (z < b) {
                b = z;
                pi = i;
              }
            }
          });
          return { c: b + o.k, p: pi };
        })
      );
    let i = C[N - 1].reduce((b, x, k, a) => (x.c < a[b].c ? k : b), 0);
    const pick = [];
    for (let j = N - 1; j >= 0; j--) {
      pick[j] = opt[j][i];
      i = C[j][i].p;
    }
    const q = { ...p, v: p.v.map(v => ({ ...v, a: v.a.slice() })) };
    [0, 1, 2, 3].forEach(vi => {
      if ((vi == 0 && S.every(Boolean)) || (vi == 3 && B.every(Boolean))) return;
      if (q.v[vi].fix) return;
      const g = [S, gA, gT, B][vi];
      q.v[vi].a = pick.map((o, j) => ({
        p: g[j] ? T.pstr(g[j]) : T.pstr(T.at(o.name[T.mod(o.v[vi], 12)], o.v[vi])),
        d: cols[j].d,
        ...(vi == 0 && q.v[0].a[j]?.l ? { l: q.v[0].a[j].l } : {})
      }));
    });
    return { p: q, rn: pick.map(o => o.ch.i) };
  }
  // Canto llano: agrupa notas por sílaba
  function syl(p, v = 0, o = {}) {
    const out = [];
    p.v[v].a.forEach((n, i) => {
      if (n.bar) return out.push({ bar: n.bar });
      const last = out[out.length - 1];
      const c = o.col?.[v + '.' + i];
      if (n.l || !last || last.bar || o.sep) out.push({ s: n.l || '', p: [n.p], dots: [n.d > 2], ids: [v + '.' + i], cols: [c] });
      else {
        last.p.push(n.p);
        last.dots.push(n.d > 2);
        last.ids.push(v + '.' + i);
        last.cols.push(c);
      }
    });
    return out;
  }
  const draw = (box, p, o = {}) => {
    if (p.ty == 'canto') {
      const s = syl(p, 0, { sep: !p.v[0].a.some(n => n.l), col: o.col });
      return Sc.chant(box, s, { flat: T.sigAcc(T.sig(p.k, p.m))[6] == -1, width: o.width, scale: o.scale });
    }
    return Sc.engrave(box, layout(p, o), { scale: 0.78, ...o });
  };
  const events = (p, o = {}) => {
    const ev = [],
      sh = p.ty == 'coro' ? 0 : -12,
      ins = p.ty == 'gtr' ? 'gtr' : 'vox';
    p.v.forEach((v, vi) => {
      if (o.only != null && o.only != vi) return;
      tl(v).forEach(n => {
        if (n.q)
          ev.push({
            t: n.t0 / 2,
            d: ((n.t1 - n.t0) / 2) * 0.98,
            i: ins,
            m: n.q.m + sh,
            v: p.v.length > 2 ? 0.55 : 0.7,
            ix: [vi + '.' + n.i]
          });
      });
    });
    ev.sort((a, b) => a.t - b.t);
    return { ev, len: Math.max(1, Math.ceil(total(p) / 2)) };
  };

  // ---- Análisis de acordes ----
  const TR = [
    ['', [0, 4, 7]],
    ['m', [0, 3, 7]],
    ['dim', [0, 3, 6]],
    ['+', [0, 4, 8]],
    ['7', [0, 4, 7, 10]],
    ['maj7', [0, 4, 7, 11]],
    ['m7', [0, 3, 7, 10]],
    ['m7b5', [0, 3, 6, 10]],
    ['dim7', [0, 3, 6, 9]],
    ['7', [0, 4, 10]],
    ['maj7', [0, 4, 11]],
    ['m7', [0, 3, 10]],
    ['', [0, 4]],
    ['m', [0, 3]],
    ['add9', [0, 2, 4, 7]],
    ['sus4', [0, 5, 7]],
    ['5', [0, 7]]
  ];
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  function ident(ps, k) {
    if (!ps.length) return null;
    const low = ps.reduce((a, b) => (b.m < a.m ? b : a)),
      set = [...new Set(ps.map(q => T.mod(q.m, 12)))];
    for (const [q, t] of TR) {
      for (const r of set) {
        if (t.length == set.length && t.every(i => set.includes((r + i) % 12))) {
          const rp = ps.find(z => T.mod(z.m, 12) == r),
            bi = T.mod(low.m - r, 12);
          const d = T.mod(rp.s - T.note(k).s, 7);
          let rn = ROM[d];
          if (/^(m|dim)/.test(q) && q != 'maj7') rn = rn.toLowerCase();
          const inv = bi == 0 ? 0 : bi <= 4 ? 1 : bi <= 8 ? 2 : 3;
          return {
            n: T.nstr({ s: rp.s, a: rp.a }) + q,
            r,
            q,
            inv,
            rn:
              rn +
              (q == 'dim' || q == 'dim7' ? '°' : q == 'm7b5' ? 'ø' : q == '+' ? '+' : '') +
              (inv ? (t.length == 4 ? ['', '65', '43', '42'][inv] : ['', '6', '64'][inv] || '') : t.length == 4 && t[3] > 8 ? '7' : ''),
            third: set.some(x => T.mod(x - r, 12) == 3 || T.mod(x - r, 12) == 4)
          };
        }
      }
    }
    return null;
  }
  function slices(p) {
    const L = p.v.map(tl),
      ts = [...new Set(L.flat().map(n => n.t0))].sort((a, b) => a - b);
    return ts.map(t => ({ t, n: L.map(l => l.find(n => n.t0 <= t && t < n.t1 && n.q) || null) }));
  }

  // ---- Corrector ----
  const ES = { mal: 0, ojo: 1, info: 2 };
  function check(p, o = {}) {
    const I = [],
      add = (sv, at, m, w) => I.push({ sv, at, m, w }),
      ton = T.pc(T.note(p.k)),
      LB = blen(p),
      bar = t => Math.floor(t / LB) + 1,
      sp = p.sp,
      st = {};
    const Vs = p.v.map(tl),
      free = sp == 'libre' || sp == 'moderno',
      chor = p.ty == 'coro',
      nV4 = p.v.length == 4,
      tonal = ['ionian', 'aeolian', 'harmonic'].includes(p.m);
    // línea melódica
    Vs.forEach((L, vi) => {
      const v = p.v[vi],
        N = L.filter(n => n.q);
      if (v.fix || !N.length) return;
      const R = RNG[v.n] || RNG.M;
      let step = 0,
        leap = 0;
      N.forEach((n, k) => {
        const at = [vi + '.' + n.i];
        if (p.ty != 'canto' && (n.q.m < R[0] || n.q.m > R[1])) {
          const far = n.q.m < R[0] - 3 || n.q.m > R[1] + 3;
          add(far ? 'mal' : 'ojo', at, `${VN[v.n] || v.n} fuera de tesitura (${nm(n.p)})`, `Zona cómoda: de ${mn(R[0])} a ${mn(R[1])}.`);
        }
        if (k) {
          const a = N[k - 1],
            di = Math.abs(n.q.s + 7 * n.q.o - a.q.s - 7 * a.q.o),
            se = Math.abs(n.q.m - a.q.m);
          if (a.t1 < n.t0) return;
          if (di <= 1) step++;
          else leap++;
          if (p.ty == 'gtr') return;
          if (di == 1 && se == 3)
            add('mal', at, `2ª aumentada (${nm(a.p)}–${nm(n.p)})`, 'Incómoda de cantar: cambia una de las dos notas.');
          else if ((di == 3 && se == 6) || (di == 4 && se == 6))
            add(
              di == 3 ? 'mal' : 'ojo',
              at,
              `Salto de tritono (${nm(a.p)}–${nm(n.p)})`,
              di == 3 ? 'Evítalo en la voz: suaviza por grados conjuntos.' : 'La 5ª disminuida pide volver por dentro.'
            );
          else if (di == 6) add('mal', at, `Salto de 7ª (${nm(a.p)}–${nm(n.p)})`, 'Difícil de entonar. Usa 8ª o grados conjuntos.');
          else if (di > 7) add('mal', at, 'Salto mayor que la 8ª', '');
          else if (di > 4 && di < 7 && p.ty == 'canto')
            add('ojo', at, `Salto de 6ª (${nm(a.p)}–${nm(n.p)})`, 'En gregoriano casi no se pasa de la 5ª.');
          if (k + 1 < N.length && di >= 3 && !free && !(v.n == 'B' && nV4)) {
            const b = N[k + 1],
              d1 = Math.sign(n.q.m - a.q.m),
              d2 = Math.sign(b.q.m - n.q.m),
              d3 = Math.abs(b.q.s + 7 * b.q.o - n.q.s - 7 * n.q.o);
            if (d1 == d2 && d3 >= 2)
              add(
                'ojo',
                ['' + vi + '.' + b.i],
                'Dos saltos seguidos en la misma dirección',
                'Después de un salto, compensa por grados en sentido contrario.'
              );
          }
        }
      });
      st[vi] = { step, leap, hi: Math.max(...N.map(n => n.q.m)), lo: Math.min(...N.map(n => n.q.m)), n: N.length };
      if (!o.part && N.length > 5 && !free && p.ty != 'gtr') {
        const pk = N.filter(n => n.q.m == st[vi].hi);
        if (pk.length > 2 && vi == 0)
          add(
            'info',
            pk.map(n => vi + '.' + n.i),
            `La nota más alta sale ${pk.length} veces`,
            'Un único punto culminante da dirección a la línea.'
          );
      }
    });
    if (p.ch && p.ty == 'gtr') {
      const cs = Band.prog(p.ch, LB / 2).flat(),
        pr = Band.prog(p.ch, LB / 2);
      Vs[0].forEach(n => {
        if (!n.q || n.t0 % 4) return;
        const b = pr[Math.floor(n.t0 / LB) % pr.length],
          c = [...b].reverse().find(c => c.t * 2 <= n.t0 % LB),
          k = T.parse(c.s),
          iv = T.mod(n.q.m - T.pc(T.note(k.r)), 12),
          tn = T.tones(k).map(z => T.mod(T.pc(z.n) - T.pc(T.note(k.r)), 12));
        if (tn.includes(iv) || iv == 2 || iv == 9) return;
        const av = iv == 5 && tn.includes(4);
        add(
          av && n.t1 - n.t0 > 2 ? 'ojo' : 'info',
          ['0.' + n.i],
          `${nm(n.p)} sobre ${T.ctext(c.s)}: ${av ? '4ª justa contra la 3ª' : 'nota de tensión'}, c. ${bar(n.t0)}`,
          'Vale si es breve y resuelve por grado.'
        );
      });
    }
    if (p.ty == 'canto') {
      const N = Vs[0].filter(n => n.q);
      if (N.length) {
        const l = N[N.length - 1],
          f = N[0];
        if (!o.part) {
          if (T.mod(l.q.m, 12) != ton)
            add('mal', ['0.' + l.i], `No acaba en la final (${T.name(T.note(p.k))})`, 'La final define el modo: cierra en ella.');
          const d0 = T.mod(f.q.s - T.note(p.k).s, 7);
          if (![0, 4, 3, 6].includes(d0))
            add('info', ['0.' + f.i], 'Inicio poco habitual', 'Lo más común es empezar en la final, en la dominante o justo debajo.');
          if (N.length < 6) add('ojo', [], 'Frase muy corta', 'Busca entre 8 y 20 notas.');
          const c = st[0] || { step: 0, leap: 0 };
          if (c.step + c.leap > 4 && c.step / (c.step + c.leap) < 0.6)
            add('ojo', [], 'Demasiados saltos', 'Al menos 2 de cada 3 movimientos, por grados conjuntos.');
          const amb = c.hi - c.lo;
          if (amb > 16) add('ojo', [], 'Ámbito muy amplio', 'Un canto se mueve casi siempre dentro de una 8ª o 9ª.');
          if (!p.v[0].a.some(n => n.bar) && N.length > 14) add('info', [], 'Falta respirar', 'Añade una división (,) o (;) entre frases.');
        }
        const ac = T.sigAcc(T.sig(p.k, p.m));
        N.forEach(n => {
          if (n.q.a != ac[n.q.s] && !(n.q.s == 6 && n.q.a == -1))
            add('ojo', ['0.' + n.i], `Alteración ajena al modo (${nm(n.p)})`, 'En gregoriano solo se altera el Si (Si♭).');
        });
      }
    }
    // varias voces
    if (p.v.length > 1) {
      const S = slices(p),
        nV = p.v.length;
      let con = 0,
        par = 0,
        obl = 0;
      S.forEach((b, j) => {
        const a = j ? S[j - 1] : null;
        for (let u = 0; u < nV; u++)
          for (let l = u + 1; l < nV; l++) {
            const U = b.n[u],
              L = b.n[l];
            if (!U || !L) continue;
            if (U.q.m < L.q.m && p.ty != 'gtr')
              add(
                nV == 2 ? 'ojo' : 'mal',
                [u + '.' + U.i, l + '.' + L.i],
                `Cruce: ${VN[p.v[u].n] || p.v[u].n} por debajo de ${VN[p.v[l].n] || p.v[l].n}`,
                'Cada voz en su sitio para que se oiga la textura.'
              );
            if (nV == 4 && l == u + 1 && u < 2 && U.q.m - L.q.m > 12)
              add(
                'ojo',
                [u + '.' + U.i, l + '.' + L.i],
                'Más de una 8ª entre voces agudas contiguas',
                'Junta S–A y A–T; el hueco grande, solo entre T y B.'
              );
            if (!a || !a.n[u] || !a.n[l]) continue;
            const A = a.n[u],
              B = a.n[l],
              mu = U.q.m - A.q.m,
              ml = L.q.m - B.q.m;
            if (!mu && !ml) continue;
            const ia = T.mod(A.q.m - B.q.m, 12),
              ib = T.mod(U.q.m - L.q.m, 12);
            if (mu && ml) Math.sign(mu) == Math.sign(ml) ? par++ : con++;
            else obl++;
            if (mu && ml && !free && sp != 'org' && sp != 'tin' && p.ty != 'gtr') {
              if (ia == ib && (ib == 7 || ib == 0) && Math.abs(U.q.s + 7 * U.q.o - (L.q.s + 7 * L.q.o)) % 7 == (ib == 7 ? 4 : 0)) {
                const w = ib == 7 ? 'Quintas' : 'Octavas';
                if (Math.sign(mu) == Math.sign(ml))
                  add(
                    'mal',
                    [u + '.' + A.i, l + '.' + B.i, u + '.' + U.i, l + '.' + L.i],
                    `${w} paralelas (${p.v[u].n}–${p.v[l].n}), c. ${bar(b.t)}`,
                    'Las dos voces pierden independencia. Mueve una en sentido contrario.'
                  );
                else
                  add(
                    'ojo',
                    [u + '.' + U.i, l + '.' + L.i],
                    `${w} seguidas por movimiento contrario, c. ${bar(b.t)}`,
                    'Toleradas, mejor evitarlas en voces extremas.'
                  );
              } else if (u == 0 && l == nV - 1 && Math.sign(mu) == Math.sign(ml) && (ib == 7 || ib == 0) && Math.abs(mu) > 2)
                add(
                  'ojo',
                  [u + '.' + U.i, l + '.' + L.i],
                  `${ib == 7 ? '5ª' : '8ª'} directa entre extremas, c. ${bar(b.t)}`,
                  'Llega a la consonancia perfecta por grado conjunto arriba o por contrario.'
                );
            }
          }
        // vertical
        const ps = b.n.filter(Boolean).map(n => n.q);
        b.ch = ident(ps, p.k);
        const strong = b.t % (LB >= 8 ? 4 : 2) == 0;
        if (sp == 'satb' && nV == 4 && ps.length == 4) {
          const lt = T.mod(ton - 1, 12);
          if (tonal && ps.filter(q => T.mod(q.m, 12) == lt).length > 1)
            add(
              'mal',
              b.n.filter(n => n && T.mod(n.q.m, 12) == lt).map(n => b.n.indexOf(n) + '.' + n.i),
              `Sensible duplicada, c. ${bar(b.t)}`,
              'Duplica la fundamental o la 5ª.'
            );
          if (strong) {
            if (!b.ch) {
              const ok = b.n.findIndex((n, i) => {
                const r = ps.filter((_, k) => k != i);
                if (!ident(r, p.k)) return 0;
                const ln = Vs[i],
                  ix = ln.indexOf(n),
                  nx = ln.slice(ix + 1).find(z => z.q),
                  pv = ln[ix - 1];
                return nx && Math.abs(nx.q.m - n.q.m) <= 2 && (n.t0 < b.t || !pv || !pv.q || Math.abs(pv.q.m - n.q.m) <= 2);
              });
              add(
                ok >= 0 ? 'info' : 'ojo',
                ok >= 0 ? [ok + '.' + b.n[ok].i] : b.n.map((n, i) => i + '.' + n.i),
                ok >= 0
                  ? `Nota extraña al acorde, bien conducida, c. ${bar(b.t)}`
                  : `Acorde dudoso, c. ${bar(b.t)} (${[...new Set(ps.map(q => T.name({ s: q.s, a: q.a })))].join('–')})`,
                ok >= 0 ? 'Retardo o nota de paso: correcto.' : 'Comprueba si es una nota de paso o un acorde incompleto.'
              );
            } else if (!b.ch.third && b.ch.q != 'sus4')
              add(
                j == S.length - 1 ? 'info' : 'ojo',
                b.n.map((n, i) => i + '.' + n.i),
                `Falta la 3ª, c. ${bar(b.t)}`,
                'Sin 3ª el acorde queda hueco (vale en el final, si lo buscas).'
              );
          }
        }
      });
      st.con = con;
      st.par = par;
      st.obl = obl;
      st.sl = S;
      if (/^e\d/.test(sp) && nV == 2) {
        const C = S.filter(s => s.n[0] && s.n[1]);
        const iv = s => T.mod(Math.abs(s.n[0].q.m - s.n[1].q.m), 12),
          dis = s => [1, 2, 5, 6, 10, 11].includes(iv(s));
        const cp = p.v[0].fix ? 1 : 0;
        const ids = s => s.n.map((n, i) => i + '.' + n.i);
        C.forEach((s, j) => {
          const dn = s.t % 8 == 0,
            x = s.n[cp],
            pv = C[j - 1],
            nx = C[j + 1];
          if (dis(s)) {
            const prep = x.t0 < s.t;
            const lin =
              pv &&
              nx &&
              Math.abs(x.q.m - pv.n[cp].q.m) <= 2 &&
              Math.abs(nx.n[cp].q.m - x.q.m) <= 2 &&
              Math.sign(x.q.m - pv.n[cp].q.m) == Math.sign(nx.n[cp].q.m - x.q.m);
            if (dn && sp == 'e4' && prep) {
              const r = Vs[cp].find(n => n.t0 >= x.t1 && n.q);
              if (r && !(x.q.m - r.q.m > 0 && x.q.m - r.q.m <= 2))
                add('mal', ids(s), `Retardo sin resolver, c. ${bar(s.t)}`, 'La disonancia retardada baja un grado.');
            } else if (sp == 'e1' || dn)
              add(
                'mal',
                ids(s),
                `Disonancia en tiempo fuerte, c. ${bar(s.t)} (${['', '2ª', '2ª', '', '', '4ª', 'tritono', '', '', '', '7ª', '7ª'][iv(s)]})`,
                'Usa 3ª, 5ª, 6ª u 8ª.'
              );
            else if (!lin)
              add('mal', ids(s), `Disonancia mal conducida, c. ${bar(s.t)}`, 'En parte débil, solo como nota de paso por grados.');
          }
          if (!o.part && j && j < C.length - 1 && s.n[0].q.m == s.n[1].q.m && dn)
            add('ojo', ids(s), `Unísono en medio, c. ${bar(s.t)}`, 'Guárdalo para principio o final.');
        });
        if (sp == 'e2') {
          const D = C.filter(s => s.t % 8 == 0);
          D.forEach((s, j) => {
            if (!j) return;
            const a = D[j - 1],
              k = iv(s);
            if (k == iv(a) && (k == 0 || k == 7) && (s.n[0].q.m - a.n[0].q.m) * (s.n[1].q.m - a.n[1].q.m) > 0)
              add(
                'ojo',
                ids(s),
                `${k ? 'Quintas' : 'Octavas'} en tiempos fuertes seguidos, c. ${bar(s.t)}`,
                'La nota de paso no las tapa. Cambia el tiempo fuerte.'
              );
          });
        }
        if (!o.part && C.length > 2) {
          if (![0, 7].includes(iv(C[0]))) add('mal', ids(C[0]), 'El inicio debe ser unísono, 5ª u 8ª', '');
          const f = C[C.length - 1];
          if (iv(f) != 0) add('mal', ids(f), 'Acaba en 8ª o unísono', '');
          const q = C[C.length - 2];
          const g = Math.abs(q.n[0].q.m - q.n[1].q.m) % 12;
          if (iv(f) == 0 && ![3, 9, 4, 8].includes(g))
            add('ojo', ids(q), 'Cadencia débil', 'Antes del final: 6ª mayor → 8ª, o 3ª menor → unísono.');
          let run = 0;
          C.filter(s => s.t % 8 == 0).forEach((s, j, a) => {
            const k = iv(s),
              pv = j ? iv(a[j - 1]) : -1;
            const imp = x => ([3, 4].includes(x) ? 3 : [8, 9].includes(x) ? 6 : 0);
            run = imp(k) && imp(k) == imp(pv) ? run + 1 : 1;
            if (run == 5)
              add('ojo', ids(s), 'Demasiadas 3ª o 6ª seguidas', 'Más de cuatro iguales: las voces dejan de ser independientes.');
          });
        }
      }
      if (sp == 'canon' || (sp == 'libre' && nV == 2)) {
        S.forEach((s, j) => {
          if (!s.n[0] || !s.n[1] || s.t % 4) return;
          const k = T.mod(Math.abs(s.n[0].q.m - s.n[1].q.m), 12);
          if (![1, 2, 5, 6, 10, 11].includes(k)) return;
          const ok = [0, 1].some(i => {
            const x = s.n[i],
              nx = Vs[i].find(n => n.t0 >= x.t1 && n.q);
            return x.t0 < s.t && nx && x.q.m - nx.q.m > 0 && x.q.m - nx.q.m <= 2;
          });
          if (!ok)
            add(
              'ojo',
              s.n.map((n, i) => i + '.' + n.i),
              `Disonancia en tiempo fuerte, c. ${bar(s.t)}`,
              'Ahí van mejor 3ª, 5ª, 6ª u 8ª, o un retardo que baje.'
            );
        });
      }
      if (sp == 'org' && nV == 2 && !o.part) {
        const C = S.filter(s => s.n[0] && s.n[1]);
        C.forEach((s, j) => {
          const k = T.mod(Math.abs(s.n[0].q.m - s.n[1].q.m), 12);
          if (![0, 5, 7].includes(k) && j && j < C.length - 1 && ![2, 3, 4].includes(k))
            add(
              'ojo',
              s.n.map((n, i) => i + '.' + n.i),
              `Intervalo ajeno al organum, c. ${bar(s.t)}`,
              'Base: 4ª, 5ª, 8ª y unísono; 2ª y 3ª solo al abrir o cerrar.'
            );
        });
        const f = C[C.length - 1];
        if (f && T.mod(f.n[0].q.m - f.n[1].q.m, 12) != 0)
          add(
            'mal',
            f.n.map((n, i) => i + '.' + n.i),
            'Cierra en unísono u 8ª',
            ''
          );
      }
      if (sp == 'tin' && nV == 2) {
        const tri = (['ionian', 'lydian', 'mixolydian'].includes(p.m) ? ['1', '3', '5'] : ['1', 'b3', '5']).map(g => T.pc(T.up(p.k, g)));
        const cnt = {};
        const C = S.filter(s => s.n[0] && s.n[1]);
        C.forEach(s => {
          const M = s.n[0].q.m,
            Tn = s.n[1].q.m;
          if (!tri.includes(T.mod(Tn, 12))) {
            add('mal', ['1.' + s.n[1].i], `La voz T sale del acorde (${nm(s.n[1].p)})`, 'Solo valen las notas de la tríada de tónica.');
            return;
          }
          let k = 0;
          const d = Tn > M ? 1 : -1;
          for (let m = M + d; d > 0 ? m <= Tn : m >= Tn; m += d) if (tri.includes(T.mod(m, 12))) k++;
          s.ps = Tn == M ? 0 : d * k;
          cnt[s.ps] = (cnt[s.ps] || 0) + 1;
        });
        const bst = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
        if (!o.part && bst != null)
          C.forEach(s => {
            if (s.ps != null && s.ps != bst)
              add(
                s.ps == 0 ? 'ojo' : 'info',
                ['1.' + s.n[1].i],
                s.ps == 0 ? 'M y T coinciden' : 'Cambia la posición de T',
                `Casi toda la pieza usa la ${Math.abs(bst)}ª posición ${bst > 0 ? 'superior' : 'inferior'}. Mantén la regla o alterna con orden.`
              );
          });
      }
      if (!o.part && !/^(e\d|org|tin)/.test(sp) && p.ty == 'coro') {
        const f = S[S.length - 1],
          ci = sp == 'canon' ? 0 : nV - 1,
          lo = f && f.n[ci];
        if (lo && T.mod(lo.q.m, 12) != ton && !free)
          add(
            sp == 'canon' ? 'ojo' : 'mal',
            [ci + '.' + lo.i],
            `${sp == 'canon' ? 'La voz guía' : 'El bajo'} no acaba en la tónica (${T.name(T.note(p.k))})`,
            ''
          );
      }
      if (p.ty == 'gtr')
        S.forEach(s => {
          const ns = s.n.filter(Boolean);
          if (ns.length > 1 && !playable(ns.map(n => n.q.m - 12)))
            add(
              'mal',
              s.n.map((n, i) => (n ? i + '.' + n.i : null)).filter(Boolean),
              `No se puede pisar, c. ${bar(s.t)}`,
              'Dos notas en la misma cuerda o apertura mayor de 4 trastes.'
            );
        });
    }
    if (chor && !o.part && p.v.length > 2)
      Vs.forEach((L, vi) => {
        if (p.v[vi].fix) return;
        let run = 0;
        L.forEach(n => {
          if (!n.q) run = 0;
          else {
            run += n.t1 - n.t0;
            if (run > 72 && run - (n.t1 - n.t0) <= 72)
              add(
                'info',
                [vi + '.' + n.i],
                `${VN[p.v[vi].n] || 'Voz'}: ${Math.round(run / 2)} pulsos sin respirar`,
                'Deja un silencio o una coma cada 2–4 compases.'
              );
          }
        });
      });
    I.sort((a, b) => ES[a.sv] - ES[b.sv]);
    const c = k => I.filter(i => i.sv == k).length,
      good = [];
    if (!o.part) {
      const mv = (st.con || 0) + (st.par || 0) + (st.obl || 0);
      if (mv > 3) good.push(`Movimiento contrario u oblicuo: ${Math.round((((st.con || 0) + (st.obl || 0)) / mv) * 100)} %`);
      const l = st[0] || st[1];
      if (l && l.step + l.leap > 3) good.push(`Grados conjuntos: ${Math.round((l.step / (l.step + l.leap)) * 100)} %`);
      if (!c('mal') && total(p) > 0) good.push('Ningún error grave');
    }
    const done = Vs.some((L, i) => !p.v[i].fix && L.some(n => n.q));
    return {
      iss: I,
      score: done ? Math.max(0, 100 - c('mal') * 12 - c('ojo') * 4 - c('info')) : 0,
      good,
      st,
      mal: c('mal'),
      ojo: c('ojo')
    };
  }
  function falta(p) {
    const t = p.v.map(v => v.a.reduce((s, n) => s + (n.d || 0), 0)),
      cf = p.canon || p.tin ? 0 : Math.max(0, ...p.v.map((v, i) => (v.fix ? t[i] : 0))),
      mx = Math.max(...t),
      nm = v => (p.ty == 'gtr' ? (v.n == 'G' ? 'una voz' : v.n) : VN[v.n] || v.n);
    if (cf) {
      const f = p.v.filter((v, i) => !v.fix && t[i] < cf);
      return f.length ? 'Falta completar: ' + f.map(nm).join(', ') : '';
    }
    if (p.ty == 'canto') {
      const n = p.v[0].a.filter(n => n.p).length;
      return n < 8 ? `Llevas ${n} notas: mínimo 8` : '';
    }
    if (p.ty == 'coro' && !p.canon && !p.tin) {
      const f = p.v.filter((v, i) => t[i] < mx * 0.75);
      if (f.length) return 'Falta completar: ' + f.map(nm).join(', ');
    }
    return mx < blen(p) * 4 ? 'Mínimo 4 compases' : '';
  }
  function playable(ms) {
    const rec = (i, used, fr) => {
      if (i == ms.length) return true;
      for (let s = 1; s < 7; s++) {
        if (used & (1 << s)) continue;
        const f = ms[i] - T.TUN[s];
        if (f < 0 || f > 14) continue;
        const g = f ? [...fr, f] : fr;
        if (g.length && Math.max(...g) - Math.min(...g) > 4) continue;
        if (rec(i + 1, used | (1 << s), g)) return true;
      }
      return false;
    };
    return rec(0, 0, []);
  }
  // Semáforo: ¿qué pasa si pongo esta nota aquí?
  function hint(p, vi, i, note) {
    const c = { ...p, v: p.v.map((v, k) => ({ ...v, a: k == vi ? v.a.slice() : v.a })) };
    c.v[vi].a[i] = note;
    if (p.canon || p.tin) derive(c);
    const at = vi + '.' + i;
    let w = 3;
    check(c, { part: 1 }).iss.forEach(s => {
      if (s.at.includes(at)) w = Math.min(w, ES[s.sv]);
    });
    return w == 0 ? 'mal' : w == 1 ? 'ojo' : 'ok';
  }

  // ---- Texto, MusicXML, MIDI y ZIP ----
  const DN = { 8: 'redonda', 6: 'blanca.', 4: 'blanca', 3: 'negra.', 2: 'negra', 1: 'corchea' };
  const toText = p => {
    const L = blen(p);
    return (
      `Título: ${p.t}\nTipo: ${p.ty} (${p.sp}) · ${T.name(T.note(p.k))} ${T.SC[p.m][1]} · ${p.ts ? p.ts.join('/') : 'ritmo libre'}\n` +
      p.v
        .map(v => {
          let t = 0;
          return (
            `${VN[v.n] || v.n}${v.fix ? ' (dada)' : ''}: ` +
            v.a
              .map(n => {
                if (n.bar) return n.bar;
                const b = p.ts && t % L == 0 ? `|${t / L + 1}| ` : '';
                t += n.d;
                return b + (n.p || 'sil') + '(' + (DN[n.d] || n.d / 2 + ' negras') + ')' + (n.l ? `"${n.l}"` : '');
              })
              .join(' ')
          );
        })
        .join('\n')
    );
  };
  const X = s => String(s).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);
  function musicxml(p) {
    const fi = T.FIF[T.sig(p.k, p.m)] || 0,
      TY = { 1: 'whole', 2: 'half', 4: 'quarter', 8: 'eighth' };
    const lay = p.ty == 'canto' ? null : layout(p);
    const parts = p.v
      .map((v, vi) => {
        const bars = lay
          ? p.ty == 'gtr'
            ? lay.staves[0].voices[vi]
            : p.v.length == 4
              ? lay.staves[vi >> 1].voices[vi % 2]
              : lay.staves[vi].voices[0]
          : [v.a.filter(n => !n.bar).map(n => ({ p: n.p ? [n.p] : null, d: n.d > 2 ? 2 : 4, dt: 0, b: n.d / 2, l: n.l }))];
        let open = 0;
        return (
          `<part id="P${vi + 1}">` +
          bars
            .map(
              (b, i) =>
                `<measure number="${i + 1}">` +
                (i
                  ? ''
                  : `<attributes><divisions>2</divisions><key><fifths>${fi}</fifths></key>${p.ty == 'canto' ? '<time><senza-misura/></time>' : `<time><beats>${p.ts[0]}</beats><beat-type>${p.ts[1]}</beat-type></time>`}<clef><sign>${v.c == 'bass' ? 'F' : 'G'}</sign><line>${v.c == 'bass' ? 4 : 2}</line>${p.ty == 'coro' ? '' : '<clef-octave-change>-1</clef-octave-change>'}</clef></attributes><sound tempo="${p.bpm}"/>`) +
                b
                  .map(n => {
                    if (n.ghost) n = { ...n, p: null };
                    const q = n.p && T.P(n.p[0]),
                      was = open;
                    if (q) open = n.tie ? 1 : 0;
                    else open = 0;
                    return `<note>${q ? `<pitch><step>${T.LET[q.s]}</step>${q.a ? `<alter>${q.a}</alter>` : ''}<octave>${q.o - (p.ty == 'coro' ? 0 : 1)}</octave></pitch>` : '<rest/>'}<duration>${Math.round(n.b * 2)}</duration>${q && was ? '<tie type="stop"/>' : ''}${q && n.tie ? '<tie type="start"/>' : ''}<type>${TY[n.d]}</type>${'<dot/>'.repeat(n.dt || 0)}${p.ty == 'canto' ? '<stem>none</stem>' : ''}${q && (was || n.tie) ? `<notations>${was ? '<tied type="stop"/>' : ''}${n.tie ? '<tied type="start"/>' : ''}</notations>` : ''}${n.l ? `<lyric><syllabic>single</syllabic><text>${X(n.l)}</text></lyric>` : ''}</note>`;
                  })
                  .join('') +
                '</measure>'
            )
            .join('') +
          '</part>'
        );
      })
      .join('');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1"><work><work-title>${X(p.t)}</work-title></work><part-list>${p.v.map((v, i) => `<score-part id="P${i + 1}"><part-name>${X(VN[v.n] || v.n)}</part-name></score-part>`).join('')}</part-list>${parts}</score-partwise>`;
  }
  function midi(p) {
    const vl = n => {
        const b = [n & 127];
        while ((n >>= 7)) b.unshift((n & 127) | 128);
        return b;
      },
      be = (n, k) => [...Array(k)].map((_, i) => (n >> (8 * (k - 1 - i))) & 255),
      tr = d => [77, 84, 114, 107, ...be(d.length + 4, 4), ...d, 0, 255, 47, 0];
    const us = Math.round(6e7 / p.bpm);
    const T0 = [0, 255, 81, 3, ...be(us, 3)];
    const trs = p.v.map((v, i) => {
      const e = [];
      tl(v).forEach(n => {
        if (!n.q) return;
        const m = n.q.m - (p.ty == 'coro' ? 0 : 12);
        e.push([n.t0 * 240, 1, m], [n.t1 * 240 - 10, 0, m]);
      });
      e.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let t = 0;
      const o = [0, 192 | i, p.ty == 'gtr' ? 24 : 52];
      e.forEach(([a, on, m]) => {
        o.push(...vl(a - t), (on ? 144 : 128) | i, m, on ? 84 : 0);
        t = a;
      });
      return tr(o);
    });
    return new Uint8Array([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, ...be(p.v.length + 1, 2), 1, 224, ...tr(T0), ...trs.flat()]);
  }
  const CT = (() => {
      const t = [];
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        t[n] = c >>> 0;
      }
      return t;
    })(),
    crc = b => {
      let c = ~0;
      for (const x of b) c = CT[(c ^ x) & 255] ^ (c >>> 8);
      return ~c >>> 0;
    };
  function zip(files) {
    const le = (n, k) => [...Array(k)].map((_, i) => (n >>> (8 * i)) & 255),
      E = new TextEncoder(),
      o = [],
      cd = [];
    let off = 0;
    files.forEach(([n, d]) => {
      const nb = E.encode(n),
        b = typeof d == 'string' ? E.encode(d) : d,
        h = [20, 0, 0, 8, 0, 0, 0, 0, 33, 91, ...le(crc(b), 4), ...le(b.length, 4), ...le(b.length, 4), ...le(nb.length, 2), 0, 0];
      const l = [80, 75, 3, 4, ...h, ...nb];
      o.push(new Uint8Array(l), b);
      cd.push([80, 75, 1, 2, 20, 0, ...h, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...le(off, 4), ...nb]);
      off += l.length + b.length;
    });
    const c = cd.flat();
    o.push(
      new Uint8Array([
        ...c,
        80,
        75,
        5,
        6,
        0,
        0,
        0,
        0,
        ...le(files.length, 2),
        ...le(files.length, 2),
        ...le(c.length, 4),
        ...le(off, 4),
        0,
        0
      ])
    );
    const N = o.reduce((s, x) => s + x.length, 0),
      r = new Uint8Array(N);
    let i = 0;
    o.forEach(x => {
      r.set(x, i);
      i += x.length;
    });
    return r;
  }
  return {
    piece,
    derive,
    fill,
    falta,
    notes,
    layout,
    syl,
    draw,
    events,
    check,
    hint,
    ident,
    slices,
    tl,
    total,
    split,
    toText,
    musicxml,
    midi,
    zip,
    RNG,
    VN,
    nm,
    playable,
    blen
  };
})();
