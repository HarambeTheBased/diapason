/* ===== INTERFAZ 1: utilidades, navegación y componentes comunes ===== */
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sv = (h, v = 32) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${h}</svg>`,
  ln = (d, w = 2.8) =>
    `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ico = {
  play: sv(
    '<path d="M10 5.6v20.8a1.6 1.6 0 0 0 2.4 1.4l17-10.4a1.6 1.6 0 0 0 0-2.8l-17-10.4A1.6 1.6 0 0 0 10 5.6z" fill="currentColor" transform="translate(-2)"/>'
  ),
  stop: sv('<rect x="7" y="7" width="18" height="18" rx="3" fill="currentColor"/>'),
  ok: sv(ln('M7 17l6.5 6.5L25 10', 4.6)),
  atras: sv(ln('M19 7l-9 9 9 9', 4)),
  mas: sv(ln('M13 7l9 9-9 9', 4)),
  izq: sv('<path d="M22 6.5v19a1.5 1.5 0 0 1-2.4 1.2L7.5 17.2a1.5 1.5 0 0 1 0-2.4L19.6 5.3A1.5 1.5 0 0 1 22 6.5z" fill="currentColor"/>'),
  der: sv('<path d="M10 6.5v19a1.5 1.5 0 0 0 2.4 1.2l12.1-9.5a1.5 1.5 0 0 0 0-2.4L12.4 5.3A1.5 1.5 0 0 0 10 6.5z" fill="currentColor"/>'),
  sube: sv(ln('M16 26V7M8 14.5L16 6.5l8 8', 4)),
  baja: sv(ln('M16 6v19M8 17.5l8 8 8-8', 4)),
  mete: sv(ln('M16 7v18M7 16h18', 4)),
  borra: sv(ln('M11.5 7H27v18H11.5L4 16zM15 12.5l7 7M22 12.5l-7 7', 2.8)),
  desh: sv(ln('M11 6L5 12l6 6M5.5 12H19a7 7 0 0 1 0 14h-6', 3.6)),
  cor: sv('<path d="M16 27.5S4 20.5 4 12.2A6.7 6.7 0 0 1 16 8.1a6.7 6.7 0 0 1 12 4.1c0 8.3-12 15.3-12 15.3z" fill="currentColor"/>'),
  percha: sv(ln('M16 12v-1.5a3.5 3.5 0 1 0-3.5-3.5M16 12L3.5 21.5c-1.5 1.2-.7 3.5 1.2 3.5h22.6c1.9 0 2.7-2.3 1.2-3.5z', 3)),
  llave: sv(
    '<path d="M9 14v-4a7 7 0 0 1 14 0v4h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zm4 0h6v-4a3 3 0 0 0-6 0z" fill="currentColor"/>'
  ),
  // un icono por sección, plano y con su color
  hoy: sv(
    '<path d="M11.4 4h9.2l5.9 22.6a2 2 0 0 1-2 2.4h-17a2 2 0 0 1-2-2.4z" fill="#1877C2"/><path d="M7.4 21h17.2l1.9 6.2a2 2 0 0 1-2 1.8h-17a2 2 0 0 1-2-1.8z" fill="#115A95"/><path d="M16 21l6.6-14.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="20.3" cy="11.6" r="3" fill="#FFC02E"/>'
  ),
  mastil: sv(
    '<rect x="8" y="3" width="16" height="26" rx="3.5" fill="#8A5636"/><path d="M8 10.5h16M8 17.5h16M8 24.5h16" stroke="#E9D8BC" stroke-width="2"/><path d="M13.2 3v26M18.8 3v26" stroke="#F4EBD7" stroke-width="1.3"/><circle cx="13.2" cy="14" r="3.3" fill="#F5A81C"/><circle cx="18.8" cy="21" r="3.3" fill="#F5A81C"/>'
  ),
  armonia: sv(
    '<path d="M21.2 25V4.5" stroke="#6E3487" stroke-width="2.6" stroke-linecap="round"/><g fill="#9349B2"><ellipse cx="15.2" cy="25.6" rx="6.2" ry="3.9" transform="rotate(-14 15.2 25.6)"/><ellipse cx="15.2" cy="16.2" rx="6.2" ry="3.9" transform="rotate(-14 15.2 16.2)"/><ellipse cx="15.2" cy="6.8" rx="6.2" ry="3.9" transform="rotate(-14 15.2 6.8)"/></g>'
  ),
  tocar: sv(
    '<g transform="rotate(42 16 16)"><rect x="14" y="-3" width="4" height="17" rx="1.6" fill="#8A5636"/><rect x="12.6" y="-5" width="6.8" height="5" rx="1.6" fill="#593621"/><circle cx="16" cy="15.6" r="6" fill="#D63F2E"/><circle cx="16" cy="24" r="8" fill="#D63F2E"/><circle cx="16" cy="19.6" r="3" fill="#6E170D"/><rect x="12.4" y="26" width="7.2" height="2.2" rx="1" fill="#6E170D"/></g>'
  ),
  componer: sv(
    '<path d="M3 9h26M3 15h26M3 21h26M3 27h26" stroke="#0C8570" stroke-opacity=".38" stroke-width="2" stroke-linecap="round"/><path d="M9.5 20.5L22.6 5.6a2.6 2.6 0 0 1 3.6-.2l1.4 1.2a2.6 2.6 0 0 1 .2 3.6L14.7 25.1 8 27z" fill="#0C8570"/><path d="M8 27l1.5-6.5 5.2 4.6z" fill="#FFC02E"/>'
  ),
  estudio: sv(
    '<ellipse cx="16" cy="28.5" rx="11" ry="2.2" fill="#000" opacity=".12"/><path d="M14.4 28.5l.8-9h1.6l.8 9z" fill="#7A4E33"/><path d="M16 2l8 10H8z" fill="#6BB13B"/><path d="M16 7.5l10 12H6z" fill="#4A7C1A"/><path d="M16 2l8 10h-8zM16 12v7.5h10L19.8 12z" fill="#355F12" opacity=".55"/>'
  ),
  mano: sv(
    '<path d="M10 17V7.5a2 2 0 0 1 4 0V15m0-9.5a2 2 0 0 1 4 0V15m0-8a2 2 0 0 1 4 0v9m0-5.5a2 2 0 0 1 4 0V20c0 5-3 8.5-8 8.5-4.5 0-6.5-2-8.5-5.5L5.8 17.6a2 2 0 0 1 3.4-2.1L10 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'
  ),
  marca: sv(
    '<path d="M19 4l9 9-10 10-9-9z" fill="currentColor"/><path d="M9 14l9 9-3 3H9l-3-3z" fill="currentColor" opacity=".55"/>' +
      ln('M4 29h13', 2.8)
  ),
  dedo: sv(
    '<circle cx="16" cy="16" r="12.5" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M13 12.5l4-2.5v12.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  pas: sv(
    '<rect x="4" y="7" width="24" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-dasharray="5 3.6"/><path d="M16 11.5v5.5M16 20.5v.1" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'
  ),
  letra: sv(
    '<path d="M6 5h20a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H15l-6 6v-6H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/>' +
      ln('M10 11h12M10 16h8', 2.6)
  ),
  goma: sv(
    '<path d="M18.5 5l8.5 8.5-11 11H9.5L5 20a2 2 0 0 1 0-2.8z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/>' +
      ln('M12 11.5l8.5 8.5M9 28.5h18', 2.6)
  ),
  tec: sv(ln('M12.2 4.5h7.6l5 21.4a1.6 1.6 0 0 1-1.6 2H8.8a1.6 1.6 0 0 1-1.6-2zM16 21.5L22.5 9M9 21.5h14')),
  mas2: sv(ln('M9 4h14v24H9zM9 12h14M9 20h14M16 4v24', 2.6) + '<circle cx="16" cy="16" r="3.2" fill="currentColor"/>'),
  imp: sv(ln('M3.5 19c3.6 0 3.6-11 7.2-11s3.6 16 7.2 16 3.6-11 7.2-11h3', 3.4)),
  arm: sv(
    ln('M7 6h18v21H7zM13 6v21M19 6v21M7 13h18M7 20h18', 2.2) +
      '<g fill="currentColor"><circle cx="13" cy="16.5" r="2.9"/><circle cx="19" cy="9.5" r="2.9"/><circle cx="19" cy="23.5" r="2.9"/></g>'
  ),
  tema: sv(
    ln('M11.5 24V8.5L25 5.5V21', 3) +
      '<g fill="currentColor"><ellipse cx="8" cy="24.2" rx="4.8" ry="3.8"/><ellipse cx="21.5" cy="21.2" rx="4.8" ry="3.8"/></g>'
  ),
  com: sv('<path d="M6 21.5L20.8 6a3 3 0 0 1 4.3 0l1 1a3 3 0 0 1 0 4.2L11 26.4 4.6 28z" fill="currentColor"/>'),
  copa: sv(
    '<path d="M9 4h14v8a7 7 0 0 1-14 0z" fill="currentColor"/>' +
      ln('M9 7H4.5v2a5 5 0 0 0 5 5M23 7h4.5v2a5 5 0 0 1-5 5M16 19v5M10.5 27h11', 2.8)
  ),
  bus: sv(
    '<path d="M6 8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="currentColor"/><rect x="9" y="8.5" width="14" height="7.5" rx="1.6" fill="var(--c)"/><circle cx="10.8" cy="20.5" r="1.7" fill="var(--c)"/><circle cx="21.2" cy="20.5" r="1.7" fill="var(--c)"/><path d="M9 25h4v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1zM19 25h4v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z" fill="currentColor"/>'
  ),
  guit: sv(
    '<g transform="rotate(42 16 16)" fill="currentColor"><rect x="14.2" y="-3" width="3.6" height="17" rx="1.6"/><rect x="12.8" y="-5" width="6.4" height="5" rx="1.6"/><path d="M16 9.4a6 6 0 0 1 5.4 8.7 8 8 0 1 1-10.8 0A6 6 0 0 1 16 9.4z"/></g><circle cx="13.2" cy="18.4" r="2.6" fill="var(--c)"/>'
  ),
  tuerca: sv(
    '<path d="M16 2.8l2.3.2.8 3.3 2.2.9 2.9-1.8 3.2 3.2-1.8 2.9.9 2.2 3.3.8v4.6l-3.3.8-.9 2.2 1.8 2.9-3.2 3.2-2.9-1.8-2.2.9-.8 3.3h-4.6l-.8-3.3-2.2-.9-2.9 1.8-3.2-3.2 1.8-2.9-.9-2.2-3.3-.8v-4.6l3.3-.8.9-2.2-1.8-2.9 3.2-3.2 2.9 1.8 2.2-.9.8-3.3zM16 12a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2z" fill="currentColor" fill-rule="evenodd"/>'
  ),
  llama: sv(
    '<path d="M17.5 2.5c1 5.5 7.5 8 7.5 16a9 9.5 0 0 1-18 .5c0-4 2-6 3.5-8 .5 2 1.5 3 2.5 3 .5-4 1.5-8 4.5-11.5z" fill="#F0642F"/><path d="M16.2 28.5a5 5 0 0 1-5-5.2c0-3 2.8-4.3 4-7.3 2 1.7 6 4.2 6 7.5a5 5 0 0 1-5 5z" fill="#FFC02E"/>'
  ),
  punto: sv(
    '<circle cx="16" cy="16" r="13" fill="#FFC02E"/><circle cx="16" cy="16" r="10" fill="#F5A81C"/><path d="M14.8 21.5V10.5l6.2-1.5v3.4l-3.8.9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="12.7" cy="21.4" rx="3" ry="2.4" fill="#fff"/>'
  ),
  escudo: sv(
    '<path d="M16 3l11 3.5v9c0 7-5 11.5-11 13.5C10 27 5 22.5 5 15.5v-9z" fill="#1877C2"/><path d="M16 3l11 3.5v9c0 7-5 11.5-11 13.5z" fill="#115A95"/>'
  )
};
// Púas de colores que caen al terminar algo
const fiesta = (n = 28, que) => {
  if (!St.S.set.fx || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const k = que || St.S.tie.on.con || 'pua',
    d = document.createElement('div');
  d.className = 'conf ' + k;
  d.setAttribute('aria-hidden', 'true');
  const cs = ['#1877C2', '#F5A81C', '#9349B2', '#D63F2E', '#0C8570', '#FFC02E'];
  d.innerHTML = [...Array(n)]
    .map(
      (_, i) =>
        `<i style="left:${Math.random() * 100}%;--k:${cs[i % 6]};animation-delay:${(Math.random() * 0.6).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.3).toFixed(2)}s;--g:${Math.round(Math.random() * 720 - 360)}deg;--d:${Math.round(Math.random() * 80 - 40)}px">${k == 'nota' ? '♩' : k == 'llama' ? ico.llama : ''}</i>`
    )
    .join('');
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 3400);
};
const App = { stack: [{ v: 'hoy' }], views: {}, seq: null, wake: null };
const cur = () => App.stack[App.stack.length - 1];
const halt = () => Au.stop();
function go(v, a, rep) {
  halt();
  closeM();
  if (App.views[v]?.tab) App.stack = [{ v, a }];
  else if (rep) App.stack[App.stack.length - 1] = { v, a };
  else App.stack.push({ v, a });
  render(1);
}
function back() {
  halt();
  closeM();
  if (App.stack.length > 1) App.stack.pop();
  else App.stack = [{ v: 'hoy' }];
  render(1);
}
function render(top) {
  const c = cur(),
    V = App.views[c.v],
    m = $('#v'),
    r = V.f(c.a) || {},
    y = m.scrollTop;
  $('#ti').innerHTML = r.t || 'Diapasón';
  $('#ti').className = $('#ti').textContent.length > 14 ? 'lg' : '';
  const prev = App.stack[App.stack.length - 2];
  $('#bk').hidden = !prev;
  if (prev) $('#bk').innerHTML = ico.atras + '<span>' + (App.views[prev.v].n || 'Atrás') + '</span>';
  $('#rt').innerHTML = r.r || `<button class="nb ic" data-go="ajustes" aria-label="Ajustes">${ico.tuerca}</button>`;
  if (c.v == 'ajustes') $('#rt').innerHTML = '';
  const root = V.tab ? c.v : App.stack[0].v;
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.go == root));
  $('#app').classList.toggle('full', !!V.full);
  document.body.dataset.s = V.sec || root;
  document.body.dataset.v = c.v;
  m.className = V.full ? 'fullv' : '';
  m.innerHTML = r.h || '';
  m.scrollTop = top ? 0 : y;
  if (V.tab)
    try {
      if (location.hash.slice(1) != c.v) location.replace('#' + c.v);
    } catch (e) {}
  if (r.on) r.on(m);
  if (c.v != 'bus') arranca();
  Fo.pinta();
}
// --- modal tipo hoja ---
function modal(t, h, on) {
  App.cierra = null;
  $('#mo').innerHTML =
    `<div class="sh" role="dialog" aria-label="${esc(t)}"><div class="bar"><span></span><h2>${esc(t)}</h2><button class="nb" data-close>Cerrar</button></div><div class="mb">${h}</div></div>`;
  $('#mo').hidden = false;
  if (on) on($('#mo .mb'));
}
function closeM() {
  const f = App.cierra;
  App.cierra = null;
  $('#mo').hidden = true;
  $('#mo').innerHTML = '';
  if (f) f();
}
let tt;
function toast(h, ms = 2200) {
  const t = $('#to');
  t.innerHTML = h;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), ms);
}
const ask = (t, q, ok, yes = 'Aceptar') =>
  modal(
    t,
    `<p>${q}</p><div class="btns"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="yes">${yes}</button></div>`,
    e =>
      ($('#yes', e).onclick = () => {
        closeM();
        ok();
      })
  );
async function copy(t, m = 'Copiado') {
  try {
    await navigator.clipboard.writeText(t);
    toast(m);
  } catch (e) {
    modal('Copiar', `<p>Selecciona y copia:</p><textarea class="ta" rows="8" readonly>${esc(t)}</textarea>`, x =>
      $('textarea', x).select()
    );
  }
}
// entrega un archivo: hoja de compartir en el móvil, descarga en el ordenador
async function entrega(b, n, compartir) {
  const f = new File([b], n, { type: b.type });
  if (compartir && navigator.canShare?.({ files: [f] }))
    try {
      await navigator.share({ files: [f] });
      return;
    } catch (e) {
      if (e.name == 'AbortError') return;
    }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = n;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
  toast('Guardado en Descargas');
}
const xp = n => {
  const l = St.xp(n);
  if (l) {
    gana(40, 1);
    premio({
      k: 'hoy',
      ic: 'copa',
      pre: `Nivel ${l.i + 1}`,
      t: l.n,
      d: l.nx ? `Siguiente: ${l.nx}, a ${l.left} puntos.` : 'Has llegado arriba del todo.',
      co: 40,
      gr: 1
    });
  }
  return l;
};
// Pantalla encendida mientras tocas. Si el navegador no tiene wakeLock, un vídeo mudo de 4 s en bucle hace lo mismo
const VID =
  'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAa5bW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAD6AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAot0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAD6AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAEAAAABAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAA+gAAAAAAABAAAAAAIDbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAABAABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABrm1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAW5zdGJsAAAAunN0c2QAAAAAAAAAAQAAAKphdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAEAAQABIAAAASAAAAAAAAAABDExhdmMgbGlieDI2NAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAAMGF2Y0MBQsAK/+EAGGdCwAqmERCbARAAAAMAEAAAAwBA8SJhGAEABWjIQjLIAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAAAAAAABb4AAAW+AAAAGHN0dHMAAAAAAAAAAQAAAAgAACAAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAAcc3RzYwAAAAAAAAABAAAAAQAAAAEAAAABAAAANHN0c3oAAAAAAAAAAAAAAAgAAAKZAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAADBzdGNvAAAAAAAAAAgAAAb+AAAJtwAACeEAAAoLAAAKNQAACl8AAAqFAAAKrwAAA310cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAD6AAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAA+gAAAEAAABAAAAAAL1bWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAA+gAAA/gBVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAACoG1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAACZHN0YmwAAAB+c3RzZAAAAAAAAAABAAAAbm1wNGEAAAAAAAAAAQAAAAAAAAAAAAEAEAAAAAA+gAAAAAAANmVzZHMAAAAAA4CAgCUAAgAEgICAF0AVAAAAAAAfQAAAAhkFgICABRQIVuUABoCAgAECAAAAFGJ0cnQAAAAAAAAfQAAAAhkAAAAgc3R0cwAAAAAAAAACAAAAPwAABAAAAAABAAACAAAAAEBzdHNjAAAAAAAAAAQAAAABAAAAAQAAAAEAAAACAAAACAAAAAEAAAAHAAAABwAAAAEAAAAIAAAACAAAAAEAAAEUc3RzegAAAAAAAAAAAAAAQAAAABUAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAA0c3RjbwAAAAAAAAAJAAAG6QAACZcAAAnBAAAJ6wAAChUAAAo/AAAKaQAACo8AAAq5AAAAGnNncGQBAAAAcm9sbAAAAAIAAAAB//8AAAAcc2JncAAAAAByb2xsAAAAAQAAAEAAAAABAAAAPXVkdGEAAAA1bWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAIaWxzdAAAAAhmcmVlAAAD+G1kYXTeAgBMYXZjNjAuMzEuMTAyAAIwQA4AAAJ8BgX//3jcRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY0IHIzMTA4IDMxZTE5ZjkgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDIzIC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MTYgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MToweDEzMSBtZT11bWggc3VibWU9MTAgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0yNCBjaHJvbWFfbWU9MSB0cmVsbGlzPTIgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz0yIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBzdGl0Y2hhYmxlPTEgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD04IGtleWludF9taW49MSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTggcmM9Y3JmIG1idHJlZT0xIGNyZj00NS4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAAFWWIgheTFAAEUW+++uuuuuuuuuuuvAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABkGaHC8IwAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABkGaKgvCMAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABkGaOwvCMAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABkGaSQfCMAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABkGaWUfCMAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcAAAAGQZpph8IwARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcAAAAGQZp5xcIwARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAc=';
let wkT;
async function awake(on) {
  clearTimeout(wkT);
  if (!on) {
    App.wake?.release();
    App.wake = null;
    return;
  }
  wkT = setTimeout(() => awake(Au.on || foVivo() || (cur().v == 'sesion' && Date.now() - (App.tq || 0) < 6e5)), 60000);
  if (App.wake) return;
  const ua = navigator.userAgent;
  if (navigator.wakeLock && document.featurePolicy?.allowsFeature('screen-wake-lock') !== false)
    try {
      App.wake = await navigator.wakeLock.request('screen');
      return;
    } catch (e) {}
  if (/iP(hone|ad|od)/.test(ua) && !/Safari\//.test(ua)) return; // dentro de algunas apps de iPhone el vídeo saltaría a pantalla completa
  let v = $('#wk');
  if (!v) {
    v = document.createElement('video');
    v.id = 'wk';
    v.playsInline = true;
    v.setAttribute('aria-hidden', 'true');
    v.src = VID;
    v.ontimeupdate = () => {
      if (v.currentTime > 3) v.currentTime = 0.1;
    };
    document.body.append(v);
  }
  App.wake = {
    release() {
      v.pause();
    }
  };
  v.play().catch(() => {
    App.wake = null;
  });
}
Au.hook = () => {
  if (cur().v != 'bus') awake(true);
};
addEventListener(
  'pointerdown',
  () => {
    App.tq = Date.now();
  },
  true
);
// --- filas y botones ---
const row = (t, s, a, x = {}) =>
  `<button class="row" ${a}><span class="rt">${x.i || ''}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></span>${x.v != null ? `<em>${x.v}</em>` : ''}${x.nc ? '' : '<i class="cv"></i>'}</button>`;
const grp = (h, rows, f) =>
  `${h ? `<h3 class="gh">${h}</h3>` : ''}<div class="grp">${Array.isArray(rows) ? rows.join('') : rows}</div>${f ? `<p class="gf">${f}</p>` : ''}`;
const seg = (id, op, v) =>
  `<div class="seg" data-seg="${id}">${op.map(([k, t]) => `<button data-k="${k}" class="${k == v ? 'on' : ''}" aria-pressed="${k == v}">${t}</button>`).join('')}</div>`;
const sel = (id, op, v, l) =>
  `<label class="sel"><span>${l}</span><select id="${id}">${op.map(([k, t]) => `<option value="${esc(k)}" ${k == v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
const bindSeg = (e, id, f) => {
  const s = $(`[data-seg="${id}"]`, e);
  if (s)
    s.onclick = x => {
      const b = x.target.closest('button');
      if (!b) return;
      $$('button', s).forEach(q => {
        q.classList.toggle('on', q == b);
        q.setAttribute('aria-pressed', q == b);
      });
      f(b.dataset.k);
    };
};
const KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].map(k => [
  k,
  T.name(T.note(k), 1) + ' (' + T.pretty(k) + ')'
]);
const lat = n => T.name(typeof n == 'string' ? T.note(n) : n, St.S.set.lat);
const C = c => T.chtml(c, St.S.set.cif);
// --- barra de transporte: tempo + play. o:{bpm,play(bpm)→seq,count} ---
function tbar(e, o) {
  let bpm = o.bpm,
    on = false;
  e.className = 'tb';
  e.innerHTML = `<button class="pl" aria-label="Tocar">${ico.play}</button><div class="tm"><button data-d="-4" aria-label="Más lento">−</button><span><b>${bpm}</b><small>♩ por minuto</small></span><button data-d="4" aria-label="Más rápido">+</button></div><div class="cpn">${pua('feliz', 42, { din: 1 })}<div class="cn" aria-live="off"></div></div>`;
  const P = $('.pl', e),
    show = v => {
      on = v;
      P.innerHTML = v ? ico.stop : ico.play;
      P.classList.toggle('on', v);
      P.setAttribute('aria-label', v ? 'Parar' : 'Tocar');
      if (!v) {
        $('.cn', e).textContent = '';
        $('.cpn', e).classList.remove('cta');
      }
    };
  const api = {
    get bpm() {
      return bpm;
    },
    set bpm(v) {
      bpm = v;
      $('b', e).textContent = v;
    },
    get on() {
      return on;
    },
    start() {
      const s = o.play(bpm, {
        onCount: n => {
          $('.cn', e).textContent = n;
          $('.cpn', e).classList.add('cta');
        },
        onStop: () => show(false)
      });
      if (s) show(true);
      return s;
    },
    stop() {
      Au.stop();
      show(false);
    },
    beat(b, n = 4) {
      const c = $('.cn', e);
      if (!c) return;
      $('.cpn', e).classList.remove('cta');
      c.innerHTML =
        n > 6 ? `<small>${(b % n) + 1} de ${n}</small>` : [...Array(n)].map((_, i) => `<i class="${i == b % n ? 'on' : ''}"></i>`).join('');
    }
  };
  P.onclick = () => (on ? api.stop() : api.start());
  $$('[data-d]', e).forEach(b => {
    const st = () => {
      bpm = Math.max(40, Math.min(240, bpm + +b.dataset.d));
      $('b', e).textContent = bpm;
      if (Au.cur && on) Au.cur.setBpm(bpm);
      o.change && o.change(bpm);
    };
    let t;
    b.onclick = st;
    b.onpointerdown = () => {
      t = setTimeout(() => {
        t = setInterval(st, 110);
      }, 420);
    };
    b.onpointerup = b.onpointerleave = () => {
      clearTimeout(t);
      clearInterval(t);
    };
  });
  return api;
}
// --- rejilla de acordes ---
const grid = pr =>
  `<div class="cg">${pr.map((b, i) => `<div data-b="${i}">${b.map(c => `<span data-t="${c.t}">${C(c.s)}</span>`).join('')}</div>`).join('')}</div>`;
// notas del acorde dentro de una ventana de trastes
const chDots = (c, lo, hi) => {
  const t = {};
  T.tones(c).forEach(z => (t[T.pc(z.n)] = z));
  const o = [];
  for (let s = 6; s; s--)
    for (let f = lo; f <= hi; f++) {
      const z = t[T.mod(T.fm(s, f), 12)];
      if (z) o.push({ s, f, g: z.g, t: T.gname(z.g) });
    }
  return o;
};
const posDots = (L, lab) => L.map(z => ({ s: z.s, f: z.f, g: z.g, t: lab == 'n' ? T.name(z.n, St.S.set.lat) : T.gname(z.g) }));
const span = L => {
  const f = L.map(z => z.f);
  let lo = Math.min(...f),
    hi = Math.max(...f);
  while (hi - lo < 4) hi++;
  return [lo, hi];
};
const nk = o => Sc.neck({ left: St.S.set.left, ...o });
// --- ejercicio técnico → partitura + eventos ---
const EX = {
  perm: ['1 2 3 4', '1 3 2 4', '1 2 4 3', '4 3 2 1', '1 4 2 3', '2 1 4 3'],
  rh: ['p i m a p i m a', 'p a m i p a m i', 'p i m a m i p i', 'p i m i a i m i', 'p m i m a m i m', 'p i a i m i a i'],
  ar: ['maj7', '7', 'm7', 'm7b5', 'dim7']
};
const OPEN = {
  C: [null, 3, 2, 0, 1, 0],
  Am: [null, 0, 2, 2, 1, 0],
  Dm: [null, null, 0, 2, 3, 1],
  Em: [0, 2, 2, 0, 0, 0],
  F: [1, 3, 3, 2, 1, 1],
  G: [3, 2, 0, 0, 0, 3],
  G7: [3, 2, 0, 0, 0, 1],
  E7: [0, 2, 0, 1, 0, 0],
  A7: [null, 0, 2, 0, 2, 0],
  D7: [null, null, 0, 2, 1, 2],
  Cmaj7: [null, 3, 2, 0, 0, 0],
  Fm6: [1, null, 0, 1, 1, 1],
  B7: [null, 2, 1, 2, 0, 2]
};
const exName = id =>
  id[0] == 'H'
    ? `Hanon nº ${id.slice(1)}`
    : id[0] == 'R'
      ? `Mano derecha ${+id.slice(1) + 1}`
      : id[0] == 'X'
        ? `Cromático ${EX.perm[id.slice(1)].replace(/ /g, '-')}`
        : `Arpegio ${T.qsym(EX.ar[id.slice(1)])}`;
function exBuild(id, { root = 'C', sc = 'ionian', sh = 'E', dir = 1, ch } = {}) {
  const n = id.slice(1);
  let bars = [],
    key = 'C',
    L = [];
  const N = (s, f, nn, g) => ({ p: [T.written({ n: nn, m: T.fm(s, f) })], d: 8, dt: 0, b: 0.5, tab: [[s, f]], m: T.fm(s, f), s, fr: f, g });
  if (id[0] == 'H') {
    L = T.pos(root, sc, sh);
    key = T.sig(root, sc);
    const x = T.pattern(T.HAN[n], root, sc, sh, dir);
    bars = x.bars.map(b => b.map(z => N(z.s, z.f, z.n, z.g)));
    const e = x.end;
    bars.push([{ ...N(e.s, e.f, e.n, e.g), d: 1, b: 4 }]);
  } else if (id[0] == 'X') {
    const pf = 5,
      pm = EX.perm[n].split(' ').map(Number),
      q = [];
    const ss = dir > 0 ? [6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6];
    ss.forEach(s =>
      pm.forEach(k => {
        const f = pf + k - 1,
          m = T.fm(s, f);
        q.push(N(s, f, T.note(T.SHN[m % 12])));
      })
    );
    while (q.length) bars.push(q.splice(0, 8));
    L = bars.flat().map(z => ({ s: z.s, f: z.fr, g: '2', n: T.note(T.SHN[z.m % 12]) }));
  } else if (id[0] == 'R') {
    const cs = ch || ['C', 'G7', 'C', 'G7'],
      pt = EX.rh[n].split(' '),
      op = cs.every(c => OPEN[c]),
      cq = T.chain(cs, 'four');
    cs.forEach((c, ci) => {
      const v = op ? OPEN[c] : cq[ci],
        on = v.map((f, i) => (f == null ? null : [6 - i, f])).filter(Boolean),
        b = on[0],
        top = on.slice(-3);
      bars.push(
        pt.map(x => {
          const [s, f] = x == 'p' ? b : top[{ i: 0, m: 1, a: 2 }[x]],
            m = T.fm(s, f),
            t = T.tones(c).find(z => T.pc(z.n) == T.mod(m, 12));
          return { ...N(s, f, t ? t.n : T.note(T.FL[m % 12]), t && t.g), rh: x };
        })
      );
    });
    if (!ch) bars.push([{ ...bars[0][0], d: 1, b: 4 }]);
    L = [];
    key = 'C';
  } else {
    const q = EX.ar[n];
    L = T.pos(root, T.Q[q], sh);
    key = T.sig(root, { maj7: 'ionian', 7: 'mixolydian', m7: 'dorian', m7b5: 'locrian', dim7: 'locrian' }[q]);
    const i0 = L.findIndex(z => z.g == '1'),
      u = L.slice(Math.max(0, i0)),
      q2 = [...u, ...u.slice(0, -1).reverse()].map(z => N(z.s, z.f, z.n, z.g));
    while (q2.length) bars.push(q2.splice(0, 8));
  }
  let i = 0;
  bars.forEach(b => b.forEach(z => (z.id = i++)));
  const ev = [];
  let t = 0;
  bars.forEach(b => {
    b.forEach(z => {
      ev.push({ t, d: z.b * 0.95, i: 'gtr', m: z.m, v: 0.62, ix: [z.id] });
      t += z.b;
    });
    t = Math.ceil(t / 4 - 1e-6) * 4;
  });
  return { bars, key, L, ev, len: t };
}
function uiEx(e, o) {
  let { id, root, sc, sh } = o,
    dir = 1,
    guide = 1,
    all = !o.short;
  const best = () => St.S.ex[id]?.b || o.bpm || 72;
  const draw = () => {
    const x = exBuild(id, { root, sc, sh, dir }),
      H = id[0] == 'H',
      A = id[0] == 'A';
    e.innerHTML = `${
      o.sel === 0
        ? ''
        : `<div class="opts">${
            H || A
              ? sel('xr', KEYS, root, 'Tono') +
                sel(
                  'xs',
                  ['C', 'A', 'G', 'E', 'D'].map(s => [s, 'Forma ' + s]),
                  sh,
                  'Forma'
                )
              : ''
          }${
            H
              ? sel(
                  'xc',
                  ['ionian', 'dorian', 'mixolydian', 'aeolian', 'harmonic', 'melodic'].map(s => [s, T.SC[s][1]]),
                  sc,
                  'Escala'
                )
              : ''
          }</div>`
    }<div class="sheet" id="pt"></div>${x.L.length ? `<div class="nkw">${(([lo, hi]) => nk({ lo, hi, dots: posDots(x.L) }))(span(x.L))}</div>` : ''}<div id="tb"></div><div class="tg">${id[0] != 'R' ? `<button class="chip" id="dr">${dir > 0 ? 'Subiendo' : 'Bajando'}</button>` : ''}<button class="chip ${guide ? 'on' : ''}" id="gu">Guitarra guía</button></div>`;
    const bs = x.bars,
      R = Sc.engrave(
        $('#pt', e),
        { staves: [{ clef: 'treble', oct: 1, voices: [bs], ...(St.S.set.tab ? { tab: bs } : {}) }], key: x.key, ts: [4, 4], n: bs.length },
        { scale: 0.8, nums: 1 }
      );
    if (id[0] == 'R' && bs[0][0].rh) {
      bs[0].forEach(z => {
        const h = R.hits.find(q => q.id == z.id);
        if (h) Sc.text(R.svg, h.x - 3, 12, z.rh, { 'font-size': 11, 'font-style': 'italic' });
      });
    }
    const nd = {};
    $$('.dt', e).forEach(d => (nd[d.dataset.k] = d));
    const byId = {};
    bs.flat().forEach(z => (byId[z.id] = z));
    const tb = tbar($('#tb', e), {
      bpm: best(),
      play: (bpm, h) =>
        Au.play({
          gen: () => ({ len: x.len, ev: x.ev.map(v => ({ ...v, mute: !guide })) }),
          bpm,
          count: 4,
          click: 0.5,
          loops: 0,
          ...h,
          onBeat: b => tb.beat(b),
          onEv: (v, on) =>
            v.ix.forEach(i => {
              Sc.on(R, i, on);
              const z = byId[i],
                d = nd[z.s + '.' + z.fr];
              if (d) d.classList.toggle('lit', !!on);
            })
        }),
      change: b => o.onBpm && o.onBpm(b)
    });
    o.tb && o.tb(tb);
    $('#gu', e).onclick = () => {
      guide ^= 1;
      $('#gu', e).classList.toggle('on', !!guide);
      if (tb.on) {
        tb.stop();
        tb.start();
      }
    };
    const D = $('#dr', e);
    if (D)
      D.onclick = () => {
        tb.stop();
        dir = -dir;
        draw();
      };
    [
      ['xr', v => (root = v)],
      ['xs', v => (sh = v)],
      ['xc', v => (sc = v)]
    ].forEach(([k, f]) => {
      const s = $('#' + k, e);
      if (s)
        s.onchange = () => {
          Au.stop();
          f(s.value);
          o.onSel && o.onSel({ root, sh, sc });
          draw();
        };
    });
  };
  draw();
}
// --- pista de acompañamiento ---
const STY = [
  ['swing', 'Swing'],
  ['balada', 'Balada'],
  ['bossa', 'Bossa'],
  ['funk', 'Funk'],
  ['shuffle', 'Shuffle'],
  ['vals', 'Vals'],
  ['pedal', 'Pedal (órgano)']
];
function uiPista(e, o) {
  const P = o.pr ? PR[o.pr] : o.def;
  let k = o.k || P.k,
    st = o.st || P.st,
    sc = o.sc || P.sc,
    sh = o.sh || 'E',
    layer = o.layer || 'esc',
    parts = { bass: 1, ep: o.comp ?? 1, dr: 1 },
    beats = P.ts || 4,
    bpm = o.bpm || P.bpm;
  const draw = () => {
    const iv = T.ivl(P.k, k),
      pr = Band.trProg(Band.prog(P.ch, beats), iv),
      L = T.pos(k, sc, sh),
      [lo, hi] = span(L);
    e.innerHTML = `${o.cons ? `<div class="note"><b>Consigna</b> ${o.cons}</div>` : ''}<div class="sheet cgw">${grid(pr)}</div><div id="tb"></div><div class="nkw" id="nk"></div><p class="cap" id="cp"></p>${seg(
      'ly',
      [
        ['esc', 'Escala'],
        ['aco', 'Acorde que suena'],
        ['no', 'Nada']
      ],
      layer
    )}<div class="opts">${sel('pk', KEYS, k, 'Tono')}${sel(
      'pf',
      ['C', 'A', 'G', 'E', 'D'].map(s => [s, 'Forma ' + s]),
      sh,
      'Zona'
    )}${sel(
      'pc',
      Object.keys(T.SC).map(s => [s, T.SC[s][1]]),
      sc,
      'Escala'
    )}${sel('ps', STY, st, 'Estilo')}</div><div class="tg">${[
      ['bass', 'Bajo'],
      ['ep', 'Acordes'],
      ['dr', 'Batería']
    ]
      .map(([q, t]) => `<button class="chip ${parts[q] ? 'on' : ''}" data-p="${q}">${t}</button>`)
      .join('')}<button class="chip" id="mez">Mezcla</button></div>${P.so ? `<p class="gf">Misma rueda: ${P.so}.</p>` : ''}`;
    const paint = c => {
      $('#nk', e).innerHTML = layer == 'no' ? nk({ lo, hi }) : nk({ lo, hi, dots: layer == 'aco' && c ? chDots(c, lo, hi) : posDots(L) });
      $('#cp', e).innerHTML =
        layer == 'aco' && c
          ? `${C(c)} en la zona de ${lat(k)}, forma ${sh}`
          : `${lat(k)} ${T.SC[sc][1].toLowerCase()}, forma ${sh}, trastes ${lo}–${hi}`;
    };
    paint(layer == 'aco' ? pr[0][0].s : null);
    const cells = $$('.cg>div', e);
    let lc = null;
    const tb = tbar($('#tb', e), {
      bpm,
      change: b => (bpm = b),
      play: (b, h) =>
        Au.play({
          nom: P.t ? `${P.t} en ${lat(k)}` : 'Pista',
          mez: parts,
          gen: i => Band.make(pr, { beats, style: st, seed: i + 1, k, sc }),
          bpm: b,
          beats,
          count: beats,
          loops: 0,
          sw: ['swing', 'balada', 'shuffle', 'vals'].includes(st) ? 1 : 0,
          ...h,
          onBeat: q => {
            tb.beat(q, beats);
            const i = Math.floor(q / beats);
            cells.forEach((c, j) => c.classList.toggle('on', j == i));
            const c = [...pr[i]].reverse().find(c => c.t <= q % beats) || pr[i][0];
            if (c.s != lc) {
              lc = c.s;
              $$('span', cells[i]).forEach(s => s.classList.toggle('on', +s.dataset.t == c.t));
              if (layer == 'aco') paint(c.s);
            }
            if (q % 16 == 0 && q) cells[i].scrollIntoView({ block: 'nearest' });
          }
        })
    });
    o.tb && o.tb(tb);
    bindSeg(e, 'ly', v => {
      layer = v;
      paint(pr[0][0].s);
    });
    [
      ['pk', v => (k = v)],
      ['pf', v => (sh = v)],
      ['pc', v => (sc = v)],
      ['ps', v => (st = v)]
    ].forEach(
      ([i, f]) =>
        ($('#' + i, e).onchange = x => {
          const was = tb.on;
          tb.stop();
          f(x.target.value);
          draw();
          if (was) e._tb?.start();
        })
    );
    $$('[data-p]', e).forEach(
      b =>
        (b.onclick = () => {
          const q = b.dataset.p;
          parts[q] ^= 1;
          b.classList.toggle('on', !!parts[q]);
          if (tb.on) Au.parte(q, parts[q]);
        })
    );
    $('#mez', e).onclick = () => modal('Mezcla', uiMez(), onMez);
    e._tb = tb;
  };
  draw();
}
// volumen de cada instrumento, en marcha
const MEZ = [
    ['bass', 'Bajo'],
    ['ep', 'Acordes'],
    ['dr', 'Batería'],
    ['gtr', 'Guitarra y melodía']
  ],
  uiMez = () =>
    `<div class="grp">${MEZ.map(([k, t]) => `<div class="row"><span class="rt"><b>${t}</b></span><input type="range" data-mz="${k}" min="0" max="1.6" step=".05" value="${St.S.set.mez?.[k] ?? 1}" aria-label="${t}"></div>`).join('')}</div>`,
  onMez = e =>
    $$('[data-mz]', e).forEach(
      i =>
        (i.oninput = () => {
          const v = +i.value;
          St.S.set.mez = { ...St.S.set.mez, [i.dataset.mz]: v };
          Au.mezcla(i.dataset.mz, v);
          St.save();
        })
    );

/* ===== INTERFAZ 2: pantallas principales ===== */
const V = App.views,
  mes = () => MES[St.S.mes];
// porcentaje del mástil dominado (cuerdas × trastes 0–12)
const heat = () => {
  const h = [];
  for (let s = 1; s < 7; s++) for (let f = 0; f <= 12; f++) h.push({ s, f, v: St.mast(`n:${s}:${f}`) });
  return h;
};
const neckPc = () => {
  const h = heat();
  return Math.round((h.reduce((a, x) => a + x.v, 0) / h.length) * 100);
};
const WD = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
function week() {
  const t = new Date(),
    dw = (t.getDay() + 6) % 7,
    S = St.S;
  return `<div class="wk">${WD.map((d, i) => {
    const k = St.plus(St.iso(), i - dw),
      a = S.days[k];
    return `<div class="${i == dw ? 'hy' : ''}"><i class="${a?.x > 0 ? 'on' : a?.w ? 'wi' : ''}">${a?.x > 0 ? ico.ok : a?.w ? 'c' : ''}</i>${d}</div>`;
  }).join('')}</div>`;
}
// Lo que dice Púa en la portada
const dice = (S, ss, dn, m, wk) => {
  const r = St.rota(),
    nx = ss.b.find(b => !b.ok);
  if (!S.t && !dn)
    return [
      'normal',
      'Soy <b>Púa</b>. Coge la guitarra y toca el primer círculo. No puedo oírte: al acabar cada bloque, dime cómo ha ido.'
    ];
  if (!nx) {
    const t = sess(1);
    return ['feliz', `Sesión hecha. Mañana: ${t.b[0].s}.`];
  }
  if (r) return ['triste', `Se cortó tu racha de ${r.n} días. Haz hoy la sesión entera y la recuperas.`];
  {
    const f = faltan(),
      n = cl().t.filter(t => !t.ok).length;
    if (f != null && f < 2 && n)
      return [
        f ? 'normal' : 'feliz',
        `${f ? 'Mañana' : 'Hoy'} tienes clase y ${n == 1 ? 'queda una tarea' : `quedan ${n} tareas`}. Están en <b>Estudio</b>.`
      ];
  }
  if (!Object.keys(S.tie.own).length && S.co >= 40 && new Date().getMinutes() % 2)
    return ['feliz', `Tienes ${S.co} corcheas. Toca la moneda de arriba y vísteme.`];
  if (dn) return ['feliz', `Llevas ${dn} de ${ss.b.length}. Sigue con «${nx.t}».`];
  return ['normal', `<b>Esta semana</b><br>${m.sem[wk]}.`];
};
// Camino del día: un círculo por bloque, unidos por una cuerda
const IB = { tec: 'tec', mas: 'mas2', imp: 'imp', arm: 'arm', tema: 'tema', com: 'com' };
function camino(ss) {
  const H = 92,
    n = ss.b.length,
    off = i => Math.round(30 - 30 * Math.cos((i * Math.PI) / 3)),
    cx = i => 44 + off(i),
    cy = i => 48 + i * H,
    nx = ss.b.findIndex(b => !b.ok),
    all = nx < 0;
  let l = '';
  for (let i = 0; i < n; i++) {
    const ok = ss.b[i].ok && (i + 1 == n ? all : ss.b[i + 1].ok || i + 1 == nx);
    l += `<path d="M${cx(i)} ${cy(i)}C${cx(i)} ${cy(i) + H / 2} ${cx(i + 1)} ${cy(i) + H / 2} ${cx(i + 1)} ${cy(i + 1)}" class="${ok ? 'ok' : ''}"/>`;
  }
  const nod = (i, c, ic, t, sub, at) =>
    `<button class="nod ${c}" style="--x:${off(i)}px" ${at}><i class="dsc">${ic}</i>${c == 'ya' ? '<i class="tip">Empezar</i>' : ''}<span><b>${t}</b><small>${sub}</small></span></button>`;
  return `<div class="cam"><svg class="cue" width="110" height="${(n + 1) * H}" aria-hidden="true">${l}</svg>${ss.b.map((b, i) => nod(i, b.ok ? 'ok' : i == nx ? 'ya' : '', b.ok ? ico.ok : ico[IB[b.k]], b.t, `${b.s} · ${b.m} min`, `data-go="sesion" data-i="${i}"`)).join('')}${nod(n, 'fin ' + (all ? 'ok' : ''), ico.copa, all ? 'Sesión completa' : 'Meta de hoy', all ? 'Vuelve mañana o sigue en el bus' : '+30 puntos y un día más de racha', all ? 'data-go="sesion"' : 'disabled')}</div>`;
}
// resumen de estudio en la portada
const hoyEst = () => {
  const m = sumaF(s => s.d == St.iso()),
    n = cl().t.filter(t => !t.ok).length,
    p = piezas().reduce((a, p) => a + (p.pas || []).filter(q => (q.due || 0) <= Date.now()).length, 0);
  return `<button class="tile est" data-go="estudio">${ico.estudio}<b>${m ? `Hoy has estudiado ${hm(m)}` : 'Estudiar obras y técnica'}</b><small>${[cl().dw != null ? txF() : '', n ? `${n} ${n == 1 ? 'tarea' : 'tareas'}` : '', p ? `${p} ${p == 1 ? 'pasaje' : 'pasajes'}` : ''].filter(Boolean).join(' · ') || 'Cronómetro, clase y partituras'}</small></button>`;
};
V.hoy = {
  tab: 1,
  n: 'Hoy',
  f() {
    const S = St.S,
      ss = sess(),
      dn = ss.b.filter(b => b.ok).length,
      sk = St.streak(),
      lv = St.level(),
      m = mes(),
      g = S.goal[S.mes] || [],
      id0 = (new Date().getDate() * 3) % RETO.length,
      wk = Math.min(3, Math.floor((new Date(St.iso()) - new Date(S.mIni)) / 6048e5)),
      dc = dice(S, ss, dn, m, wk),
      left = ss.b.reduce((a, b) => a + (b.ok ? 0 : b.m), 0),
      v = S.vu;
    return {
      t: `<button class="st ${S.days[St.iso()]?.x > 0 ? 'viva' : 'apag'}" data-go="logros" aria-label="Racha: ${sk} días">${ico.llama}${sk}</button><button class="st" data-go="tienda" aria-label="${S.co} corcheas. Tienda">${ico.punto}<span id="nco">${S.co}</span></button><button class="st" data-go="tienda" data-arg="ext:comodin" aria-label="${S.wild} comodines de racha">${ico.escudo}${S.wild}</button>`,
      h: `<button class="uni" data-go="plan"><span><small>Mes ${S.mes + 1} · semana ${wk + 1}</small><b>${m.t}</b></span><em>Plan</em></button>
 <div class="dos"><button class="tile" data-go="sesion">${ico.guit}<b>Guitarra</b><small>${left ? `Quedan ${left} min` : 'Hecha por hoy'}</small></button><button class="tile bz" data-go="bus">${ico.bus}<b>En el bus</b><small>${v && v.n ? `Vuelta ${v.n} de 12` : 'Retos cortos'}</small></button></div>
 ${hoyEst()}
 <div class="dice">${pua(dc[0], 96, { toc: 1, a: dc[0] == 'triste' ? '' : 'saluda' })}<p>${dc[1]}</p></div>
 ${Inst.puede() && !S.noi ? `<div class="grp insc"><img src="icono-192.png" alt="" width="46" height="46"><span><b>Ponla en el móvil</b><small>Con su icono y sin conexión</small></span><button class="btn sm" id="noi">Ahora no</button><button class="btn sm pri" id="ins">Instalar</button></div>` : ''}
 ${camino(ss)}
 <h3 class="gh">Tu semana</h3>${week()}
 <div class="dos bajo"><button class="tile lila" data-go="tienda">${ico.percha}<b>Armario de Púa</b><small>${S.co} corcheas</small></button><button class="tile ambar" data-go="logros">${ico.copa}<b>Logros</b><small>${loHechos()} de ${loTotal}</small></button></div>
 <h3 class="gh">Tu mástil: ${neckPc()} %</h3><button class="nkb" data-go="mapa" aria-label="Mapa del mástil">${nk({ lo: 0, hi: 12, fw: 27, sg: 17, heat: heat() })}</button>
 ${grp('Idea de hoy', [row('Componer dos minutos', RETO[id0][0], 'id="id"', { i: `<i class="bul" data-k="componer">${ico.com}</i>` })])}
 ${grp(`Metas del mes`, `<div class="pad"><p>${m.w}</p><div class="goals">${m.fin.map((f, i) => `<label><input type="checkbox" id="g${i}" ${g[i] ? 'checked' : ''}><span>${f}</span></label>`).join('')}</div></div>`)}
 <div class="lv"><div><b>${lv.n}</b><span>${lv.nx ? `${lv.left} puntos para «${lv.nx}»` : 'Nivel máximo'}</span></div><div class="pb"><i style="width:${Math.round(lv.pc * 100)}%"></i></div></div>`,
      on(e) {
        setTimeout(() => {
          if (cur().v == 'hoy') {
            rachaHoy();
            mira();
          }
        }, 400);
        $('#id', e).onclick = () => idea(id0);
        if ($('#ins', e)) {
          $('#ins', e).onclick = () => Inst.pide();
          $('#noi', e).onclick = () => {
            S.noi = 1;
            St.save();
            render();
            toast('Está en Ajustes cuando quieras');
          };
        }
        $$('.goals input', e).forEach(
          (c, i) =>
            (c.onchange = () => {
              const G = (S.goal[S.mes] = S.goal[S.mes] || []);
              G[i] = c.checked ? 1 : 0;
              St.save();
              if (c.checked && St.una('m' + S.mes + '.' + i)) {
                xp(25);
                gana(15);
                setTimeout(mira, 700);
              }
              if (m.fin.every((_, j) => G[j]) && S.mes < 11)
                ask(
                  'Mes completado',
                  `Has cumplido «${m.t}». ¿Pasamos al mes ${S.mes + 2}: ${MES[S.mes + 1].t}?`,
                  () => {
                    S.mes++;
                    S.mIni = St.iso();
                    S.sess = null;
                    St.save();
                    xp(100);
                    gana(120, 1);
                    premio({ k: 'componer', ic: 'copa', pre: '¡Mes completado!', t: m.t, d: `Empieza: ${MES[S.mes].t}.`, co: 120, gr: 1 });
                    render(1);
                  },
                  'Siguiente mes'
                );
            })
        );
      }
    };
  }
};
V.plan = {
  n: 'Plan',
  f() {
    const S = St.S;
    return {
      t: 'Plan de 12 meses',
      h: MES.map((m, i) => {
        const g = S.goal[i] || [],
          so = m.so && LS.find(l => l.id == m.so);
        return `<div class="grp mes ${i == S.mes ? 'act' : ''}"><div class="pad"><div class="mh"><b>${i + 1}. ${m.t}</b><em>${g.filter(Boolean).length}/${m.fin.length}</em></div><p>${m.w}</p><p class="dim">${[so ? so.t : m.ch ? CH[m.ch].t : PR[m.va[0]].t, OI[m.oi] && i < 11 ? OI[m.oi].t + ' (de oído)' : '', 'formas ' + m.sh.join(' '), m.tp.map(t => TP[t].t).join(', ')].filter(Boolean).join(' · ')}</p>${i != S.mes ? `<button class="btn sm" data-m="${i}">Trabajar este mes</button>` : '<span class="tagx">En curso</span>'}</div></div>`;
      }).join(''),
      on(e) {
        $$('[data-m]', e).forEach(
          b =>
            (b.onclick = () => {
              S.mes = +b.dataset.m;
              S.mIni = St.iso();
              S.sess = null;
              St.save();
              toast('Mes ' + (S.mes + 1) + ' activado');
              render();
            })
        );
      }
    };
  }
};

// ---- MÁSTIL ----
const cg = { r: 'C', sh: 'E', ly: 'caged', q: '', sc: 'ionian', full: 0 };
V.mastil = {
  tab: 1,
  n: 'Mástil',
  f() {
    return {
      t: 'Mástil',
      h: `<div class="rts" data-r>${KEYS.map(([k]) => `<button data-k="${k}" class="${cg.r == k ? 'on' : ''}">${lat(k)}</button>`).join('')}</div>${seg(
        'sh',
        ['C', 'A', 'G', 'E', 'D'].map(s => [s, s]),
        cg.sh
      )}<div class="nkw" id="nk"></div><p class="cap" id="cp"></p>${seg(
        'ly',
        [
          ['caged', 'Acorde'],
          ['arp', 'Arpegio'],
          ['pent', 'Penta'],
          ['esc', 'Escala']
        ],
        cg.ly
      )}<div class="opts" id="op"></div><div class="tg"><button class="chip" id="pl">Escuchar</button><button class="chip" id="nx">Siguiente forma</button><button class="chip ${cg.full ? 'on' : ''}" id="fu">Mástil entero</button></div>
 ${grp('Practicar', [row('El guitarrista virtuoso', 'Patrones de Hanon llevados al mástil, mano derecha y cromáticos', 'data-go="virtuoso"'), row('Círculo de notas', 'Una nota en las seis cuerdas, con metrónomo', 'data-go="circulo"'), row('Encuentra la nota', 'Retos sin guitarra', 'data-go="bus" data-arg="nota,forma"'), row('Mapa del mástil', `Dominas el ${neckPc()} %`, 'data-go="mapa"')])}`,
      on(e) {
        const draw = () => {
          const r = cg.r,
            S = T.SH[cg.sh];
          let d, ms, cap;
          const mn = cg.q == 'm';
          if (cg.ly == 'caged') {
            const f = T.rootFret(r, cg.sh),
              v = T.V.caged[cg.q][cg.sh].map(x => (x == null ? null : x + f)),
              c = r + cg.q;
            d = v
              .map((x, i) => {
                if (x == null) return null;
                const t = T.tones(c).find(t => T.pc(t.n) == T.mod(T.fm(6 - i, x), 12));
                return { s: 6 - i, f: x, g: t.g, t: T.gname(t.g) };
              })
              .filter(Boolean);
            ms = T.frm(v);
            cap = `${C(c)} con forma ${cg.sh}: raíz en la ${S.rs}ª cuerda, traste ${f}`;
          } else {
            const dg = cg.ly == 'arp' ? T.Q[cg.q || ''] : cg.ly == 'pent' ? (mn || cg.q == 'm7' ? 'pentm' : 'pentM') : cg.sc,
              L = T.pos(r, dg, cg.sh);
            d = posDots(cg.full ? T.all(r, dg, 15) : L);
            ms = L.map(z => z.m);
            cap = `${lat(r)} ${cg.ly == 'arp' ? 'arpegio ' + T.qsym(cg.q || '') || 'mayor' : cg.ly == 'pent' ? T.SC[dg][1].toLowerCase() : T.SC[cg.sc][1].toLowerCase()}, forma ${cg.sh}`;
          }
          const [lo, hi] = span(d),
            fu = cg.full;
          if (fu && cg.ly == 'caged') d = T.all(r, T.Q[cg.q], 15).map(z => ({ s: z.s, f: z.f, g: z.g, t: T.gname(z.g) }));
          $('#nk', e).className = 'nkw' + (fu ? ' scx' : '');
          $('#nk', e).innerHTML = fu ? nk({ lo: 0, hi: 15, fw: 44, fix: 1, dots: d }) : nk({ lo, hi, dots: d });
          $('#cp', e).innerHTML = cap;
          $('#op', e).innerHTML =
            cg.ly == 'esc'
              ? sel(
                  'c1',
                  Object.keys(T.SC).map(s => [s, T.SC[s][1]]),
                  cg.sc,
                  'Escala'
                )
              : sel(
                  'c2',
                  cg.ly == 'pent'
                    ? [
                        ['', 'Mayor'],
                        ['m', 'Menor']
                      ]
                    : [
                        ['', 'Mayor'],
                        ['m', 'Menor'],
                        ['maj7', 'maj7'],
                        ['7', '7'],
                        ['m7', 'm7']
                      ],
                  cg.q,
                  'Tipo'
                );
          const a = $('#c1', e),
            b = $('#c2', e);
          if (a)
            a.onchange = () => {
              cg.sc = a.value;
              draw();
            };
          if (b)
            b.onchange = () => {
              cg.q = b.value;
              draw();
            };
          $('#pl', e).onclick = () => {
            const nd = {};
            $$('.dt', e).forEach(x => (nd[x.dataset.k] = x));
            if (cg.ly == 'caged') return Au.one(ms, 'gtr', 2, 0.06);
            const L = T.pos(
                r,
                cg.ly == 'arp' ? T.Q[cg.q || ''] : cg.ly == 'pent' ? (mn || cg.q == 'm7' ? 'pentm' : 'pentM') : cg.sc,
                cg.sh
              ),
              q = [...L, ...L.slice(0, -1).reverse()];
            Au.play({
              gen: () => ({
                len: Math.ceil(q.length / 2) + 1,
                ev: q.map((z, i) => ({ t: i / 2, d: 0.5, i: 'gtr', m: z.m, v: 0.7, ix: [z.s + '.' + z.f] }))
              }),
              bpm: 100,
              loops: 1,
              onEv: (v, on) => nd[v.ix[0]]?.classList.toggle('lit', !!on)
            });
          };
        };
        if (cg.ly == 'caged' && !(cg.q in T.V.caged)) cg.q = '';
        draw();
        bindSeg(e, 'sh', k => {
          cg.sh = k;
          draw();
        });
        bindSeg(e, 'ly', k => {
          cg.ly = k;
          if (k == 'pent' && !['', 'm'].includes(cg.q)) cg.q = '';
          draw();
        });
        $('[data-r]', e).onclick = x => {
          const b = x.target.closest('button');
          if (!b) return;
          cg.r = b.dataset.k;
          $$('[data-r] button', e).forEach(q => q.classList.toggle('on', q == b));
          draw();
        };
        $('#nx', e).onclick = () => {
          const o = ['C', 'A', 'G', 'E', 'D'];
          cg.sh = o[(o.indexOf(cg.sh) + 1) % 5];
          $$('[data-seg=sh] button', e).forEach(b => b.classList.toggle('on', b.dataset.k == cg.sh));
          draw();
        };
        $('#fu', e).onclick = x => {
          cg.full ^= 1;
          x.target.classList.toggle('on', !!cg.full);
          draw();
        };
      }
    };
  }
};
V.mapa = {
  n: 'Mapa',
  f() {
    const h = heat(),
      by = s => Math.round((h.filter(x => x.s == s).reduce((a, x) => a + x.v, 0) / 13) * 100);
    return {
      t: 'Mapa del mástil',
      h: `<div class="nkw scx">${nk({ lo: 0, hi: 12, fw: 50, fix: 1, dots: h.map(x => ({ s: x.s, f: x.f, t: T.name(T.note(T.FL[T.mod(T.fm(x.s, x.f), 12)]), St.S.set.lat), c: ['#593621', '#B4501F', '#C97600', '#D99000', '#FFD54A', '#FFF6C9'][x.v == 0 ? 0 : x.v < 0.3 ? 1 : x.v < 0.5 ? 2 : x.v < 0.7 ? 3 : x.v < 1 ? 4 : 5] })) })}</div><p class="cap">Apagada: sin ver. Amarilla: la sabes. Clara: la sabes desde hace días.</p>${grp(
        'Por cuerdas',
        [6, 5, 4, 3, 2, 1].map(
          s =>
            `<div class="pad bl"><span>${s}ª (${lat(T.FL[T.TUN[s] % 12])})</span><div class="pb"><i style="width:${by(s)}%"></i></div><em>${by(s)} %</em></div>`
        )
      )}<div class="big"><button class="btn pri" data-go="bus" data-arg="nota">Repasar lo flojo</button></div>`
    };
  }
};
V.virtuoso = {
  n: 'Virtuoso',
  f() {
    const it = id => {
      const b = St.S.ex[id];
      return row(
        exName(id),
        id[0] == 'H'
          ? 'Patrón ' +
              T.HAN[id.slice(1)]
                .split(' ')
                .map(x => +x + 1)
                .join('-')
          : id[0] == 'R'
            ? EX.rh[id.slice(1)]
            : id[0] == 'X'
              ? 'Dedos por cuerda, 5ª posición'
              : 'Subida y bajada en una forma',
        `data-go="ejercicio" data-arg="${id}"`,
        { v: b?.b ? b.b + ' ♩' : '' }
      );
    };
    return {
      t: 'El guitarrista virtuoso',
      h:
        grp(
          'Patrones de Hanon (1873) sobre formas CAGED',
          Object.keys(T.HAN).map(h => it('H' + h)),
          'El número de la derecha es tu tempo limpio.'
        ) +
        grp(
          'Mano derecha, sobre Do y Sol7',
          EX.rh.map((_, i) => it('R' + i)),
          'Idea de la primera parte del op. 1 de Giuliani: dos acordes y cien fórmulas.'
        ) +
        grp(
          'Arpegios de séptima',
          EX.ar.map((_, i) => it('A' + i))
        ) +
        grp(
          'Cromáticos',
          EX.perm.map((_, i) => it('X' + i))
        )
    };
  }
};
const rateEx = (id, b, r) => {
  const x = St.S.ex[id] || { b: b, n: 0 };
  x.n++;
  x.l = St.iso();
  x.b = Math.max(44, Math.min(208, r == 2 ? b + 6 : r == 1 ? b + 2 : b - 6));
  St.S.ex[id] = x;
  St.save();
};
V.ejercicio = {
  n: 'Ejercicio',
  f(id) {
    const m = mes();
    return {
      t: exName(id),
      h: `<div id="x"></div><p class="cap">¿Cómo ha salido?</p>${RATE()}`,
      on(e) {
        let tb, b0;
        uiEx($('#x', e), { id, root: m.ks[0], sc: T.sdeg(m.sc[0]).length == 7 ? m.sc[0] : 'ionian', sh: m.sh[0], tb: t => (tb = t) });
        $$('.rate button', e).forEach(
          b =>
            (b.onclick = () => {
              const ya = St.S.ex[id]?.l == St.iso();
              rateEx(id, tb.bpm, +b.dataset.v);
              if (!ya) {
                xp(10);
                gana(5);
              }
              setTimeout(mira, 900);
              toast(`Próxima vez a ♩ = ${St.S.ex[id].b}`);
              back();
            })
        );
      }
    };
  }
};
V.circulo = {
  n: 'Círculo',
  f() {
    return {
      t: 'Círculo de notas',
      h: '<div id="x"></div>',
      on(e) {
        uiCirc($('#x', e), { st: [6, 5, 4, 3, 2, 1], done: () => {} });
      }
    };
  }
};
// Círculo de notas: cada 4 u 8 pulsos cambia la nota; a mitad se enseña dónde está
function uiCirc(e, o) {
  const st = o.st,
    seq = o.seq || Cd.shuf(T.CYC),
    used = new Set();
  let hold = 8;
  const N = p => lat(p);
  e.innerHTML = `<p class="lead">Toca la nota en ${st.length == 6 ? 'las seis cuerdas, de la 6ª a la 1ª' : (st.length > 1 ? 'las cuerdas ' : 'la cuerda ') + lista(st.map(s => s + 'ª'))}. La solución aparece a mitad.</p><div class="sheet nt"><b id="no">${N(seq[0])}</b><span id="nx">Luego: ${N(seq[1])}</span></div><div class="nkw" id="nk">${nk({ lo: 0, hi: 12, fw: 27, sg: 19 })}</div><div id="tb"></div>${seg(
    'ho',
    [
      [4, '4 pulsos'],
      [8, '8 pulsos'],
      [12, '12 pulsos']
    ],
    hold
  )}<div id="fa"></div>`;
  const sol = p =>
    T.TUN.map((_, s) =>
      st.includes(s)
        ? [...Array(13)]
            .map((_, f) => f)
            .filter(f => T.mod(T.fm(s, f), 12) == T.pc(T.note(p)))
            .map(f => ({ s, f, t: '', c: '#b3261e' }))
        : []
    ).flat();
  let last = -1;
  const tb = tbar($('#tb', e), {
    bpm: o.bpm || 66,
    play: (b, h) =>
      Au.play({
        gen: () => ({ len: hold * 12, ev: [] }),
        bpm: b,
        count: 4,
        click: 0.5,
        loops: 0,
        ...h,
        onStop: () => {
          h.onStop();
          ask2();
        },
        onBeat: (q, k) => {
          const i = Math.floor(q / hold) % 12;
          tb.beat(q, hold);
          if (i != last) {
            last = i;
            used.add(seq[i]);
            $('#no', e).textContent = N(seq[i]);
            $('#nx', e).textContent = 'Luego: ' + N(seq[(i + 1) % 12]);
            $('#nk', e).innerHTML = nk({ lo: 0, hi: 12, fw: 27, sg: 19 });
          }
          if (q % hold == hold / 2) $('#nk', e).innerHTML = nk({ lo: 0, hi: 12, fw: 27, sg: 19, r: 8, dots: sol(seq[i]) });
        }
      })
  });
  o.tb && o.tb(tb);
  bindSeg(e, 'ho', v => {
    hold = +v;
    tb.stop();
  });
  const ask2 = () => {
    if (!used.size || !document.contains(e)) return;
    const u = [...used];
    $('#fa', e).innerHTML =
      `<div class="note"><b>Marca las que dudaste</b><div class="tg">${u.map(p => `<button class="chip" data-n="${p}">${N(p)}</button>`).join('')}</div><button class="btn pri sm" id="sv">Guardar</button></div>`;
    const bad = new Set();
    $$('[data-n]', e).forEach(
      b =>
        (b.onclick = () => {
          const n = b.dataset.n;
          bad.has(n) ? bad.delete(n) : bad.add(n);
          b.classList.toggle('on');
        })
    );
    $('#sv', e).onclick = () => {
      u.forEach(p => sol(p).forEach(d => St.ans(`n:${d.s}:${d.f}`, !bad.has(p))));
      used.clear();
      St.save();
      $('#fa', e).innerHTML = '';
      xp(10);
      toast('Mapa actualizado');
    };
  };
  return {
    flush(v) {
      if (v < 1) return;
      [...used].forEach(p => sol(p).forEach(d => St.ans(`n:${d.s}:${d.f}`, true, v > 1)));
      used.clear();
      St.save();
    }
  };
}

// ---- ARMONÍA ----
V.armonia = {
  tab: 1,
  n: 'Armonía',
  f() {
    const S = St.S,
      nw = new Set(mes().tp);
    return {
      t: 'Armonía',
      h:
        grp(
          'Este mes',
          mes().tp.map(t => row(TP[t].t, TP[t].s, `data-go="tema" data-arg="${t}"`))
        ) +
        grp(
          'Todos los temas, en orden',
          TPO.map((t, i) => row(TP[t].t, TP[t].s, `data-go="tema" data-arg="${t}"`, { v: S.les[t] ? 'hecho' : '' }))
        ) +
        grp('Practicar', [
          row('Test mezclado', 'Todo lo que has visto', 'data-go="bus" data-arg="qual,grado,guia,ii5,shell,inv"'),
          row('Solo oído', 'Acordes, modos, intervalos y ritmos', 'data-go="bus" data-arg="oido,modoo,interv,ritmo,cadencia"')
        ])
    };
  }
};
function chordEx(x, i) {
  let vs,
    ns,
    cs = x.c;
  if (x.v) {
    vs = x.v;
    ns = x.n || x.c.map(c => T.ctext(c, St.S.set.cif));
  } else if (x.d2) {
    vs = T.drop2(x.d2, 1);
    ns = ['1', '3', '5', '7'].map(g => g + ' arriba');
    ns = vs.map(v => {
      const t = T.tones(x.d2).find(z => T.pc(z.n) == T.mod(T.fm(1, v[5]), 12));
      return T.gname(t.g) + ' arriba';
    });
    cs = vs.map(() => x.d2);
  } else if (x.g) {
    vs = x.g.map(c => {
      const t = T.tones(c);
      return c;
    });
    return `<div class="exs"><p>${x.l}</p><button class="chip" data-gx="${i}">Escuchar</button><p class="dim">${x.g
      .map(c => {
        const t = T.tones(c);
        return `${C(c)} ${lat(t[1].n)}–${lat(t[3].n)}`;
      })
      .join(' · ')}</p></div>`;
  } else {
    vs = T.chain(x.c, x.lib);
    cs = vs.map((v, i) => v.c || x.c[i]);
    ns = cs.map(c => T.ctext(c, St.S.set.cif));
  }
  x._v = vs;
  return `<div class="exs"><p>${x.l}</p><div class="bxs">${vs.map((v, j) => `<button data-x="${i}.${j}" aria-label="Escuchar">${Sc.box(v, { n: ns[j], c: cs ? cs[j] : null, deg: !!cs, z: 1.12 })}</button>`).join('')}</div><button class="chip" data-xa="${i}">Escuchar todo</button></div>`;
}
V.tema = {
  n: 'Tema',
  f(id) {
    const t = TP[id],
      k = TPO.indexOf(id);
    return {
      t: t.t,
      h: `<div class="grp"><div class="pad txt">${t.x.map(p => `<p>${p}</p>`).join('')}</div></div>${id == 'modos' ? modTable() : ''}${t.ej.map(chordEx).join('')}${t.pr ? grp('Tócalo con banda', [t.ej.some(x => x.c) ? row('En la mano', 'Los acordes de arriba, en cualquier tono y con ritmo', 'data-go="mano" data-arg="' + id + '"') : '', ...t.pr.map(p => row(PR[p].t, PR[p].so, `data-go="pista" data-arg="${p}"`))].filter(Boolean)) : ''}<div class="big"><button class="btn pri" data-go="bus" data-arg="${t.q.join(',')}">Ponme a prueba</button>${TPO[k + 1] ? `<button class="btn" data-nx="${TPO[k + 1]}">Siguiente: ${TP[TPO[k + 1]].t}</button>` : ''}</div>`,
      on(e) {
        $$('[data-x]', e).forEach(
          b =>
            (b.onclick = () => {
              const [i, j] = b.dataset.x.split('.');
              Au.one(T.frm(t.ej[i]._v[j]), 'gtr', 2, 0.03);
            })
        );
        $$('[data-xa]', e).forEach(
          b =>
            (b.onclick = () => {
              const v = t.ej[b.dataset.xa]._v;
              Au.play({
                gen: () => ({
                  len: v.length * 2 + 1,
                  ev: v.flatMap((x, i) => T.frm(x).map((m, q) => ({ t: i * 2 + q * 0.03, d: 1.9, i: 'gtr', m, v: 0.6 })))
                }),
                bpm: 92,
                loops: 1
              });
            })
        );
        $$('[data-gx]', e).forEach(
          b =>
            (b.onclick = () => {
              let p = null;
              const x = t.ej[b.dataset.gx];
              Au.play({
                gen: () => ({
                  len: x.g.length * 2 + 1,
                  ev: x.g.flatMap((c, i) => {
                    const z = T.tones(c),
                      a = [1, 3].map(j => Band.near(T.pc(z[j].n), p ? p[j == 1 ? 0 : 1] : j == 1 ? 53 : 60, 48, 68));
                    const s = a;
                    p = p ? a.slice() : a;
                    return s.map(m => ({ t: i * 2, d: 1.9, i: 'ep', m, v: 0.7 }));
                  })
                }),
                bpm: 84,
                loops: 1
              });
            })
        );
        $$('[data-m]', e).forEach(
          b =>
            (b.onclick = () => {
              const g = b.dataset.m,
                d = T.sdeg(g).map(q => T.deg(q).st);
              Au.play({
                gen: () => ({
                  len: 6,
                  ev: [
                    { t: 0, d: 5.8, i: 'org', m: 38, v: 0.5 },
                    ...[...d, 12].map((s, i) => ({ t: i * 0.5, d: 0.6, i: 'gtr', m: 50 + s, v: 0.7 }))
                  ]
                }),
                bpm: 96,
                loops: 1
              });
            })
        );
        const n = $('[data-nx]', e);
        if (n) n.onclick = () => go('tema', n.dataset.nx, 1);
        if (!St.S.les[id]) {
          St.S.les[id] = 1;
          St.save();
        }
      }
    };
  }
};
const modTable = () =>
  `<div class="grp">${[
    ['ionian', '7'],
    ['dorian', '6'],
    ['phrygian', '♭2'],
    ['lydian', '♯4'],
    ['mixolydian', '♭7'],
    ['aeolian', '♭6'],
    ['locrian', '♭5']
  ]
    .map(
      ([m, c]) =>
        `<button class="row" data-m="${m}"><span class="rt"><span><b>${T.SC[m][1]}</b><small>${T.sdeg(m).map(T.gname).join(' ')}</small></span></span><em>${c}</em></button>`
    )
    .join('')}</div><p class="gf">Toca una fila para oír el modo sobre un pedal de Re.</p>`;

// ---- TOCAR ----
V.tocar = {
  tab: 1,
  n: 'Tocar',
  f() {
    const m = mes(),
      S = St.S,
      so = LS.find(l => l.id == m.so);
    const st = l =>
      row(l.t, `${l.au}, ${l.yr} · ${lat(l.kn || l.k)}${l.mn ? ' menor' : ''}`, `data-go="cancion" data-arg="${l.id}"`, {
        v: `<span class="pd" role="img" aria-label="Dificultad ${l.d} de 3">${[1, 2, 3].map(i => `<i class="${i <= l.d ? 'on' : ''}"></i>`).join('')}</span>`
      });
    return {
      t: 'Tocar',
      h:
        grp(
          'Este mes',
          [
            so ? st(so) : m.ch ? row(CH[m.ch].t, 'Himno en modo I sobre vamp dórico', `data-go="canto" data-arg="${m.ch}"`) : '',
            ...m.va.slice(0, 2).map(p => row(PR[p].t, `${lat(m.ks[0])} · ${PR[p].so}`, `data-go="pista" data-arg="${p}"`))
          ].filter(Boolean)
        ) +
        grp(
          'Estándares con partitura',
          LS.slice()
            .sort((a, b) => a.d - b.d)
            .map(st),
          'Con partitura, tablatura y banda.'
        ) +
        grp(
          'De oído o con tu Real Book',
          OI.map((o, i) => row(o.t, o.au + '. ' + o.w, `data-go="oido" data-arg="${i}"`)),
          'Aquí tienes la rueda y la banda. La melodía, de oído: escúchala y sácala.'
        ) +
        grp('Pistas', [
          ...Object.keys(PR)
            .filter(p => !PR[p].px || S.tie.own['ext:pistas'])
            .map(p => row(PR[p].t, PR[p].so, `data-go="pista" data-arg="${p}"`)),
          ...(S.tie.own['ext:pistas']
            ? []
            : [
                row('Cuatro pistas extra', 'Vals, neo-soul, blues lento y bolero', 'data-go="tienda" data-arg="ext:pistas"', {
                  v: corch(IT['ext:pistas'].p)
                })
              ])
        ]) +
        grp('Tus ruedas', [
          ...(S.ruedas || []).map((r, i) => row(esc(r.t), esc(r.ch.replace(/\|/g, ' | ')), `data-go="pista" data-arg="u${i}"`)),
          row('Nueva rueda', 'Escribe los acordes y toca encima', 'data-nueva')
        ]) +
        grp(
          'Clásico para 2º de EP',
          CL.map(
            c =>
              `<div class="pad cl"><b>${c.a}, ${c.o}</b><p>${c.w}</p><p class="dim">Para unirlo con esto: ${c.x}</p>${c.u ? `<a href="${c.u}" target="_blank" rel="noopener">Partitura en IMSLP</a>` : ''}</div>`
          ),
          'Selección orientada por la programación del CPM «Manuel de Falla» de Cádiz. Manda la de tu centro.'
        ),
      on(e) {
        $('[data-nueva]', e).onclick = () =>
          modal(
            'Nueva rueda',
            `<label class="fl">Nombre<input id="rn" maxlength="40" placeholder="Mi rueda"></label><label class="fl">Acordes, con | entre compases<textarea id="rc" rows="3" placeholder="Dm7 | G7 | Cmaj7 | A7b9"></textarea></label><p class="dim">Calidades: m, 7, maj7, m7, m7b5, dim7, 6, m6, 9, 13, 7b9, 7alt, sus4. Bajo: C/E.</p><p class="err" id="re"></p><button class="btn pri" id="rs">Guardar</button>`,
            x =>
              ($('#rs', x).onclick = () => {
                const ch = $('#rc', x)
                  .value.replace(/♭/g, 'b')
                  .replace(/♯/g, '#')
                  .split('|')
                  .map(b => b.trim())
                  .filter(Boolean)
                  .join('|');
                const bad = ch.split(/[|\s]+/).filter(c => c && c != '%' && !(/^[A-G][b#]?/.test(c) && T.parse(c).q in T.Q));
                if (!ch || bad.length)
                  return ($('#re', x).textContent = bad.length ? 'No entiendo: ' + bad.join(', ') : 'Escribe algún acorde.');
                S.ruedas = [...(S.ruedas || []), { t: $('#rn', x).value || 'Mi rueda', ch }];
                St.save();
                closeM();
                render();
              })
          );
      }
    };
  }
};
V.pista = {
  n: 'Pista',
  f(a0) {
    const m = mes(),
      [a, ton] = a0.split('@');
    let o;
    if (a[0] == 'u' && /^u\d/.test(a)) {
      const r = St.S.ruedas[+a.slice(1)],
        k = T.parse(r.ch.split(/[|\s]/)[0]).r;
      o = { def: { ...r, k, st: 'swing', bpm: 100, sc: /^m/.test(T.parse(r.ch.split(/[|\s]/)[0]).q) ? 'dorian' : 'ionian' } };
    } else o = { pr: a, k: ton || (m.va.includes(a) ? m.ks[0] : PR[a].k) };
    return {
      t: o.def ? esc(o.def.t) : PR[a].t,
      r: o.def ? '<button class="nb" id="dl">Borrar</button>' : null,
      h: '<div id="x"></div>',
      on(e) {
        uiPista($('#x', e), { ...o, sh: m.sh[0], cons: CONS[Math.floor(Math.random() * CONS.length)] });
        const d = $('#dl');
        if (d)
          d.onclick = () =>
            ask(
              'Borrar',
              '¿Borrar esta rueda?',
              () => {
                St.S.ruedas.splice(+a.slice(1), 1);
                St.save();
                back();
              },
              'Borrar'
            );
      }
    };
  }
};
V.oido = {
  n: 'De oído',
  f(i) {
    const o = OI[i];
    return {
      t: o.t,
      h: `<div class="note"><b>${o.au}</b> ${o.w}</div><div class="grp"><div class="pad txt"><p><b>1.</b> Escucha el disco tres veces sin guitarra. <b>2.</b> Canta la primera frase. <b>3.</b> Búscala en una sola cuerda. <b>4.</b> Llévala a una forma CAGED.</p></div></div><div id="x"></div>`,
      on(e) {
        uiPista($('#x', e), { pr: o.p, k: o.k, sh: mes().sh[0] });
      }
    };
  }
};
V.canto = {
  n: 'Canto',
  f(id) {
    const c = CH[id],
      g = GM[c.mo];
    return {
      t: c.t,
      h: `<div class="note"><b>Modo ${g[0]}</b> ${g[1]} · final ${lat(g[2])} · tenor ${g[3]}</div><div class="sheet" id="pt"></div><div class="tg"><button class="chip" id="pl">Escuchar</button></div><h3 class="gh">Tócalo sobre la pista</h3><div id="x"></div>`,
      on(e) {
        const R = Sc.chant($('#pt', e), chSyl(c), { flat: c.fl });
        $('#pl', e).onclick = () => Au.play({ gen: () => chEv(c), bpm: 96, loops: 1, onEv: (v, o) => v.ix.forEach(i => Sc.on(R, i, o)) });
        const mp = { D: ['doro', 'dorian'], E: ['fri', 'phrygian'], F: ['lid', 'ionian'], G: ['mixo', 'mixolydian'] }[g[2]];
        uiPista($('#x', e), { pr: mp[0], k: PR[mp[0]].k, sc: mp[1], sh: 'A', st: 'balada' });
      }
    };
  }
};
const PASOS = [
  'Escucha y sigue la partitura',
  'Melodía sola',
  'Bajos (fundamentales) en 1 y 3',
  'Shells con el ritmo del mes',
  'Melodía y shell a la vez',
  'Solo con la consigna de hoy',
  'De memoria'
];
function uiCancion(e, o) {
  const l = LS.find(x => x.id == o.id),
    pu = l.pu ? 1 : 0;
  let k = o.k || l.k,
    on = { m: 1, b: 1, t: o.tab || 0 },
    sg = o.sg || 'todo',
    bpm = o.bpm || St.S.song[l.id]?.b || l.bpm;
  const secs = Object.entries(l.mk || {}).map(([i, n], j, a) => ({ n, a: +i, z: a[j + 1] ? +a[j + 1][0] : Band.prog(l.ch).length }));
  const kl = T.ivl(l.k, l.kn || l.k);
  const draw = () => {
    const iv = T.ivl(l.k, k),
      pr = Band.trProg(Band.prog(l.ch), iv),
      B = MN.parse(l.m);
    const opk = KEYS.map(([x, t]) => [x, T.name(T.trN(T.note(x), kl), 1) + (l.mn ? ' menor' : '')]);
    e.innerHTML = `<div class="sheet rb" id="pt"></div><div id="tb"></div><div class="tg"><button class="chip ${on.m ? 'on' : ''}" data-o="m">Melodía</button><button class="chip ${on.b ? 'on' : ''}" data-o="b">Banda</button><button class="chip ${on.t ? 'on' : ''}" data-o="t">TAB</button></div>${secs.length ? seg('sg', [['todo', 'Todo'], ...secs.map((s, i) => [i, s.n + (secs.filter((x, j) => x.n == s.n && j < i).length ? '’' : '')])], sg) : ''}<div class="opts">${sel('ck', opk, k, 'Tono')}</div>`;
    const R = Sc.melody(
      $('#pt', e),
      { m: B, ch: l.ch, k: l.k, pu, marks: pu ? undefined : l.mk, dbl: l.dbl },
      { font: 'jazz', iv, tab: on.t, cif: St.S.set.cif, scale: on.t ? 0.78 : 0.82, nums: 1 }
    );
    const full = MN.events(R.bars, { shift: -12, v: 0.85 }).ev;
    const tb = tbar($('#tb', e), {
      bpm,
      change: b => {
        bpm = b;
        St.S.song[l.id] = { ...St.S.song[l.id], b };
        St.save();
      },
      play: (b, h) => {
        const s = sg == 'todo' ? null : secs[sg],
          a = s ? s.a : 0,
          z = s ? s.z : pr.length,
          sub = pr.slice(a, z);
        return Au.play({
          nom: l.t,
          gen: i => {
            const first = pu && !s && i == 0,
              off = first ? 4 : 0;
            const g = on.b ? Band.make(sub, { style: l.st, seed: i + 2 }) : { ev: [], len: sub.length * 4 };
            const t0 = (a + pu) * 4,
              t1 = (z + pu) * 4;
            const mv = full
              .filter(v => v.t >= (first ? 0 : t0) && v.t < t1)
              .map(v => ({ ...v, t: v.t - (first ? 0 : t0), d: Math.min(v.d, t1 - v.t), mute: !on.m }));
            return { len: g.len + off, ev: [...g.ev.map(v => ({ ...v, t: v.t + off })), ...mv].sort((x, y) => x.t - y.t) };
          },
          bpm: b,
          count: 4,
          click: on.b ? 0 : 0.4,
          loops: 0,
          sw: l.st == 'bossa' ? 0 : 1,
          ...h,
          onBeat: q => tb.beat(q),
          onEv: (v, x) => {
            v.ix.forEach(i => Sc.on(R, i, x));
            if (x) {
              const n = R.map[v.ix[0]]?.[0];
              if (n) {
                const r = n.getBoundingClientRect(),
                  m = $('#v').getBoundingClientRect();
                if (r.bottom > m.bottom - 150 || r.top < m.top) n.scrollIntoView({ block: 'center', behavior: 'smooth' });
              }
            }
          }
        });
      }
    });
    o.tb && o.tb(tb);
    $$('[data-o]', e).forEach(
      b =>
        (b.onclick = () => {
          const w = tb.on;
          tb.stop();
          on[b.dataset.o] ^= 1;
          if (b.dataset.o == 't') draw();
          else {
            b.classList.toggle('on', !!on[b.dataset.o]);
            if (w) tb.start();
          }
        })
    );
    if (secs.length)
      bindSeg(e, 'sg', v => {
        const w = tb.on;
        tb.stop();
        sg = v;
        if (w) tb.start();
      });
    $('#ck', e).onchange = x => {
      tb.stop();
      k = x.target.value;
      draw();
    };
  };
  draw();
}
V.cancion = {
  n: 'Canción',
  f(id) {
    const l = LS.find(x => x.id == id),
      S = St.S,
      s = (S.song[id] = S.song[id] || {});
    s.p = s.p || [];
    const cs = [
      ...new Set(
        Band.prog(l.ch)
          .flat()
          .map(c => c.s)
      )
    ];
    return {
      t: l.t,
      h: `<div class="note"><b>${l.au}, ${l.yr}</b> ${l.w}</div><div id="x"></div>${grp('Plan de trabajo', `<div class="pad goals">${PASOS.map((p, i) => `<label><input type="checkbox" id="p${i}" ${s.p[i] ? 'checked' : ''}><span>${p}</span></label>`).join('')}</div>`)}<h3 class="gh">Shells de la pieza</h3><div class="bxs wrap">${T.chain(
        cs,
        'shell'
      )
        .map((v, i) => `<button data-x="${i}">${Sc.box(v, { n: T.ctext(v.c, S.set.cif), c: v.c, z: 1.05 })}</button>`)
        .join('')}</div>`,
      on(e) {
        uiCancion($('#x', e), { id });
        const vs = T.chain(cs, 'shell');
        $$('[data-x]', e).forEach(b => (b.onclick = () => Au.one(T.frm(vs[b.dataset.x]), 'gtr', 2, 0.03)));
        $$('.goals input', e).forEach(
          (c, i) =>
            (c.onchange = () => {
              s.p[i] = c.checked ? 1 : 0;
              St.save();
              if (c.checked && St.una('c' + id + '.' + i)) {
                xp(15);
                gana(5);
              }
            })
        );
      }
    };
  }
};

/* ===== CORCHEAS, TIENDA, LOGROS Y PANTALLAS DE PREMIO ===== */
// Se ganan practicando. No hay dinero real, ni cajas al azar, ni lecciones de pago.
const HUECO = {
  cab: 'Cabeza',
  ojo: 'Cara',
  cue: 'Cuello',
  man: 'Mano',
  mat: 'Color',
  aur: 'Aura',
  ast: 'Mástil',
  tec: 'Banda',
  met: 'Metrónomo',
  con: 'Confeti',
  ext: 'Extras'
};
const IT = {};
const pon = (s, l) => l.forEach(([id, n, p, x]) => (IT[s + ':' + id] = { s, id, n, p, ...x }));
pon('cab', [
  ['navi', 'Gorro navideño', 20, { tmp: 1 }],
  ['boina', 'Boina', 50],
  ['lana', 'Gorro de lana', 70],
  ['cascos', 'Auriculares', 80],
  ['jazz', 'Sombrero de club', 130],
  ['chist', 'Chistera', 180],
  ['monje', 'Capucha de monje', 200],
  ['peluca', 'Peluca barroca', 260],
  ['corona', 'Corona', 500],
  ['laurel', 'Laurel', 0, { lo: ['racha', 3], c: '30 días de racha' }],
  ['birrete', 'Birrete', 0, { lo: ['lec', 3], c: 'Las 24 lecciones' }]
]);
pon('ojo', [
  ['ver', 'Gafas de estudio', 40],
  ['redon', 'Gafas redondas', 70],
  ['sol', 'Gafas de sol', 100],
  ['estre', 'Gafas de estrella', 140],
  ['mono', 'Monóculo', 180]
]);
pon('cue', [
  ['corba', 'Corbata', 50],
  ['pajar', 'Pajarita', 70],
  ['bufan', 'Bufanda', 80],
  ['cadena', 'Cadena', 160],
  ['lechu', 'Lechuguilla', 220]
]);
pon('man', [
  ['cafe', 'Café', 40],
  ['batu', 'Batuta', 90],
  ['metro', 'Metrónomo', 110],
  ['libro', 'Libro de coro', 150],
  ['guit', 'Guitarra española', 260],
  ['elec', 'Guitarra eléctrica', 340]
]);
pon('mat', [
  ['carey', 'Carey', 0, { base: 1 }],
  ['madera', 'Madera', 120],
  ['rosa', 'Rosa chicle', 120],
  ['neon', 'Neón', 150],
  ['nacar', 'Nácar', 220],
  ['metal', 'Metal', 240],
  ['gala', 'Galaxia', 400]
]);
pon('aur', [['fuego', 'Aura de fuego', 0, { lo: ['racha', 2], c: '7 días de racha' }]]);
pon('ast', [
  ['pal', 'Palosanto', 0, { base: 1 }],
  ['ebano', 'Ébano', 120],
  ['arce', 'Arce', 140],
  ['surf', 'Verde surf', 180],
  ['arco', 'Un color por cuerda', 260]
]);
pon('tec', [
  ['ep', 'Piano eléctrico', 0, { base: 1 }],
  ['gtr', 'Guitarra', 120],
  ['org', 'Órgano', 140],
  ['vib', 'Vibráfono', 180],
  ['vox', 'Coro', 240]
]);
pon('met', [
  ['bip', 'Pitido', 0, { base: 1 }],
  ['clave', 'Claves', 50],
  ['cenc', 'Cencerro', 70],
  ['palma', 'Palmas', 90]
]);
pon('con', [
  ['pua', 'Púas', 0, { base: 1 }],
  ['nota', 'Negras', 60],
  ['estrella', 'Estrellas', 60],
  ['llama', 'Llamitas', 120]
]);
pon('ext', [
  ['comodin', 'Comodín de racha', 150, { uso: 1 }],
  ['pistas', 'Cuatro pistas extra', 180]
]);
const tuyo = k => {
    const i = IT[k];
    return !!(i.base || St.S.tie.own[k] || (i.lo && (St.S.lo[i.lo[0]] || 0) > i.lo[1] - 1));
  },
  navidad = () => {
    const d = new Date(),
      m = d.getMonth();
    return m == 11 || (m == 0 && d.getDate() < 7);
  };
const visible = k => !IT[k].tmp || tuyo(k) || navidad();
// aplica lo que está puesto al resto de la app
function aplica() {
  const o = St.S.tie.on,
    p = Sc.piel(o.ast),
    b = document.body;
  Au.tim.tec = o.tec || 'ep';
  Au.tim.met = o.met || 'bip';
  for (const [k, v] of [
    ['wd', p.b],
    ['wd2', p.e],
    ['tr', p.f],
    ['ce0', p.n],
    ['inc', p.i]
  ])
    b.style.setProperty('--' + k, v);
  for (let s = 1; s < 7; s++) b.style.setProperty('--s' + s, p.q ? p.q[s - 1] : s > 3 ? p.c2 : p.c1);
}
const suena = k => {
  if (!(St.S.set.mute && cur().v == 'bus')) Au.fx[k]();
};
// ---- corcheas ----
const corch = n => `<span class="cor">${ico.punto}${n}</span>`;
let monT,
  monN = 0;
function gana(n, ya) {
  if (!n) return;
  const S = St.S,
    d = St.day();
  S.co = (S.co || 0) + n;
  d.k = (d.k || 0) + n;
  St.save();
  if (ya) return;
  monN += n;
  const m = $('#mon');
  m.innerHTML = corch('+' + monN);
  m.classList.remove('on');
  void m.offsetWidth;
  m.classList.add('on');
  clearTimeout(monT);
  monT = setTimeout(() => {
    m.classList.remove('on');
    monN = 0;
  }, 1700);
  suena('moneda');
  const c = $('#nco');
  if (c) c.textContent = S.co;
}
// ---- logros: t título, v valor actual, m metas, c premio en corcheas ----
const LO = [
  {
    id: 'racha',
    t: 'Fuego lento',
    ic: 'llama',
    k: 'tocar',
    d: n => `${n} días de racha`,
    v: () => St.streak(),
    m: [3, 7, 30, 60, 100],
    c: [25, 50, 150, 250, 400]
  },
  {
    id: 'sesion',
    t: 'Manos a la obra',
    ic: 'tec',
    k: 'hoy',
    d: n => (n == 1 ? 'Una sesión entera' : `${n} sesiones enteras`),
    v: S => S.ses || 0,
    m: [1, 7, 25, 75, 150],
    c: [20, 40, 80, 150, 250]
  },
  {
    id: 'vuelta',
    t: 'Otra vuelta',
    ic: 'bus',
    k: 'tocar',
    d: n => (n == 1 ? 'Cierra una vuelta en el bus' : `Cierra ${n} vueltas`),
    v: S => S.vt || 0,
    m: [1, 10, 40, 100],
    c: [20, 50, 100, 200]
  },
  {
    id: 'circulo',
    t: 'Los doce tonos',
    ic: 'tema',
    k: 'armonia',
    d: n => (n == 1 ? 'Completa el círculo de quintas' : `Completa el círculo ${n} veces`),
    v: S => S.cir || 0,
    m: [1, 3, 6],
    c: [80, 150, 250]
  },
  {
    id: 'mastil',
    t: 'El mástil es tuyo',
    ic: 'mas2',
    k: 'mastil',
    d: n => `Domina el ${n} % del mástil`,
    v: () => neckPc(),
    m: [10, 30, 60, 100],
    c: [30, 70, 150, 400]
  },
  {
    id: 'ok',
    t: 'Reflejos',
    ic: 'imp',
    k: 'armonia',
    d: n => `${n} retos bien`,
    v: S => S.ok || 0,
    m: [50, 250, 1000, 3000],
    c: [25, 60, 120, 250]
  },
  {
    id: 'mx',
    t: 'Sin fallar',
    ic: 'copa',
    k: 'tocar',
    d: n => `${n} aciertos seguidos`,
    v: S => S.mx || 0,
    m: [10, 20, 40],
    c: [25, 60, 150]
  },
  {
    id: 'lec',
    t: 'Pluma fina',
    ic: 'com',
    k: 'componer',
    d: n => (n == 1 ? 'Supera una lección de composición' : `Supera ${n} lecciones de composición`),
    v: S => Object.keys(LE).filter(l => S.les[l] > 1).length,
    m: [1, 6, 24],
    c: [30, 90, 400]
  },
  {
    id: 'tempo',
    t: 'Dedos sueltos',
    ic: 'tec',
    k: 'mastil',
    d: n => `Un patrón de Hanon a ${n}`,
    v: S =>
      Math.max(
        0,
        ...Object.keys(S.ex)
          .filter(k => k[0] == 'H')
          .map(k => S.ex[k].b || 0)
      ),
    m: [90, 110, 130],
    c: [40, 90, 200]
  },
  {
    id: 'meta',
    t: 'Palabra cumplida',
    ic: 'ok',
    k: 'componer',
    d: n => (n == 1 ? 'Cumple una meta del mes' : `Cumple ${n} metas del mes`),
    v: S => Object.values(S.goal).flat().filter(Boolean).length,
    m: [1, 6, 15, 30],
    c: [25, 60, 120, 300]
  },
  {
    id: 'hora',
    t: 'Horas de vuelo',
    ic: 'guit',
    k: 'hoy',
    d: n => (n == 1 ? 'Una hora en la app' : `${n} horas en la app`),
    v: S => Math.floor(Object.values(S.days).reduce((a, d) => a + (d.m || 0), 0) / 60),
    m: [1, 10, 50],
    c: [30, 120, 300]
  },
  {
    id: 'arbol',
    t: 'Bosque propio',
    ic: 'estudio',
    k: 'estudio',
    d: n => (n == 1 ? 'Planta tu primer árbol' : `Planta ${n} árboles`),
    v: S => (S.fo || []).filter(s => s.m > 4).length + (S.fv?.n || 0),
    m: [1, 10, 40, 120, 300],
    c: [20, 50, 120, 250, 400]
  },
  {
    id: 'tec',
    t: 'Artesano',
    ic: 'tec',
    k: 'estudio',
    d: n => (n == 1 ? 'Una estrella de técnica' : `${n} estrellas de técnica`),
    v: () => estT(),
    m: [1, 12, 36, 72, 108],
    c: [15, 50, 120, 250, 500]
  },
  {
    id: 'pas',
    t: 'Cuesta abajo',
    ic: 'ok',
    k: 'estudio',
    d: n => (n == 1 ? 'Domina un pasaje difícil' : `Domina ${n} pasajes difíciles`),
    v: S => S.pdo || 0,
    m: [1, 5, 20],
    c: [25, 80, 200]
  },
  {
    id: 'ropa',
    t: 'Buen armario',
    ic: 'percha',
    k: 'armonia',
    d: n => (n == 1 ? 'Compra algo en la tienda' : `Reúne ${n} cosas`),
    v: S => Object.keys(S.tie.own).length,
    m: [1, 8, 20],
    c: [15, 50, 120]
  }
];
const loHechos = () => LO.reduce((a, l) => a + (St.S.lo[l.id] || 0), 0),
  loTotal = LO.reduce((a, l) => a + l.m.length, 0);
// revisa logros; cada nivel nuevo paga y enseña su pantalla
function mira() {
  const S = St.S;
  LO.forEach(l => {
    const v = l.v(S);
    let n = S.lo[l.id] || 0;
    while (n < l.m.length && v >= l.m[n]) {
      const i = n++;
      S.lo[l.id] = n;
      gana(l.c[i], 1);
      const ex = Object.values(IT).find(x => x.lo && x.lo[0] == l.id && x.lo[1] == n);
      premio({ k: l.k, ic: l.ic, pre: '¡Lo has conseguido!', t: l.t, d: l.d(l.m[i]) + '.', co: l.c[i], ex, ni: [n, l.m.length] });
    }
  });
  St.save();
}
// racha: primera actividad completa del día
function rachaHoy() {
  const S = St.S,
    t = St.iso(),
    n = St.streak();
  if (S.cel == t || !n || !(S.days[t]?.x > 0)) return;
  S.cel = t;
  St.save();
  premio({ racha: n });
}
// ---- pantallas de premio, de una en una ----
const Ce = { q: [], on: 0 };
// en el modo bus esperan a que cierres la vuelta o salgas, para no cortar un reto
const arranca = () => {
  if (!Ce.on && Ce.q.length) {
    Ce.on = 1;
    setTimeout(sigue, 650);
  }
};
const premio = o => {
  if (!St.S.set.fx) return toast(o.racha ? `Racha: ${o.racha} ${o.racha == 1 ? 'día' : 'días'}` : `${o.pre} ${o.t}`, 2600);
  Ce.q.push(o);
  if (cur().v != 'bus') arranca();
};
const llama = (a = '') =>
  `<svg viewBox="0 0 100 124" class="lla ${a}" aria-hidden="true"><path class="l1" d="M52 2c4 20 34 34 34 72 0 28-16 46-36 46S14 102 14 76c0-18 8-28 17-38 1 9 5 14 11 16-2-20 0-36 10-52z" fill="#F0642F"/><path class="l2" d="M51 36c3 15 22 24 22 48 0 19-10 32-23 32S27 103 27 86c0-12 5-18 12-25 1 6 3 9 7 11-1-13 0-25 5-36z" fill="#FF9F3F"/><path class="l3" d="M51 70c2 8 11 14 11 26 0 11-5 19-12 19s-12-8-12-17c0-7 3-10 6-14 1 3 2 5 4 6 0-7 1-13 3-20z" fill="#FFDD6B"/></svg>`;
function sigue() {
  const e = $('#ce'),
    o = Ce.q.shift();
  if (!o) {
    Ce.on = 0;
    e.hidden = true;
    e.innerHTML = '';
    const c = $('#nco');
    if (c) c.textContent = St.S.co;
    return;
  }
  Ce.on = 1;
  Au.stop();
  const R = o.racha;
  let h;
  if (R) {
    const t = new Date(),
      dw = (t.getDay() + 6) % 7,
      nx = LO[0].m.find(m => m > R),
      pr = { 7: 'el aura de fuego', 30: 'el laurel' }[nx];
    h = `<div class="brasas">${[...Array(16)].map((_, i) => `<i style="left:${4 + i * 6.1}%;--t:${(2.4 + ((i * 7) % 5) * 0.5).toFixed(1)}s;--r:${(((-i * 37) % 50) / 10).toFixed(1)}s;--z:${(0.5 + ((i * 13) % 7) / 9).toFixed(2)}">${llama()}</i>`).join('')}</div><div class="fog">${llama('gr')}<b class="nu">${R}</b></div><h2>${R == 1 ? '¡Arranca tu racha!' : `¡${R} días de racha!`}</h2><div class="sem">${WD.map(
      (d, i) => {
        const k = St.plus(St.iso(), i - dw),
          a = St.active(k);
        return `<span class="${a ? 'on' : ''} ${i == dw ? 'hy' : ''}">${a ? llama() : '<u></u>'}${d}</span>`;
      }
    ).join(
      ''
    )}</div><p>${nx ? `A los ${nx} días te llevas ${pr || 'más corcheas'}.` : 'Cien días. No hay nada que añadir.'}</p><div class="pie">${pua('feliz', 104, { a: 'celebra' })}</div>`;
  } else
    h = `<div class="ray"></div><div class="fog">${o.fig || pua('feliz', 186, { a: 'celebra', x: o.ex ? { ...puesto(), [o.ex.s]: o.ex.id } : puesto() })}</div><small>${o.pre}</small><h2>${o.t}</h2><p>${o.d || ''}</p>${o.ex ? `<p class="des">Desbloqueas: <b>${o.ex.n}</b></p>` : ''}${o.ni ? `<div class="pas" role="img" aria-label="Nivel ${o.ni[0]} de ${o.ni[1]}">${[...Array(o.ni[1])].map((_, i) => `<i class="${i < o.ni[0] ? 'on' : ''}"></i>`).join('')}</div>` : ''}${o.co ? `<div class="pago">${ico.punto}<b data-n="${o.co}">+0</b></div>` : ''}`;
  e.dataset.k = R ? 'fuego' : o.k || 'hoy';
  e.className = 'ce' + (R ? ' rch' : '');
  e.innerHTML = `<div class="cx">${h}</div><button class="btn pri xl" id="ceb">Seguir</button>`;
  e.hidden = false;
  const b = $('#ceb');
  b.disabled = true;
  setTimeout(() => {
    b.disabled = false;
    b.focus({ preventScroll: true });
  }, 650);
  b.onclick = sigue;
  suena(R ? 'racha' : 'premio');
  if (!R) fiesta(o.gr ? 60 : 30);
  const q = $('.pago b', e);
  if (q) {
    const n = +q.dataset.n,
      t0 = performance.now(),
      f = t => {
        if (!document.contains(q)) return;
        const k = Math.min(1, (t - t0 - 350) / 700);
        q.textContent = '+' + Math.max(0, Math.round(n * k));
        if (k < 1) requestAnimationFrame(f);
      };
    requestAnimationFrame(f);
  }
}
// ---- Púa responde al toque ----
const FRA = [
  'Afina primero. Opina después.',
  'Si un pasaje falla, hazlo más lento. Luego más lento.',
  'El metrónomo no te odia. Te espera.',
  'Dos minutos bien valen más que veinte a lo loco.',
  'Respira. Las frases también.',
  'Canta lo que vas a tocar.',
  '¿Y si hoy tocas la mitad de notas?',
  'El silencio también está en la partitura.',
  'Pulgar relajado. Hombros abajo.',
  'Equivócate a tempo.',
  'Hoy toca oír más que correr.',
  'Una cuerda al aire lo arregla casi todo.',
  'Las quintas paralelas, para el rock.',
  'Yo nací de una guitarra. Más o menos.'
];
let fraI = Math.floor(Math.random() * FRA.length),
  toqN = 0;
function toca(p) {
  const a = ['salta', 'gira', 'saluda', 'baila'][toqN++ % 4];
  p.classList.remove('salta', 'gira', 'saluda', 'baila');
  void p.getBoundingClientRect();
  p.classList.add(a);
  clearTimeout(p._t);
  p._t = setTimeout(() => p.classList.remove(a), a == 'saluda' || a == 'baila' ? 2000 : 800);
  Au.one([[57, 60, 62, 64, 67, 69, 72, 74][Math.floor(Math.random() * 8)]], 'gtr', 1.4, 0, 0.7);
  const q = p.closest('.dice')?.querySelector('p');
  if (q) {
    q.innerHTML = FRA[fraI++ % FRA.length];
    q.classList.remove('nue');
    void q.offsetWidth;
    q.classList.add('nue');
  }
}
document.addEventListener('click', x => {
  const p = x.target.closest?.('.pua.toc');
  if (p) toca(p);
});
document.addEventListener('keydown', k => {
  if ((k.key == 'Enter' || k.key == ' ') && k.target.matches?.('.pua.toc')) {
    k.preventDefault();
    toca(k.target);
  }
});
// baila con lo que suene
Au.pulso = (b, s) => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !St.S.set.fx) return;
  $$('.pua.din .todo').forEach(t => {
    t.animate(
      [{ transform: 'none' }, { transform: `translateY(-10px) rotate(${b % 2 ? 8 : -8}deg)`, offset: 0.38 }, { transform: 'none' }],
      { duration: s * 920, easing: 'cubic-bezier(.3,0,.45,1)' }
    );
    const z = b % 2 ? 1 : -1;
    [
      ['.br1', 34 * z - 10],
      ['.br2', 34 * z + 10]
    ].forEach(([c, g]) => {
      const a = $(c, t);
      if (a && !$('.gui', t))
        a.animate([{ transform: 'none' }, { transform: `rotate(${g}deg)`, offset: 0.4 }, { transform: 'none' }], {
          duration: s * 920,
          easing: 'ease-in-out'
        });
    });
    const m = $('.gui', t) && $('.br1', t);
    if (m) m.animate([{ transform: 'none' }, { transform: 'rotate(9deg)', offset: 0.3 }, { transform: 'none' }], { duration: s * 920 });
  });
};
// ---- TIENDA ----
const VT = { g: 'pua', h: 'cab', p: null };
const GR = {
  pua: ['Púa', ['cab', 'ojo', 'cue', 'man', 'mat', 'aur']],
  ast: ['Mástil', ['ast']],
  ban: ['Banda', ['tec', 'met']],
  ext: ['Extras', ['ext', 'con']]
};
const mini = i =>
  i.s in ROPA || ['cab', 'ojo', 'cue', 'man', 'mat', 'aur'].includes(i.s)
    ? pua(i.s == 'cab' || i.s == 'aur' || i.s == 'mat' ? 'feliz' : 'normal', i.s == 'man' || i.s == 'aur' ? 72 : 60, {
        x: { mat: i.s == 'mat' ? i.id : St.S.tie.on.mat, [i.s]: i.id }
      })
    : i.s == 'ast'
      ? `<span class="mas" style="--b:${Sc.PIEL[i.id].b};--e:${Sc.PIEL[i.id].e};--f:${Sc.PIEL[i.id].f}">${[1, 2, 3, 4, 5, 6].map(s => `<u style="background:${Sc.PIEL[i.id].q ? Sc.PIEL[i.id].q[s - 1] : s > 3 ? Sc.PIEL[i.id].c2 : Sc.PIEL[i.id].c1}"></u>`).join('')}</span>`
      : `<span class="icq">${{ tec: ico.tema, met: ico.tec, con: ico.copa, ext: i.id == 'comodin' ? ico.escudo : ico.imp }[i.s]}</span>`;
V.tienda = {
  n: 'Tienda',
  sec: 'armonia',
  f(a) {
    if (a && IT[a]) {
      VT.p = a;
      VT.h = IT[a].s;
      VT.g = Object.keys(GR).find(g => GR[g][1].includes(VT.h));
    }
    const S = St.S,
      G = GR[VT.g][1];
    if (!G.includes(VT.h)) VT.h = G[0];
    if (VT.p && IT[VT.p].s != VT.h) VT.p = null;
    const L = Object.keys(IT).filter(k => IT[k].s == VT.h && visible(k)),
      on = S.tie.on[VT.h] || (['mat', 'ast', 'tec', 'met', 'con'].includes(VT.h) ? L.find(k => IT[k].base)?.split(':')[1] : null);
    const pr = VT.p && IT[VT.p],
      x = pr && VT.g == 'pua' ? { ...S.tie.on, [pr.s]: pr.id } : S.tie.on;
    const esc2 =
      VT.g == 'ast'
        ? `<div class="nkw">${(Sc.piel(pr ? pr.id : S.tie.on.ast), nk({ lo: 0, hi: 9, fw: 36, sg: 22, dots: posDots(T.pos('G', 'pentm', 'E')) }))}</div>`
        : pua('feliz', 150, { x, din: 1, toc: 1, a: pr ? 'salta' : '' });
    Sc.piel(S.tie.on.ast);
    return {
      t: 'Tienda',
      r: `<span class="nb mon2">${ico.punto}<b id="nco">${S.co}</b></span>`,
      h: `${seg(
        'tg',
        Object.entries(GR).map(([k, v]) => [k, v[0]]),
        VT.g
      )}<div class="esc ${VT.g}">${esc2}<p>${pr ? `<b>${pr.n}</b>${pr.tmp ? '<br><small>Vuelve cada diciembre</small>' : ''}` : VT.g == 'pua' ? 'Toca algo para probárselo.' : VT.g == 'ban' ? 'Toca algo para oírlo.' : VT.g == 'ext' ? 'Un empujón, sin trampas.' : 'Toca uno para verlo puesto.'}</p></div>${G.length > 1 ? `<div class="sub">${G.map(s => `<button class="chip ${s == VT.h ? 'on' : ''}" data-h="${s}">${HUECO[s]}</button>`).join('')}</div>` : ''}<div class="cat">${L.map(
        k => {
          const i = IT[k],
            t = tuyo(k) && !i.uso,
            o = t && on == i.id;
          return `<button class="art ${k == VT.p ? 'sel' : ''} ${o ? 'pue' : ''}" data-i="${k}" aria-pressed="${k == VT.p}">${mini(i)}<b>${i.n}</b>${o ? '<em class="si">Puesto</em>' : t ? '<em>Tuyo</em>' : i.lo ? `<em class="lo">${ico.llave}${i.c}</em>` : `<em>${ico.punto}${i.p}</em>`}</button>`;
        }
      ).join(
        ''
      )}</div><p class="gf">Las corcheas se ganan practicando: sesiones, vueltas, lecciones, metas y logros. Aquí no se paga con dinero.</p>${pr ? `<div class="caja">${boton(VT.p)}</div>` : ''}`,
      on(e) {
        bindSeg(e, 'tg', k => {
          VT.g = k;
          VT.p = null;
          VT.h = GR[k][1][0];
          render(1);
        });
        $$('[data-h]', e).forEach(
          b =>
            (b.onclick = () => {
              VT.h = b.dataset.h;
              VT.p = null;
              render();
            })
        );
        $$('[data-i]', e).forEach(
          b =>
            (b.onclick = () => {
              VT.p = VT.p == b.dataset.i && VT.g == 'pua' ? null : b.dataset.i;
              render();
              if (VT.p) prueba(VT.p);
            })
        );
        const c = $('[data-c]', e);
        if (c) c.onclick = () => compra(VT.p);
      }
    };
  }
};
function boton(k) {
  const i = IT[k],
    S = St.S;
  if (i.lo && !tuyo(k)) return `<button class="btn" disabled>Se consigue con: ${minus(i.c)}</button>`;
  if (i.uso) {
    const ll = S.wild > 1;
    return `<button class="btn pri xl" data-c ${ll || S.co < i.p ? 'disabled' : ''}>${ll ? 'Ya llevas dos' : S.co < i.p ? `Te faltan ${i.p - S.co}` : `Comprar por ${corch(i.p)}`}</button>`;
  }
  if (!tuyo(k))
    return S.co < i.p
      ? `<button class="btn xl" disabled>Te faltan ${corch(i.p - S.co)}</button>`
      : `<button class="btn pri xl" data-c>Comprar por ${corch(i.p)}</button>`;
  if (i.s == 'ext') return '<button class="btn" data-go="tocar">Ver en Tocar</button>';
  const p = S.tie.on[i.s] == i.id || (i.base && !S.tie.on[i.s]);
  return p && i.base
    ? '<button class="btn" disabled>Puesto</button>'
    : `<button class="btn ${p ? '' : 'pri'} xl" data-c>${p ? 'Quitar' : 'Poner'}</button>`;
}
function prueba(k) {
  const i = IT[k];
  if (i.s == 'tec' || i.s == 'met') {
    const o = Au.tim[i.s],
      pr = Band.prog('Dm7|G7|Cmaj7|Cmaj7');
    Au.tim[i.s] = i.id;
    const f = () => (Au.tim[i.s] = St.S.tie.on[i.s] || { tec: 'ep', met: 'bip' }[i.s]);
    Au.play({
      gen: () => (i.s == 'met' ? { len: 8, ev: [] } : Band.make(pr, { style: 'bossa', seed: 3 })),
      click: i.s == 'met' ? 0.8 : 0,
      bpm: i.s == 'met' ? 96 : 118,
      loops: 1,
      onStop: f
    });
  } else if (i.s == 'con') fiesta(26, i.id);
  else if (i.s != 'ext') Au.one([64 + Math.floor(Math.random() * 5) * 2], 'gtr', 0.8, 0, 0.5);
}
function compra(k) {
  const i = IT[k],
    S = St.S,
    w = S.tie.on;
  if (i.uso) {
    if (S.wild > 1 || S.co < i.p) return;
    S.co -= i.p;
    S.wild++;
    St.save();
    suena('premio');
    render();
    return toast('Comodín guardado. Cubre un día sin tocar.');
  }
  if (!tuyo(k)) {
    if (i.lo || S.co < i.p) return;
    S.co -= i.p;
    S.tie.own[k] = 1;
    if (i.s != 'ext') w[i.s] = i.id;
    St.save();
    aplica();
    render();
    suena('premio');
    fiesta(26);
    const p = $('.esc .pua');
    if (p) {
      p.classList.remove('salta');
      p.classList.add('celebra');
      setTimeout(() => p.classList.remove('celebra'), 2600);
    }
    setTimeout(mira, 1500);
    return;
  }
  if (i.s == 'ext') return;
  if (w[i.s] == i.id) delete w[i.s];
  else if (i.base) delete w[i.s];
  else w[i.s] = i.id;
  St.save();
  aplica();
  render();
  suena('moneda');
}
// ---- LOGROS ----
V.logros = {
  n: 'Logros',
  sec: 'tocar',
  f() {
    const S = St.S;
    return {
      t: 'Logros',
      r: `<span class="nb mon2"><b>${loHechos()} de ${loTotal}</b></span>`,
      h: LO.map(l => {
        const n = S.lo[l.id] || 0,
          f = n >= l.m.length,
          v = Math.min(l.v(S), l.m[l.m.length - 1]),
          g = l.m[Math.min(n, l.m.length - 1)];
        return `<div class="grp lgr ${n ? '' : 'no'}" data-k="${l.k}"><span class="ins">${ico[l.ic]}</span><div><b>${l.t}</b><small>${f ? 'Completo' : l.d(g)}</small><div class="pb"><i style="width:${Math.round(Math.min(1, v / g) * 100)}%"></i></div><span class="pas">${l.m.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></div><em>${f ? ico.ok : `${v}/${g}<br>${corch(l.c[n])}`}</em></div>`;
      }).join('')
    };
  }
};

/* ===== INTERFAZ 3: taller de composición ===== */
const SPN = {
  canto: 'Canto llano',
  e1: '1ª especie',
  e2: '2ª especie',
  e4: '4ª especie',
  org: 'Organum',
  fab: 'Fabordón',
  satb: 'Coral a 4',
  libre: 'Coro libre',
  moderno: 'Coro, armonía actual',
  tin: 'Tintinnabuli',
  canon: 'Canon',
  gtr: 'Guitarra',
  coro: 'Coro'
};
const openOb = p => {
  St.saveOb(p);
  go('editor', p.id);
};
const TYP = {
  canto: { ty: 'canto', sp: 'canto', ts: null, v: [{ n: 'M', a: '' }] },
  dos: {
    ty: 'coro',
    sp: 'libre',
    v: [
      { n: 'S', a: '' },
      { n: 'A', a: '' }
    ]
  },
  satb: { ty: 'coro', sp: 'satb', v: VO('', '', '', '') },
  gtr: {
    ty: 'gtr',
    sp: 'gtr',
    v: [
      { n: 'G', a: '' },
      { n: 'G', a: '' }
    ]
  }
};
const idea = i => {
  const [x, t] = RETO[i],
    d = new Date(),
    p = Cp.piece({
      ...TYP[t],
      k: t == 'gtr' ? 'A' : 'D',
      m: t == 'gtr' ? 'aeolian' : 'dorian',
      t: `Idea del ${d.getDate()}/${d.getMonth() + 1}`
    });
  p.ins = x;
  openOb(p);
};
V.componer = {
  tab: 1,
  n: 'Componer',
  f() {
    const S = St.S,
      ob = Object.values(St.ob)
        .filter(p => p.ty != 'pieza' && p.ty != 'foto')
        .sort((a, b) => (b.up || 0) - (a.up || 0)),
      nx = r => LEO[r].find(l => (S.les[l] || 0) < 2) || LEO[r][0],
      L = l => row(LE[l].t, LE[l].s, `data-go="leccion" data-arg="${l}"`, { v: S.les[l] > 1 ? 'hecha' : '' });
    return {
      t: 'Componer',
      r: '<button class="nb" id="nw">Nueva</button>',
      h: `${grp('Ahora te toca', [L(nx('coral')), L(nx('guitarra'))])}${
        ob.length
          ? grp(
              'Mis obras',
              ob
                .slice(0, 30)
                .map(p =>
                  row(
                    esc(p.t),
                    `${SPN[p.sp] || 'Pieza'} · ${lat(p.k)} ${T.SC[p.m][1].toLowerCase()}${p.rev ? ' · revisada' : ''}`,
                    `data-go="editor" data-arg="${p.id}"`,
                    { v: p.sc != null ? p.sc : '' }
                  )
                )
            )
          : ''
      }${grp('Ruta coral: de una voz al motete', LEO.coral.map(L))}${grp('Ruta de guitarra', LEO.guitarra.map(L))}`,
      on() {
        $('#nw').onclick = nueva;
      }
    };
  }
};
function nueva() {
  let ty = 'canto';
  modal(
    'Nueva obra',
    `${seg(
      'ty',
      [
        ['canto', 'Canto'],
        ['dos', '2 voces'],
        ['satb', 'Coro'],
        ['gtr', 'Guitarra']
      ],
      ty
    )}<label class="fl">Título<input id="nt" maxlength="60" placeholder="Sin título"></label><div class="opts">${sel('nk', KEYS, 'D', 'Centro')}${sel(
      'nm',
      ['dorian', 'ionian', 'aeolian', 'mixolydian', 'phrygian', 'lydian'].map(m => [m, T.SC[m][1]]),
      'dorian',
      'Modo'
    )}${sel(
      'nc',
      [
        ['4/4', '4/4'],
        ['3/4', '3/4'],
        ['6/8', '6/8'],
        ['2/2', '2/2']
      ],
      '4/4',
      'Compás'
    )}</div><button class="btn pri" id="ok">Empezar</button>`,
    e => {
      bindSeg(e, 'ty', k => {
        ty = k;
        $('#nc', e).closest('label').hidden = k == 'canto';
      });
      $('#nc', e).closest('label').hidden = true;
      $('#ok', e).onclick = () => {
        const o = {
          t: $('#nt', e).value.trim() || 'Sin título',
          k: $('#nk', e).value,
          m: $('#nm', e).value,
          ts: ty == 'canto' ? null : $('#nc', e).value.split('/').map(Number)
        };
        const x = TYP[ty];
        closeM();
        openOb(Cp.piece({ ...o, ...x }));
      };
    }
  );
}
const playPz = (p, R, o = {}) => {
  const ev = Cp.events(p, o),
    L = Cp.blen(p) / 2;
  const pr = p.ch && Band.prog(p.ch, L);
  const from = o.from || 0,
    len = Math.max(L, Math.ceil(ev.len / L) * L) - from;
  return Au.play({
    gen: k => {
      const e = ev.ev.filter(x => x.t >= from - 0.01).map(x => ({ ...x, t: x.t - from }));
      if (!pr) return { ev: e, len };
      const n = len / L,
        s = from / L,
        b = Band.make(
          [...Array(n)].map((_, i) => pr[(i + s) % pr.length]),
          { beats: L, style: p.st || 'swing', seed: k + 1 }
        );
      return { ev: [...e, ...b.ev].sort((a, b) => a.t - b.t), len };
    },
    bpm: p.bpm,
    loops: pr ? 0 : 1,
    count: pr ? L : 0,
    beats: L,
    sw: pr && p.st != 'bossa' ? 1 : 0,
    onEv: (v, x) => v.ix.forEach(i => Sc.on(R, i, x)),
    ...o.h
  });
};
V.leccion = {
  n: 'Lección',
  f(id) {
    const l = LE[id],
      mine = Object.values(St.ob)
        .filter(p => p.les == id)
        .sort((a, b) => b.up - a.up)[0],
      o = LEO[l.r],
      nx = o[o.indexOf(id) + 1];
    const pz = l.ej.p ? [mk({ ...l.ej.p, t: l.t })] : l.ej.ps ? l.ej.ps.map(p => mk({ ...p, t: p.cap })) : [];
    return {
      t: l.t,
      h: `<div class="grp"><div class="pad txt">${l.x.map(p => `<p>${p}</p>`).join('')}</div></div>${pz.map((p, i) => `${p.cap ? `<p class="cap2">${p.cap}</p>` : ''}<div class="sheet" id="e${i}"></div><div class="tg"><button class="chip" data-pl="${i}">Escuchar</button>${p.v.length > 1 ? p.v.map((v, j) => `<button class="chip" data-pl="${i}" data-vo="${j}">${Cp.VN[v.n] && p.ty == 'coro' ? Cp.VN[v.n] : 'Voz ' + (j + 1)}</button>`).join('') : ''}</div>`).join('')}${(l.ej.chant || []).map((c, i) => `<p class="cap2">${CH[c].t} · modo ${GM[CH[c].mo][0]}</p><div class="sheet" id="h${i}"></div><div class="tg"><button class="chip" data-ch="${i}">Escuchar</button></div>`).join('')}${grp('Reglas de bolsillo', `<ul class="pad rg">${l.rg.map(r => `<li>${r}</li>`).join('')}</ul>`)}<div class="grp"><div class="pad"><b>Tu turno: ${l.tr.t}</b><p>${l.tr.ins}</p>${l.gen ? genUI() : ''}<div class="btns">${mine ? `<button class="btn" id="mi">Seguir con la mía</button>` : ''}<button class="btn pri" id="wr">${mine ? 'Empezar otra' : 'Escribir'}</button></div></div></div>${nx ? `<div class="big"><button class="btn" id="nx">Siguiente: ${LE[nx].t}</button></div>` : ''}`,
      on(e) {
        const Rs = pz.map((p, i) => Cp.draw($('#e' + i, e), p, { scale: 0.78 }));
        const Hs = (l.ej.chant || []).map((c, i) => Sc.chant($('#h' + i, e), chSyl(CH[c]), { flat: CH[c].fl, scale: 0.82 }));
        $$('[data-pl]', e).forEach(
          b =>
            (b.onclick = () => {
              const i = b.dataset.pl;
              playPz(pz[i], Rs[i], b.dataset.vo ? { only: +b.dataset.vo } : {});
            })
        );
        $$('[data-ch]', e).forEach(
          b =>
            (b.onclick = () => {
              const i = b.dataset.ch;
              Au.play({ gen: () => chEv(CH[l.ej.chant[i]]), bpm: 100, loops: 1, onEv: (v, x) => v.ix.forEach(q => Sc.on(Hs[i], q, x)) });
            })
        );
        const M = $('#mi', e);
        if (M) M.onclick = () => go('editor', mine.id);
        $('#wr', e).onclick = () => {
          const p = mk({ ...l.tr, les: id });
          if (l.gen) {
            genFill(p, e);
            p.gen = 1;
          }
          openOb(p);
        };
        const N = $('#nx', e);
        if (N) N.onclick = () => go('leccion', nx, 1);
        if (l.gen) genOn(e);
        if (!St.S.les[id]) {
          St.S.les[id] = 1;
          St.save();
        }
      }
    };
  }
};
// Generador de preludios: acordes + fórmula
let gn = { c: ['C', 'Am', 'Dm', 'G7'], p: 0 };
const GC = ['C', 'Dm', 'Em', 'F', 'G7', 'Am', 'E7', 'A7', 'Fm6', 'Cmaj7'];
const genUI = () => `<div id="gn"></div>`;
const genOn = e => {
  const d = () => {
    $('#gn', e).innerHTML =
      `<p class="dim">Tu rueda (toca para quitar)</p><div class="tg">${gn.c.map((c, i) => `<button class="chip on" data-q="${i}">${C(c)}</button>`).join('') || '<span class="dim">Vacía</span>'}</div><p class="dim">Añadir</p><div class="tg">${GC.map(c => `<button class="chip" data-ad="${c}">${C(c)}</button>`).join('')}</div>${sel(
        'gp',
        EX.rh.map((r, i) => [i, r]),
        gn.p,
        'Mano derecha'
      )}`;
    $$('[data-q]', e).forEach(
      b =>
        (b.onclick = () => {
          gn.c.splice(b.dataset.q, 1);
          d();
        })
    );
    $$('[data-ad]', e).forEach(
      b =>
        (b.onclick = () => {
          if (gn.c.length < 12) gn.c.push(b.dataset.ad);
          Au.one(T.frm(T.voice(b.dataset.ad, 'four', 5)), 'gtr', 1.5, 0.03);
          d();
        })
    );
    $('#gp', e).onchange = x => (gn.p = +x.target.value);
  };
  d();
};
const genFill = p => {
  const x = exBuild('R' + gn.p, { ch: gn.c.length ? gn.c : ['C', 'G7'] });
  p.v[0].a = x.bars.flat().map(n => ({ p: n.p[0], d: Math.round(n.b * 2) }));
  const f = x.bars[0][0].p[0];
  p.v[0].a.push({ p: f, d: 8 });
};

// ---- EDITOR ----
const FG = d => {
  const h = [8, 6, 4].includes(d),
    st = d < 8,
    dot = d == 6 || d == 3;
  return `<svg viewBox="0 0 24 30"><ellipse cx="10" cy="${st ? 23 : 15}" rx="6" ry="4.4" transform="rotate(-18 10 ${st ? 23 : 15})" fill="${h ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${h ? 2.2 : 1}"/>${st ? '<path d="M15.6 22V4" stroke="currentColor" stroke-width="1.8"/>' : ''}${d == 1 ? '<path d="M15.6 4c1 5 6 5 5 12" fill="none" stroke="currentColor" stroke-width="2"/>' : ''}${dot ? `<circle cx="21" cy="${st ? 23 : 15}" r="2"/>` : ''}</svg>`;
};
const DEF = { e1: 8, e2: 4, e4: 8, satb: 4, fab: 4, org: 4, canto: 2, tin: 4, canon: 4, gtr: 2, moderno: 8, libre: 4 };
V.editor = {
  n: 'Editor',
  full: 1,
  f(id) {
    const p = St.ob[id];
    if (!p) return { t: 'Editor', h: '<p class="pad">Esta obra ya no existe.</p>' };
    return {
      t: esc(p.t),
      r: '<button class="nb" id="mr">Más</button>',
      h: `<div class="ed"><div class="eds" id="es"><div class="sheet" id="pt"></div><p class="cap" id="ins"></p></div><div class="edst"><button id="ck">Corregir</button><span id="ms"></span></div><div class="edk"><div class="kr" id="kv"></div><div class="kr" id="kd"></div><div class="kr kp" id="kp"></div><div class="kr" id="km"></div><div class="kr kt" id="kt"></div></div></div>`,
      on(e) {
        editor(e, JSON.parse(JSON.stringify(p)));
      }
    };
  }
};
function editor(e, p) {
  const ac = T.sigAcc(T.sig(p.k, p.m)),
    les = p.les && LE[p.les],
    cantoT = p.ty == 'canto';
  let v = p.v.findIndex(x => !x.fix),
    i = -1,
    dur = DEF[p.sp] || 2,
    manual = 0,
    undo = [],
    R = null,
    ana = 0,
    solo = 0;
  if (v < 0) v = 0;
  const A = () => p.v[v].a,
    tot = (k = v) => p.v[k].a.reduce((s, n) => s + (n.d || 0), 0),
    fx = () => {
      const f = p.v.filter(x => x.fix && !p.canon && !p.tin).map(x => x.a.reduce((s, n) => s + (n.d || 0), 0));
      return f.length ? Math.max(...f) : 0;
    },
    LB = Cp.blen(p),
    full = () => fx() && tot() >= fx();
  const snap = () => {
      undo.push(JSON.stringify(p.v.map(x => x.a)));
      if (undo.length > 80) undo.shift();
    },
    lastN = () => {
      for (let k = A().length - 1; k >= 0; k--) if (!A()[k].bar) return k;
      return -1;
    },
    tg = () => (i >= 0 ? i : lastN());
  const guide = () => {
    if (manual || cantoT || p.ty == 'gtr' || /^(e2|e4|canon|tin)$/.test(p.sp)) return;
    const t = tot();
    for (let k = 0; k < p.v.length; k++) {
      if (k == v) continue;
      let q = 0;
      for (const n of p.v[k].a) {
        if (q == t) {
          dur = n.d;
          return;
        }
        q += n.d;
      }
    }
  };
  const center = () => ({ S: 'b4', A: 'e4', T: 'a3', B: 'd3', G: v ? 'a3' : 'c5', M: 'a4' })[p.v[v].n] || 'a4';
  const near = (s, ref) => {
    const r = T.P(ref),
      ri = r.s + 7 * r.o;
    let b = null;
    for (let o = r.o - 1; o <= r.o + 1; o++) {
      const d = Math.abs(s + 7 * o - ri);
      if (!b || d < b.d) b = { o, d };
    }
    return T.pstr({ s, a: ac[s], o: b.o });
  };
  const refP = () => {
    if (i >= 0 && A()[i].p) return A()[i].p;
    for (let k = (i >= 0 ? i : A().length) - 1; k >= 0; k--) if (A()[k].p) return A()[k].p;
    return center();
  };
  const snd = n => {
    if (!n) return;
    const m = T.P(n).m - (p.ty == 'coro' ? 0 : 12);
    const at = tg();
    let t = 0;
    for (let k = 0; k < at; k++) t += A()[k].d || 0;
    if (p.ty == 'coro' && p.v.length > 1 && !solo) {
      const s = Cp.slices(p)
        .filter(s => s.t <= t)
        .pop();
      const ms = s ? s.n.filter(Boolean).map(x => x.q.m) : [m];
      Au.one(ms.length ? ms : [m], 'vox', 0.7);
    } else Au.one([m], p.ty == 'gtr' ? 'gtr' : 'vox', 0.6);
  };
  const done = () => {
    Cp.derive(p);
    p.sc = Cp.falta(p) ? null : Cp.check(p).score;
    St.saveOb(p);
    draw();
  };
  const put = q => {
    if (p.v[v].fix) return toast('Esta voz está dada');
    snap();
    if (i >= 0) {
      A()[i].p = q;
    } else {
      if (full()) return toast('La voz ya está completa');
      guide();
      const d = fx() ? Math.min(dur, fx() - tot()) : dur;
      A().push({ p: q, d });
      manual = 0;
      guide();
    }
    if (q) p.mn = (p.mn || 0) + 1;
    done();
    if (q) snd(q);
  };
  const step = k => {
    const t = tg();
    if (t < 0 || !A()[t].p || p.v[v].fix) return;
    snap();
    const q = T.P(A()[t].p),
      x = q.s + 7 * q.o + k,
      s = T.mod(x, 7);
    A()[t].p = T.pstr({ s, a: ac[s], o: Math.floor(x / 7) });
    p.mn = (p.mn || 0) + 0.5;
    done();
    snd(A()[t].p);
  };
  const alt = k => {
    const t = tg();
    if (t < 0 || !A()[t].p || p.v[v].fix) return;
    snap();
    const q = T.P(A()[t].p);
    const n = q.a == k ? (ac[q.s] == k ? 0 : ac[q.s]) : k;
    A()[t].p = T.pstr({ ...q, a: n });
    done();
    snd(A()[t].p);
  };
  const setD = d => {
    dur = d;
    manual = 1;
    if (i >= 0 && !p.v[v].fix) {
      snap();
      A()[i].d = d;
      done();
    } else keys();
  };
  const del = () => {
    const t = tg();
    if (p.v[v].fix) return;
    if (i < 0 && A().length && A()[A().length - 1].bar) {
      snap();
      A().pop();
      return done();
    }
    if (t < 0) return;
    snap();
    A().splice(t, 1);
    if (i >= 0) {
      i = Math.min(i, A().length - 1);
      while (i >= 0 && A()[i]?.bar) i--;
    }
    done();
  };
  const move = k => {
    if (k < 0) i = i < 0 ? lastN() : Math.max(0, i - 1);
    else if (i >= 0) {
      i++;
      if (i >= A().length) i = -1;
    }
    while (i >= 0 && A()[i]?.bar) i += k;
    if (i >= A().length || i < -1) i = -1;
    draw();
    if (i >= 0) snd(A()[i].p);
  };
  const complete = () =>
    fx()
      ? p.v.every(x => x.a.reduce((s, n) => s + (n.d || 0), 0) >= fx())
      : !cantoT && p.v.every(x => x.a.length) && new Set(p.v.map((_, k) => tot(k))).size == 1;
  function draw() {
    const c = Cp.check(p, { part: fx() && complete() ? 0 : 1 }),
      col = {};
    c.iss.forEach(s => {
      if (s.sv != 'info') s.at.forEach(a => (col[a] = s.sv == 'mal' ? '#c0271c' : col[a] || '#b87400'));
    });
    const id = v + '.' + (i >= 0 ? i : 'x');
    if (i >= 0) col[id] = '#1f5fae';
    const t = Cp.total(p),
      ex = !cantoT && i < 0 && !full() && tot() >= t && t % LB == 0 && t > 0 ? 1 : 0;
    const pt = $('#pt', e);
    R = Cp.draw(pt, p, { col, ana, extra: ex, open: 1, scale: p.v.length > 2 ? 0.74 : 0.82, gap: p.v.length > 2 ? 14 : 8, nums: 1 });
    if (R.svg) {
      const bx = (x, y, h) => {
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        for (const [k, z] of Object.entries({
          x,
          y,
          width: i >= 0 ? 17 : 10,
          height: h,
          rx: 3,
          fill: '#2d68b2',
          'fill-opacity': i >= 0 ? 0.16 : 0.3,
          class: 'cur'
        }))
          r.setAttribute(k, z);
        R.svg.appendChild(r);
      };
      if (i >= 0) {
        const h = R.hits.find(h => h.id == id);
        if (h) bx(h.x - 9, h.y - 26, 50);
      } else if (cantoT) {
        const h = R.hits[R.hits.length - 1];
        bx(h ? h.x + 12 : 50, h ? h.y - 18 : 22, 36);
      } else if (!full()) {
        const g = R.gh?.[v];
        if (g) bx(g.x - 2, g.y - 6 + (p.v.length > 1 && p.ty != 'coro' && v ? 22 : 0), 30);
      }
      const k = $('.cur', R.svg);
      if (k && !Au.on) {
        const m = $('#es', e),
          y = k.getBoundingClientRect().top - m.getBoundingClientRect().top;
        if (y < 10 || y > m.clientHeight - 70) m.scrollTop += y - m.clientHeight / 2;
      }
    }
    $('#ins', e).textContent = les ? les.tr.ins : p.ins ? p.ins : 'Elige figura y toca una nota. Pulsa una nota escrita para cambiarla.';
    const w = c.iss.find(s => s.sv != 'info');
    const m = $('#ms', e);
    m.className = w ? w.sv : 'ok';
    m.textContent = w
      ? w.m
      : full() && !complete()
        ? 'Voz completa. Pasa a la siguiente.'
        : complete() && fx()
          ? 'Todo escrito. Dale a Corregir.'
          : tot()
            ? 'Sin avisos'
            : '';
    keys();
  }
  function keys() {
    const pl = $('#kv', e);
    pl.innerHTML = `<button id="pp" class="pl ${Au.on ? 'on' : ''}" aria-label="Escuchar">${Au.on ? ico.stop : ico.play}</button>${p.v.length > 1 ? p.v.map((x, k) => `<button data-v="${k}" class="${k == v ? 'on' : ''}" ${x.fix ? 'disabled' : ''}>${p.ty == 'gtr' ? (k ? 'Bajo' : 'Melodía') : Cp.VN[x.n]}</button>`).join('') : `<span class="vv">${cantoT ? 'Canto' : 'Melodía'}</span>`}<button id="un" aria-label="Deshacer" ${undo.length ? '' : 'disabled'}>${ico.desh}</button>`;
    const ds = cantoT ? [2, 4] : p.sp == 'e1' ? [8] : p.sp == 'e2' || p.sp == 'e4' ? [8, 4] : [8, 6, 4, 3, 2, 1],
      cd = i >= 0 ? A()[i]?.d : guideD();
    $('#kd', e).innerHTML =
      ds
        .map(
          d =>
            `<button data-d="${d}" class="${d == cd ? 'on' : ''}" aria-label="${{ 8: 'Redonda', 6: 'Blanca con puntillo', 4: 'Blanca', 3: 'Negra con puntillo', 2: 'Negra', 1: 'Corchea' }[d]}">${cantoT ? (d == 2 ? 'breve' : 'larga') : FG(d)}</button>`
        )
        .join('') + (cantoT ? '' : '<button data-r aria-label="Silencio">Sil.</button>');
    const ix = i >= 0 ? i : A().length,
      ref = refP(),
      ok = !p.v[v].fix && (i >= 0 || !full()),
      d = i >= 0 ? A()[i]?.d || 2 : guideD();
    $('#kp', e).innerHTML = [0, 1, 2, 3, 4, 5, 6]
      .map(s => {
        const q = near(s, ref),
          h = ok && tot() + Cp.total(p) > 0 ? Cp.hint(p, v, ix, { p: q, d }) : '';
        return `<button data-n="${q}" class="${h}" ${ok ? '' : 'disabled'}>${T.name({ s, a: ac[s] }, St.S.set.lat)}</button>`;
      })
      .join('');
    $('#km', e).innerHTML = [
      ['l', ico.izq, 'Anterior'],
      ['r', ico.der, 'Siguiente'],
      ['u', ico.sube, 'Subir un grado'],
      ['d', ico.baja, 'Bajar un grado'],
      ['s', '♯', 'Sostenido'],
      ['b', '♭', 'Bemol'],
      ['i', ico.mete, 'Insertar'],
      ['x', ico.borra, 'Borrar']
    ]
      .map(([k, t, a]) => `<button data-k="${k}" aria-label="${a}">${t}</button>`)
      .join('');
    const four = p.v.length == 4 && p.ty == 'coro';
    $('#kt', e).innerHTML = [
      cantoT && ['c,', 'Respiro'],
      cantoT && ['c;', 'Pausa'],
      cantoT && ['c::', 'Final'],
      four && ['fi', 'Completar voces'],
      four && ['an', ana ? 'Quitar acordes' : 'Ver acordes'],
      p.tin && ['ti', `Regla: ${p.tin.pos}ª ${p.tin.dir < 0 ? 'inferior' : p.tin.dir > 0 ? 'superior' : 'alterna'}`],
      !cantoT && !fx() && ['re', 'Repetir'],
      p.ty != 'gtr' && ['le', 'Letra'],
      p.v.length > 1 && p.ty == 'coro' && ['so', solo ? 'Oír todas' : 'Oír solo mi voz']
    ]
      .filter(Boolean)
      .map(([k, t]) => `<button class="chip" data-t="${k}">${t}</button>`)
      .join('');
  }
  const guideD = () => {
    const o = dur;
    guide();
    return dur || o;
  };
  $('.edk', e).onclick = x => {
    const b = x.target.closest('button');
    if (!b || b.disabled) return;
    const D = b.dataset;
    if (b.id == 'pp') {
      if (Au.on) {
        Au.stop();
        return keys();
      }
      let from = 0;
      if (i > 0) {
        let t = 0;
        for (let k = 0; k < i; k++) t += A()[k].d || 0;
        from = (Math.floor(t / LB) * LB) / 2;
      }
      playPz(p, R, { from, only: solo ? v : null, h: { onStop: () => document.contains(e) && keys() } });
      return keys();
    }
    if (b.id == 'un') {
      const u = undo.pop();
      if (u) {
        JSON.parse(u).forEach((a, k) => (p.v[k].a = a));
        i = -1;
        done();
      }
      return;
    }
    if (D.v) {
      v = +D.v;
      i = -1;
      manual = 0;
      return draw();
    }
    if (D.d) return setD(+D.d);
    if ('r' in D) return put(null);
    if (D.n) return put(D.n);
    if (D.k)
      return {
        l: () => move(-1),
        r: () => move(1),
        u: () => step(1),
        d: () => step(-1),
        s: () => alt(1),
        b: () => alt(-1),
        x: del,
        i: () => {
          const t = tg();
          if (t < 0 || full() || p.v[v].fix) return;
          snap();
          A().splice(t + 1, 0, { p: A()[t].p, d: A()[t].d });
          i = t + 1;
          done();
        }
      }[D.k]();
    if (D.t) {
      const t = D.t;
      if (t[0] == 'c' && t != 'c') {
        snap();
        const at = i >= 0 ? i + 1 : A().length;
        if (A()[at - 1]?.bar) A()[at - 1].bar = t.slice(1);
        else A().splice(at, 0, { bar: t.slice(1) });
        if (i >= 0) i = -1;
        return done();
      }
      if (t == 'fi') {
        const r = Cp.fill(p);
        if (!r) return toast('Escribe antes la soprano o el bajo');
        if (r.fail != null) return toast(`No encuentro acorde para la nota ${r.fail + 1}. Cámbiala.`);
        snap();
        p.v = r.p.v;
        i = -1;
        ana = 1;
        done();
        return toast('Voces completadas. Escucha y cambia lo que quieras.');
      }
      if (t == 'an') {
        ana ^= 1;
        return draw();
      }
      if (t == 'so') {
        solo ^= 1;
        return keys();
      }
      if (t == 'ti') {
        const o = [
            [1, -1],
            [2, -1],
            [1, 1],
            [2, 1],
            [1, 0]
          ],
          k = o.findIndex(z => z[0] == p.tin.pos && z[1] == p.tin.dir);
        [p.tin.pos, p.tin.dir] = o[(k + 1) % o.length];
        return done();
      }
      if (t == 're') {
        const n = A().filter(n => !n.bar);
        if (!n.length) return;
        snap();
        const b = Math.max(LB, Math.min(4 * LB, Math.ceil(tot() / LB) * LB));
        let q = 0;
        const seg = [];
        for (let k = n.length - 1; k >= 0 && q < b; k--) {
          seg.unshift({ ...n[k] });
          q += n[k].d;
        }
        const r = tot() % LB;
        if (r) A().push({ p: null, d: LB - r });
        A().push(...seg);
        i = -1;
        done();
        return toast('Últimos compases repetidos');
      }
      if (t == 'le') return letra();
    }
  };
  const letra = () => {
    const k = p.ty == 'coro' ? 0 : v,
      N = p.v[k].a.filter(n => n.p);
    modal(
      'Letra',
      `<p class="dim">Separa sílabas con guion y palabras con espacio. Un guion bajo (_) alarga la sílaba: A-ve _ Ma-ri-a</p><textarea id="lt" class="ta" rows="4">${esc(
        N.map(n => n.l || '_')
          .join(' ')
          .replace(/( _)+$/, '')
      )}</textarea><p class="dim">${N.length} notas en ${p.ty == 'coro' ? 'la soprano' : 'la melodía'}.</p><button class="btn pri" id="lo">Poner letra</button>`,
      x =>
        ($('#lo', x).onclick = () => {
          snap();
          const w = $('#lt', x)
            .value.trim()
            .split(/[\s-]+/)
            .filter(Boolean);
          N.forEach((n, j) => {
            const s = w[j];
            if (!s || s == '_') delete n.l;
            else n.l = s;
          });
          closeM();
          done();
        })
    );
  };
  $('#pt', e).onclick = x => {
    if (!R?.svg) return;
    const r = R.svg.getBoundingClientRect(),
      X = (x.clientX - r.left) / R.scale,
      Y = (x.clientY - r.top) / R.scale;
    let b = null,
      bd = 1e9;
    R.hits.forEach(h => {
      if (h.id == null) return;
      const d = Math.hypot(h.x - X, (h.y - Y) * 0.8);
      if (d < bd) {
        bd = d;
        b = h;
      }
    });
    if (b && bd < 34) {
      const [a, c] = ('' + b.id).split('.').map(Number);
      if (p.v[a].fix) return toast(p.tin || p.canon ? 'Voz automática' : 'Voz dada');
      v = a;
      i = c;
      draw();
      snd(A()[i].p);
    } else {
      i = -1;
      draw();
    }
  };
  $('#ck', e).onclick = () =>
    correct(
      p,
      a => {
        const [q, c] = a.split('.').map(Number);
        if (!p.v[q].fix) {
          v = q;
          i = c;
          draw();
        }
      },
      () => St.saveOb(p)
    );
  $('#mr').onclick = () =>
    modal(
      'Más opciones',
      grp('', [
        row('Título', esc(p.t), 'id="o1"'),
        row('Tempo', p.bpm + ' negras por minuto', 'id="o2"'),
        row('Exportar', 'MusicXML y MIDI para MuseScore', 'id="o3"'),
        row('Duplicar', '', 'id="o4"'),
        row('Borrar', '', 'id="o5"')
      ]) + (p.rev ? grp('Último consejo', `<div class="pad">${revHtml(p.rev)}</div>`) : ''),
      x => {
        $('#o1', x).onclick = () =>
          modal(
            'Título',
            `<input id="tt" class="ta" maxlength="60" value="${esc(p.t)}"><button class="btn pri" id="ok">Guardar</button>`,
            y =>
              ($('#ok', y).onclick = () => {
                p.t = $('#tt', y).value.trim() || 'Sin título';
                St.saveOb(p);
                $('#ti').textContent = p.t;
                closeM();
              })
          );
        $('#o2', x).onclick = () =>
          modal(
            'Tempo',
            `<input type="range" id="tr" min="40" max="168" value="${p.bpm}"><p class="mid"><b id="tv">${p.bpm}</b></p>`,
            y =>
              ($('#tr', y).oninput = z => {
                p.bpm = +z.target.value;
                $('#tv', y).textContent = p.bpm;
                St.saveOb(p);
              })
          );
        $('#o3', x).onclick = () => exporta(p);
        $('#o4', x).onclick = () => {
          const q = JSON.parse(JSON.stringify(p));
          q.id = Cp.piece({ v: [] }).id;
          q.t += ' (2)';
          delete q.nube;
          closeM();
          St.saveOb(q);
          go('editor', q.id, 1);
        };
        $('#o5', x).onclick = () =>
          ask(
            'Borrar',
            `¿Borrar «${esc(p.t)}»? No se puede deshacer.`,
            () => {
              St.delOb(p.id);
              back();
            },
            'Borrar'
          );
      }
    );
  draw();
}
// Corrector: informe completo
function correct(p, pick, save) {
  const ft = Cp.falta(p),
    r = Cp.check(p, { part: ft ? 1 : 0 });
  const D = { mal: 'Error', ojo: 'Revisa', info: 'Idea' };
  modal(
    'Corrector',
    `<div class="scr"><div class="sn ${ft ? 's0' : 's' + (r.score >= 85 ? 3 : r.score >= 65 ? 2 : 1)}">${ft ? '…' : r.score}</div><div>${ft ? `<p><b>En marcha.</b> ${ft}.</p><p class="dim">De momento reviso lo escrito.</p>` : r.good.map(g => `<p>${g}</p>`).join('')}</div></div>${
      r.iss.length
        ? `<div class="grp">${r.iss
            .slice(0, 24)
            .map(
              (s, k) =>
                `<button class="row is ${s.sv}" data-s="${k}"><span class="rt"><i class="dt2"></i><span><b>${esc(s.m)}</b><small>${esc(s.w)}</small></span></span><em>${D[s.sv]}</em></button>`
            )
            .join('')}</div>`
        : `<p class="mid">${ft ? 'Lo escrito está limpio.' : 'Limpio. Ahora escucha si además te gusta.'}</p>`
    }<div class="btns"><button class="btn pri" id="rv">Pedir consejo a Púa</button></div><div id="ro"></div>`,
    e => {
      $$('[data-s]', e).forEach(
        b =>
          (b.onclick = () => {
            const a = r.iss[b.dataset.s].at[0];
            closeM();
            if (a) pick(a);
          })
      );
      $('#rv', e).onclick = () => {
        p.rev = aconseja(p);
        save();
        $('#ro', e).innerHTML = `<div class="grp"><div class="pad">${revHtml(p.rev)}</div></div>`;
        $('#ro', e).scrollIntoView({ block: 'start', behavior: 'smooth' });
        if (St.una('cons' + p.id)) xp(10);
      };
    }
  );
  if (!ft && r.score >= 80 && !p.okx && (p.mn || 0) < 6 && !p.gen) {
    if (p.les) toast('Escribe tú al menos una voz para superar la lección');
  } else if (!ft && r.score >= 80 && !p.okx) {
    p.okx = 1;
    save();
    xp(30);
    if (p.les && (St.S.les[p.les] || 0) < 2) {
      St.S.les[p.les] = 2;
      St.save();
      gana(25, 1);
      const nx = LEO[LE[p.les].r],
        z = nx[nx.indexOf(p.les) + 1];
      premio({
        k: 'componer',
        ic: 'com',
        pre: '¡Lección superada!',
        t: LE[p.les].t,
        d: z ? `Siguiente: ${LE[z].t}.` : 'Has acabado la ruta.',
        co: 25,
        gr: 1
      });
      mira();
      rachaHoy();
    }
  }
}
const revHtml = r =>
  `<div class="pcon">${pua(r.mejorar?.length ? 'normal' : 'feliz', 64)}<div>${(r.bien || []).map(b => `<p class="gd">${esc(b)}</p>`).join('')}${(r.mejorar || []).map(m => `<div class="mj"><b>${esc(m.donde)}</b><p>${esc(m.que)}</p><p class="dim">${esc(m.como)}</p></div>`).join('')}${r.idea ? `<p><b>Siguiente paso.</b> ${esc(r.idea)}</p>` : ''}${r.escucha ? `<p><b>Escucha.</b> ${esc(r.escucha)}</p>` : ''}</div></div>`;
// Púa mira la idea musical: forma de la línea, punto más alto, ritmo, respiración y final. Las reglas ya las mira el corrector
const OIR = {
  canto: [
    'Ave maris stella: cada frase sube, se apoya y baja a casa.',
    'Pange lingua: empieza y acaba en la misma zona, y solo una vez toca techo.'
  ],
  coro: [
    'Victoria, «O magnum mysterium»: las voces entran de una en una con la misma idea.',
    'Morales o Guerrero: qué poco salta cada voz por separado.',
    'Bach, cualquier coral: mira solo el bajo. Ya es una melodía.'
  ],
  gtr: [
    'Sor, op. 31 nº 1: con dos voces ya está todo.',
    'Tárrega, «Lágrima»: la melodía respira en cada compás.',
    'Villa-Lobos, Preludio nº 4: una idea, silencio, y la repite más alta.'
  ]
};
function aconseja(p) {
  const c = Cp.check(p, { part: Cp.falta(p) ? 1 : 0 }),
    LB = Cp.blen(p),
    vi = Math.max(
      0,
      p.v.findIndex(v => !v.fix)
    ),
    nV = p.v.length > 1 ? (p.ty == 'gtr' ? (vi ? 'bajo' : 'melodía') : Cp.VN[p.v[vi].n].toLowerCase()) : 'melodía',
    N = [],
    bien = [],
    mal = [];
  let t = 0;
  p.v[vi].a.forEach(n => {
    if (n.bar) return;
    N.push({ ...n, t, m: n.p ? T.P(n.p).m : null, st: n.p ? T.P(n.p).s + 7 * T.P(n.p).o : null });
    t += n.d || 0;
  });
  const L = N.filter(n => n.p),
    co = n => (p.ts ? `c. ${Math.floor(n.t / LB) + 1}` : `nota ${N.indexOf(n) + 1}`),
    nb = Math.ceil(t / LB),
    no = n => T.name(T.P(n.p), St.S.set.lat),
    pon = (d, q, h, w) => mal.push({ donde: d, que: q, como: h, w });
  if (L.length < 4)
    return {
      bien: [],
      mejorar: [],
      idea: 'Escribe al menos ocho notas y te digo algo con sentido. Para arrancar: tres notas seguidas, un salto y vuelta.',
      f: St.iso()
    };
  const mx = Math.max(...L.map(n => n.m)),
    mn = Math.min(...L.map(n => n.m)),
    alt = L.filter(n => n.m == mx),
    uno = alt[0],
    pos = uno.t / Math.max(1, t),
    am = mx - mn,
    arp = L.slice(1).reduce((a, n, i) => a + Math.abs(n.st - L[i].st), 0) / (L.length - 1) > 2.6,
    mala = c.iss.find(x => x.sv == 'mal');
  // punto más alto
  const sep = alt.filter((n, i) => !i || n.t - alt[i - 1].t - alt[i - 1].d > 0).length;
  if (sep > 2 && !arp)
    pon(
      `${nV}, ${[...new Set(alt.map(co))].slice(0, 4).join(', ')}`,
      `La nota más alta, ${no(uno)}, sale ${alt.length} veces.`,
      'Déjala para un solo momento. En los demás, un grado más abajo.',
      3
    );
  else if (alt[alt.length - 1].t / t < 0.2 && L.length > 7 && !arp)
    pon(co(uno), 'El punto más alto llega nada más empezar.', 'Guárdalo: suele pesar más pasada la mitad.', 2);
  else if (pos >= 0.45 && pos <= 0.85 && am > 4)
    bien.push(`El punto más alto, ${no(uno)}, llega en ${p.ts ? 'el ' + co(uno) : 'su sitio'}: buen lugar.`);
  if (am < 5 && L.length > 7)
    pon(nV, `Se mueve en ${new Set(L.map(n => n.st)).size} notas.`, 'Abre una vez el ámbito hasta la quinta y vuelve.', 2);
  else if (p.ty != 'gtr' && am > 17) pon(nV, 'Abarca más de una octava y media.', 'Para cantarla, que no pase de una décima.', 3);
  // saltos que no vuelven
  for (let i = 1; i < L.length - 1 && !arp; i++) {
    const a = L[i].st - L[i - 1].st,
      b = L[i + 1].st - L[i].st;
    if (Math.abs(a) > 4 && (Math.sign(b) == Math.sign(a) || Math.abs(b) > 3)) {
      pon(
        `${co(L[i])}, ${nV}`,
        `Salto de ${Math.abs(a) + 1}ª que sigue de largo.`,
        `Después de ${no(L[i])}, vuelve por grado hacia ${a > 0 ? 'abajo' : 'arriba'}.`,
        2.5
      );
      break;
    }
  }
  // ritmo
  const D = {};
  N.forEach(n => (D[n.d] = (D[n.d] || 0) + 1));
  const ma = Math.max(...Object.values(D)) / N.length,
    libre = !['e1', 'e2', 'e4', 'canto', 'tin'].includes(p.sp);
  if (libre && p.ts) {
    if (ma > 0.85 && N.length > 9 && !arp)
      pon(nV, 'Casi todas las notas duran lo mismo.', 'Cambia un compás: negra con puntillo y corchea, o una nota larga.', 2.2);
    const C = [...Array(nb)].map((_, b) =>
        N.filter(n => n.t >= b * LB && n.t < (b + 1) * LB)
          .map(n => n.t - b * LB + ':' + n.d + (n.p ? '' : 'r'))
          .join()
      ),
      rep = C.slice(0, -1).filter((x, i) => x && C.indexOf(x) < i).length;
    if (nb > 4 && !rep && ma < 0.85)
      pon(
        nV,
        'Ningún compás repite ritmo.',
        `Quédate con el del c. 1 y úsalo otra vez en el c. ${Math.min(nb - 1, 5)}. El oído lo agradece.`,
        2.1
      );
    else if (nb > 3 && rep && ma < 0.9) bien.push('Un ritmo vuelve y une la frase.');
    // respiración
    let run = 0,
      pe = 0,
      de = null;
    N.forEach(n => {
      if (!n.p || n.d >= 6) {
        run = 0;
        return;
      }
      if (!run) de = n;
      run += n.d;
      if (run > pe) pe = run;
    });
    if (p.ty != 'gtr' && pe > LB * 4)
      pon(
        nV,
        `Van ${Math.floor(pe / LB)} compases seguidos sin sitio para respirar.`,
        'Pon un silencio o una nota larga cada cuatro.',
        2.4
      );
  }
  // repetir nota
  let rp = 1;
  for (let i = 1; i < L.length; i++) {
    rp = L[i].m == L[i - 1].m ? rp + 1 : 1;
    if (rp == 4) {
      pon(co(L[i]), `${no(L[i])} se repite cuatro veces seguidas.`, 'Cambia la segunda o la tercera por su vecina de arriba.', 1.6);
      break;
    }
  }
  // final
  if (!Cp.falta(p) || p.ty == 'gtr' || p.ty == 'canto') {
    const u = L[L.length - 1],
      tn = T.pc(T.note(p.k));
    if (nb > 1 || !p.ts) {
      if (u.m % 12 != tn && !p.v[vi].fix && p.v.length < 2 && !/final|acaba/i.test(mala?.m || ''))
        pon(
          'Final',
          `Acabas en ${no(u)}, no en ${lat(p.k)}.`,
          'Si es una pregunta, perfecto. Si es el final, cierra en casa llegando por grado.',
          2.3
        );
      else if (u.m % 12 == tn && L.length > 1 && Math.abs(u.st - L[L.length - 2].st) == 1)
        bien.push(`Cierras en ${lat(p.k)} por grado: suena a final.`);
      if (p.ts && u.d < 4 && nb > 3) pon('Final', 'La última nota es muy corta.', 'Dale al menos una blanca: deja que se apague.', 1.5);
    }
  }
  // voces juntas
  if (p.v.length == 2 && p.ty == 'coro') {
    const S = Cp.slices(p).filter(s => s.n[0] && s.n[1]),
      lej = S.filter(s => s.n[0].q.m - s.n[1].q.m > 16).length;
    if (S.length > 5 && lej > S.length * 0.4)
      pon('Las dos voces', 'Van muy separadas casi todo el rato.', 'Acércalas a la sexta o la décima.', 1.8);
  }
  if (mala) pon('Antes que nada', mala.m.replace(/\.?$/, '.'), mala.w, 5);
  if (!bien.length) bien.push(...c.good.slice(0, 1));
  if (!bien.length && !mal.length) bien.push('No encuentro nada que tocar. Ahora escúchala sin mirar y decide tú.');
  mal.sort((a, b) => b.w - a.w);
  const O = OIR[p.ty == 'gtr' ? 'gtr' : p.ty == 'canto' ? 'canto' : 'coro'],
    h = [...p.id].reduce((a, x) => a + x.charCodeAt(0), 0) + L.length,
    ID =
      p.ty == 'gtr'
        ? [
            'Toca la melodía sola, cantándola. Lo que no cantas, sobra.',
            'Repite los dos primeros compases una tercera más arriba y escucha qué pide después.',
            'Quita la mitad de los bajos y escucha si los echas de menos.'
          ]
        : p.ty == 'canto'
          ? ['Cántala entera de memoria. Donde dudes, la línea no está clara.', 'Escribe una respuesta: mismo comienzo, otro final.']
          : [
              'Canta cada voz por separado. Todas tienen que tener gracia.',
              'Escribe cuatro compases más con el ritmo del primero.',
              'Cambia el texto de sitio: que la sílaba fuerte caiga en la nota más alta.'
            ];
  return {
    bien: bien.slice(0, 2),
    mejorar: mal.slice(0, 3).map(({ w, ...x }) => x),
    idea: ID[h % ID.length],
    escucha: O[h % O.length],
    f: St.iso()
  };
}
function exporta(p) {
  const x = Cp.musicxml(p),
    fn =
      p.t
        .normalize('NFD')
        .replace(/[^\w ]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .toLowerCase() || 'obra';
  modal(
    'Exportar',
    `<p>El ZIP lleva dos archivos: <b>MusicXML</b> (ábrelo en MuseScore, Sibelius o Dorico) y <b>MIDI</b>.</p><div class="btns"><button class="btn pri" id="z">Descargar ZIP</button><button class="btn" id="c">Copiar MusicXML</button></div>`,
    e => {
      $('#c', e).onclick = () => copy(x);
      $('#z', e).onclick = () =>
        entrega(
          new Blob(
            [
              Cp.zip([
                [fn + '.musicxml', x],
                [fn + '.mid', Cp.midi(p)]
              ])
            ],
            { type: 'application/zip' }
          ),
          fn + '.zip'
        );
    }
  );
}
