/* Bagian yang dipakai berulang di banyak halaman. */
window.KOMPONEN = window.KOMPONEN || {};
// ===== Simbol anggota TBH
KOMPONEN.Simbol = {
css: "",
html: `<div style="width: 100%"><svg role="img" aria-label="{{ label }}" viewBox="0 0 200 200" style="display: block; width: 100%; height: auto; overflow: visible">
<g fill="none" stroke="{{ garis }}" stroke-linecap="round">
<path d="{{ sinar }}" stroke-width="0.9" opacity="{{ sinarTampak }}"></path>
<circle cx="100" cy="100" r="79" stroke-width="2.2"></circle><circle cx="100" cy="100" r="74.5" stroke-width="0.7"></circle>
<path d="{{ tanda }}" stroke-width="1"></path>
<path pathLength="1" d="{{ jejak }}" style="animation: tbhgambar 2.4s ease-out both" stroke="{{ terang }}" stroke-width="2" stroke-linejoin="round"></path>
</g>
<path d="{{ titik }}" fill="{{ terang }}"></path>
<path d="{{ awal }}" fill="{{ latar }}" stroke="{{ terang }}" stroke-width="2"></path>
<path d="M72 100Q100 76 128 100Q100 124 72 100Z" fill="{{ latar }}" stroke="{{ terang }}" stroke-width="2"></path>
<circle cx="100" cy="100" r="9.5" fill="#B3121D"></circle><circle cx="100" cy="100" r="4" fill="#000000"></circle>
<g fill="{{ garis }}" opacity="{{ hurufTampak }}"><text x="100.00" y="12.60" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">A</text><text x="121.54" y="15.22" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">B</text><text x="141.83" y="22.91" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">C</text><text x="159.68" y="35.23" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">D</text><text x="174.07" y="51.47" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">E</text><text x="184.15" y="70.69" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">F</text><text x="189.34" y="91.75" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">G</text><text x="189.34" y="113.45" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">H</text><text x="184.15" y="134.51" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">I</text><text x="174.07" y="153.73" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">J</text><text x="159.68" y="169.97" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">K</text><text x="141.83" y="182.29" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">L</text><text x="121.54" y="189.98" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">M</text><text x="100.00" y="192.60" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">N</text><text x="78.46" y="189.98" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">O</text><text x="58.17" y="182.29" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">P</text><text x="40.32" y="169.97" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">Q</text><text x="25.93" y="153.73" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">R</text><text x="15.85" y="134.51" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">S</text><text x="10.66" y="113.45" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">T</text><text x="10.66" y="91.75" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">U</text><text x="15.85" y="70.69" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">V</text><text x="25.93" y="51.47" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">W</text><text x="40.32" y="35.23" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">X</text><text x="58.17" y="22.91" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">Y</text><text x="78.46" y="15.22" text-anchor="middle" font-size="7.4" font-weight="600" font-family="Inter, sans-serif">Z</text></g>
</svg></div>`,
kelas: () => class extends Dasar {
renderVals() {
const nama = String(this.props.nama || 'Bara Senyap');
const h = this.props.huruf === true || this.props.huruf === 'ya';
const gelap = this.props.tema === 'terang';
const pt = (r, a) => (100 + r * Math.sin(a)).toFixed(2) + ' ' + (100 - r * Math.cos(a)).toFixed(2);
const T = Math.PI * 2;
let n = 2166136261;
for (const c of nama) { n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; }
const acak = () => { n = (Math.imul(n, 1664525) + 1013904223) >>> 0; return n / 4294967296; };
const lipat = 3 + Math.floor(acak() * 5), pola = [];
const per = Math.round(84 / lipat);
for (let i = 0; i < per; i++) pola.push(4 + acak() * 13);
let sinar = '', tanda = '';
for (let i = 0; i < per * lipat; i++) { const a = T * i / (per * lipat); sinar += 'M' + pt(82.5, a) + 'L' + pt(82.5 + pola[i % per], a); }
for (let i = 0; i < 26; i++) { const a = T * i / 26; tanda += 'M' + pt(74.5, a) + 'L' + pt(70.5, a); }
const idx = nama.toUpperCase().replace(/[^A-Z]/g, '').split('').map((c) => c.charCodeAt(0) - 65).filter((v, i, l) => i === 0 || v !== l[i - 1]);
const p = idx.map((i) => pt(66, T * i / 26));
const bulat = (s, r) => { const q = s.split(' ').map(Number); return 'M' + (q[0] - r) + ' ' + q[1] + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0'; };
return {
label: 'Simbol untuk nama ' + nama, sinar, tanda,
jejak: p.length ? 'M' + p.join('L') : 'M0 0', titik: p.slice(1).map((s, i) => bulat(s, i === p.length - 2 ? 4.6 : 2.4)).join('') || 'M0 0', awal: p.length ? bulat(p[0], 4.4) : 'M0 0',
garis: gelap ? '#6B4A14' : '#C8963E', terang: gelap ? '#0A0A0B' : '#F0C674', latar: gelap ? '#EDE6D6' : '#000000',
hurufTampak: h ? 1 : 0, sinarTampak: h ? 0 : 1
};
}
}
};

// ===== Kartu anggota TBH
KOMPONEN.Kartu = {
css: "",
html: `<div style="container-type: inline-size; width: 100%; font-family: Inter, sans-serif">
<div style="position: relative; width: 100%; aspect-ratio: 1.586; box-sizing: border-box; overflow: hidden; background: #000000; border: 1px solid #C8963E; border-radius: 3.4cqw; color: #EDE6D6">
<sc-if value="{{ punya }}"><div style="position: absolute; left: 31.5cqw; top: 4.5cqw; width: 30cqw"><dc-import name="Simbol" nama="{{ nama }}"></dc-import></div></sc-if>
<img src="{{ tokoh }}" alt="" style="position: absolute; right: {{ kanan }}; top: {{ atas }}; width: {{ lebar }}; max-width: none; height: auto">
<div style="position: absolute; left: 6cqw; top: 5.4cqw; font-family: 'Bodoni Moda', serif; font-weight: 600; font-size: 5cqw; line-height: 1.1; letter-spacing: 1.2cqw">TBH</div>
<div style="position: absolute; left: 6cqw; bottom: 5.4cqw; width: 37cqw">
<div style="font-family: 'Bodoni Moda', serif; font-weight: 500; font-size: 5.6cqw; line-height: 1.12; overflow-wrap: anywhere">{{ nama }}</div>
<div style="margin-top: 1.4cqw; font-size: 2.9cqw; line-height: 1.4">{{ baris }}</div>
<div style="margin-top: 3cqw; font-family: 'IBM Plex Mono', monospace; font-weight: 500; font-size: 3.5cqw; line-height: 1.2; color: #F0C674">{{ kode }}</div>
</div>
<sc-if value="{{ terbit }}"><svg role="img" aria-label="Kode QR berisi nomor seri kartu" viewBox="-2 -2 25 25" shape-rendering="crispEdges" style="position: absolute; left: 44cqw; bottom: 5.8cqw; width: 13cqw; height: 13cqw; background: #EDE6D6"><path d="M0 0h7v1H0zM10 0h1v1H10zM14 0h7v1H14zM0 1h1v1H0zM6 1h1v1H6zM8 1h1v1H8zM11 1h1v1H11zM14 1h1v1H14zM20 1h1v1H20zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM9 2h2v1H9zM14 2h1v1H14zM16 2h3v1H16zM20 2h1v1H20zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h4v1H8zM14 3h1v1H14zM16 3h3v1H16zM20 3h1v1H20zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM8 4h2v1H8zM11 4h2v1H11zM14 4h1v1H14zM16 4h3v1H16zM20 4h1v1H20zM0 5h1v1H0zM6 5h1v1H6zM10 5h3v1H10zM14 5h1v1H14zM20 5h1v1H20zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h7v1H14zM8 7h2v1H8zM12 7h1v1H12zM1 8h1v1H1zM3 8h4v1H3zM8 8h1v1H8zM13 8h2v1H13zM16 8h2v1H16zM19 8h1v1H19zM0 9h5v1H0zM7 9h1v1H7zM9 9h2v1H9zM12 9h2v1H12zM17 9h2v1H17zM20 9h1v1H20zM1 10h2v1H1zM5 10h3v1H5zM10 10h2v1H10zM14 10h2v1H14zM17 10h1v1H17zM19 10h2v1H19zM0 11h6v1H0zM7 11h3v1H7zM12 11h1v1H12zM14 11h1v1H14zM16 11h1v1H16zM18 11h1v1H18zM20 11h1v1H20zM1 12h3v1H1zM6 12h2v1H6zM11 12h1v1H11zM14 12h7v1H14zM8 13h2v1H8zM11 13h1v1H11zM13 13h2v1H13zM17 13h1v1H17zM20 13h1v1H20zM0 14h7v1H0zM9 14h2v1H9zM13 14h1v1H13zM15 14h2v1H15zM18 14h1v1H18zM20 14h1v1H20zM0 15h1v1H0zM6 15h1v1H6zM8 15h1v1H8zM10 15h2v1H10zM14 15h1v1H14zM16 15h1v1H16zM0 16h1v1H0zM2 16h3v1H2zM6 16h1v1H6zM8 16h2v1H8zM11 16h2v1H11zM14 16h3v1H14zM18 16h3v1H18zM0 17h1v1H0zM2 17h3v1H2zM6 17h1v1H6zM8 17h1v1H8zM11 17h2v1H11zM0 18h1v1H0zM2 18h3v1H2zM6 18h1v1H6zM9 18h1v1H9zM13 18h3v1H13zM18 18h3v1H18zM0 19h1v1H0zM6 19h1v1H6zM8 19h3v1H8zM13 19h3v1H13zM17 19h1v1H17zM19 19h1v1H19zM0 20h7v1H0zM9 20h3v1H9zM13 20h1v1H13zM15 20h1v1H15zM17 20h1v1H17zM19 20h1v1H19z" fill="#000000"></path></svg></sc-if>
</div>
</div>`,
kelas: () => class extends Dasar {
renderVals() {
const polos = this.props.polos === true, terbit = !polos && this.props.terbit !== false;
const peran = this.props.peran || 'Telur', T = { Telur: ['gambar/diri.webp', '37cqw', '3.6cqw', '7cqw'], Retak: ['gambar/retak.webp', '38cqw', '2cqw', '4cqw'], Menetas: ['gambar/menetas.webp', '62cqw', '-9cqw', '15cqw'] }[peran] || [];
return { tokoh: T[0], lebar: T[1], kanan: T[2], atas: T[3], nama: polos ? 'Belum bernama' : (this.props.nama || 'Bara Senyap'), polos, punya: !polos, terbit, baris: (this.props.peran || 'Telur') + ', Seri 01', kode: terbit ? 'TBH-E1-0007-W' : 'Belum bernomor' };
}
}
};

// ===== Telur
KOMPONEN.Telur = {
css: "@keyframes tbhkedip{0%,94%,100%{transform:scaleY(0)}96.5%,97.5%{transform:scaleY(1)}}\n@media (prefers-reduced-motion:reduce){*{animation:none !important}}",
html: `<div role="img" aria-label="Telur, tokoh utama TBH, matanya mengikuti kursor" data-telur="1" style="position: relative; width: 100%; aspect-ratio: 692 / 1033">
<img src="gambar/polos.webp" alt="" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%">
<div style="position: absolute; left: 33.839%; top: 27.154%; width: 33.478%; height: 13.391%; clip-path: polygon(0.0% 53.9%, 7.2% 38.6%, 16.2% 23.8%, 27.0% 9.9%, 37.8% 2.1%, 49.5% 0.0%, 61.2% 2.1%, 71.9% 9.9%, 82.7% 22.6%, 91.7% 36.7%, 100.0% 52.1%, 93.5% 66.3%, 84.5% 81.3%, 71.9% 94.0%, 61.2% 98.8%, 49.5% 100.0%, 36.0% 98.2%, 23.4% 91.3%, 12.6% 77.7%, 5.4% 63.3%)">
<img src="gambar/iris.webp" alt="" style="position: absolute; left: 16.331%; top: -8.313%; width: 65.612%; height: auto; transform: translate({{ x }}, {{ y }})">
<div style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: #D8A854; border-bottom: 3px solid #050506; box-sizing: border-box; transform-origin: 50% 0; animation: tbhkedip 6.5s linear infinite; transform: scaleY(0)"></div>
</div></div>`,
kelas: () => class extends Dasar {
state = { x: 0, y: 0 };
componentDidMount() {
this.gerak = (e) => {
if (this.tunggu) return;
this.tunggu = requestAnimationFrame(() => {
this.tunggu = 0;
const el = Array.from(document.querySelectorAll('[data-telur]')).find((n) => n.offsetWidth > 0);
if (!el) return;
const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.34), j = Math.hypot(dx, dy) || 1, k = Math.min(1, j / 260);
this.setState({ x: Math.round(dx / j * k * 17), y: Math.round(dy / j * k * 7) });
});
};
window.addEventListener('pointermove', this.gerak);
}
componentWillUnmount() { window.removeEventListener('pointermove', this.gerak); }
renderVals() { return { x: this.state.x + '%', y: this.state.y + '%' }; }
}
};

// ===== Sampul buku TBH
KOMPONEN.Sampul = {
css: "",
html: `<div style="container-type: inline-size; width: 100%"><div role="img" aria-label="{{ label }}" style="position: relative; width: 100%; aspect-ratio: 0.7; box-sizing: border-box; overflow: hidden; background: #000000; border: 1px solid #C8963E; color: #EDE6D6">
<div style="position: absolute; left: 7cqw; top: 6cqw; font-family: 'Bodoni Moda', serif; font-weight: 500; font-size: 11cqw; line-height: 1; color: #F0C674">{{ no }}</div>
<div style="position: absolute; right: 7cqw; top: 7.4cqw; font-family: Inter, sans-serif; font-weight: 600; font-size: 4.6cqw; line-height: 1.2; color: #C9BFA9">TBH</div>
<div style="position: absolute; left: {{ kiri }}; right: {{ kanan }}; top: {{ atas }}; height: 92cqw; display: flex; align-items: {{ rata }}; justify-content: {{ sisi }}"><img src="{{ gambar }}" alt="" style="display: block; width: {{ lebar }}; max-height: 100%; object-fit: contain; object-position: {{ posisi }}"></div>
<div style="position: absolute; left: 7cqw; right: 7cqw; bottom: 6cqw; font-family: 'Bodoni Moda', serif; font-weight: 500; font-size: 12.4cqw; line-height: 1.02">{{ judul }}</div>
</div></div>`,
kelas: () => class extends Dasar {
renderVals() {
const i = Math.max(0, Math.min(5, Number(this.props.i) || 0)), J = ["Modal Pertama", "Kemitraan", "Berkshire", "Cara Menilai", "Kesalahan", "Kesabaran"], N = ["I", "II", "III", "IV", "V", "VI"], G = ["gambar/baca.webp", "gambar/ramai.webp", "gambar/pintu.webp", "gambar/kail.webp", "gambar/keranjang.webp", "gambar/jam.webp"], L = [66, 96, 80, 62, 72, 78], tepi = i === 3 || i === 5;
return { judul: J[i], no: N[i], label: 'Sampul buku ' + J[i], gambar: G[i], lebar: L[i] + 'cqw', kiri: tepi ? '0' : '4cqw', kanan: '4cqw', atas: tepi ? '20cqw' : '19cqw', rata: tepi ? 'flex-start' : 'center', sisi: tepi ? 'flex-start' : 'center', posisi: tepi ? '0 0' : '50% 50%' };
}
}
};