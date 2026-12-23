/* Mesin kecil untuk website ini. Setiap halaman punya <template id="halaman"> berisi tampilan,
   dan class Halaman berisi logika. Komponen (kartu, simbol, telur, sampul) ada di komponen.js. */
(function () {
  const KOMP = (window.KOMPONEN = window.KOMPONEN || {});
  class Dasar {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(o) { this.state = Object.assign({}, this.state, typeof o === 'function' ? o(this.state) : o); this.__gambar && this.__gambar(); }
    renderVals() { return {}; }
  }
  window.Dasar = Dasar;
  const ambil = (jalur, v) => jalur.trim().split('.').reduce((o, k) => (o == null ? undefined : o[k]), v);
  const SATU = /^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/, BANYAK = /\{\{\s*([\w.]+)\s*\}\}/g;
  const nilai = (s, v) => { const m = SATU.exec(s); if (m) return ambil(m[1], v); return s.replace(BANYAK, (_, j) => { const x = ambil(j, v); return x == null ? '' : x; }); };
  function bangun(simpul, v, induk) {
    simpul.childNodes.forEach((n) => {
      if (n.nodeType === 3) { induk.appendChild(document.createTextNode(n.nodeValue.includes('{{') ? String(nilai(n.nodeValue, v) ?? '') : n.nodeValue)); return; }
      if (n.nodeType !== 1) return;
      const nama = n.localName;
      if (nama === 'sc-if') { if (nilai(n.getAttribute('value'), v)) bangun(n, v, induk); return; }
      if (nama === 'sc-for') { const as = n.getAttribute('as'); (nilai(n.getAttribute('list'), v) || []).forEach((x) => bangun(n, Object.assign({}, v, { [as]: x }), induk)); return; }
      if (nama === 'dc-import') {
        const d = document.createElement('div'), p = {};
        for (const a of n.attributes) if (a.name !== 'name' && a.name !== 'hint-size') p[a.name] = nilai(a.value, v);
        d.style.width = '100%'; d.__k = { nama: n.getAttribute('name'), props: p }; induk.appendChild(d); return;
      }
      const e = n.cloneNode(false); e.__h = {};
      for (const a of Array.from(n.attributes)) {
        const x = a.value.includes('{{') ? nilai(a.value, v) : a.value;
        if (a.name === 'onclick' || a.name === 'onchange') { e.removeAttribute(a.name); if (typeof x === 'function') e.__h[a.name === 'onclick' ? 'click' : n.getAttribute('type') === 'checkbox' ? 'change' : 'input'] = x; continue; }
        if (a.name === 'value' && nama === 'input') { e.__nilai = x == null ? '' : String(x); e.removeAttribute('value'); continue; }
        if (a.name === 'checked') { e.__cek = !!x; e.removeAttribute('checked'); continue; }
        if (x !== a.value) e.setAttribute(a.name, x == null ? '' : x);
      }
      bangun(n, v, e); induk.appendChild(e);
    });
  }
  const pasang = (e) => { if (e.__siap || !e.__h) return; e.__siap = {}; };
  function dengar(e) {
    if (e.nodeType !== 1) return;
    if (e.__h) { pasang(e); for (const t in e.__h) if (!e.__siap[t]) { e.__siap[t] = 1; e.addEventListener(t, (ev) => e.__h[t] && e.__h[t](ev)); } }
    if (e.__nilai !== undefined && e.value !== e.__nilai) e.value = e.__nilai;
    if (e.__cek !== undefined && e.checked !== e.__cek) e.checked = e.__cek;
    if (e.__k) { if (!e.__c) hidupkan(e); return; }
    e.childNodes.forEach(dengar);
  }
  function samakan(lama, baru) {
    const L = Array.from(lama.childNodes), B = Array.from(baru.childNodes);
    for (let i = 0; i < Math.max(L.length, B.length); i++) {
      const a = L[i], b = B[i];
      if (!b) { a.remove(); continue; }
      if (!a) { lama.appendChild(b); continue; }
      const kom = (a.__k ? a.__k.nama : '') === (b.__k ? b.__k.nama : '');
      if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || !kom) { a.replaceWith(b); continue; }
      if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; continue; }
      if (a.__k) { const beda = JSON.stringify(a.__k.props) !== JSON.stringify(b.__k.props); a.__k = b.__k; if (beda && a.__c) { a.__c.props = b.__k.props; a.__c.__gambar(); } continue; }
      for (const t of Array.from(a.attributes)) if (!b.hasAttribute(t.name)) a.removeAttribute(t.name);
      for (const t of b.attributes) if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value);
      a.__h = b.__h; a.__nilai = b.__nilai; a.__cek = b.__cek;
      samakan(a, b);
    }
  }
  function mulai(akar, tpl, Kelas, props) {
    const c = new Kelas(props); c.props = props || {};
    let pertama = true;
    c.__gambar = () => { const w = document.createElement('div'); bangun(tpl.content, c.renderVals(), w); samakan(akar, w); dengar2(akar); if (pertama) { pertama = false; c.componentDidMount && c.componentDidMount(); } };
    const dengar2 = (x) => x.childNodes.forEach(dengar);
    c.__gambar(); return c;
  }
  function hidupkan(e) {
    const k = KOMP[e.__k.nama]; if (!k) return;
    if (!k.tpl) { k.tpl = document.createElement('template'); k.tpl.innerHTML = k.html; if (k.css) { const s = document.createElement('style'); s.textContent = k.css; document.head.appendChild(s); } }
    e.__c = {}; e.__c = mulai(e, k.tpl, k.kelas(), e.__k.props);
  }
  window.mulaiHalaman = (Kelas) => mulai(document.getElementById('akar'), document.getElementById('halaman'), Kelas, {});
})();
