/* =====================================================================
   ONE CONFIG: every word, number and setting of the invitation lives here.
   Edit this block only. Everything below the line "APP CODE" needs no editing.
   ===================================================================== */
const CONFIG = {
  // Optional. Leave "" and share links will use the address the page is opened from.
  siteUrl: "",

  couple: {
    hashtag: "#ADAUGO2027",
    tagline: "Love Rules",
    seal: "A&U",
    shortNames: "Stella & Ugochukwu",
    bride: { title: "Ms", given: "Ada Stella", surname: "Nwali", short: "Stella",
             parents: "Daughter of Mr Clement Nwebor & Mrs Eucharia Nwakaego Nwali" },
    groom: { title: "Mr", given: "Samuel Ugochukwu", surname: "Daniel", short: "Ugochukwu",
             parents: "Son of the families of late Mr Daniel Ezikwem & Lady Fidelia Ulumma Ihedirigbo" }
  },

  event: {
    startISO: "2027-01-12T10:30:00+01:00",   // Africa/Lagos (WAT, UTC+1)
    durationHours: 4,
    timeZone: "Africa/Lagos",
    dateLong: "Tuesday, 12th January 2027",
    dateCard: "Tuesday, 12th January 2027",
    timeText: "10:30 AM",
    city: "Nweke Isi Offia",
    calTitle: "Wedding of Stella & Ugochukwu",
    calDescription: "You are invited to celebrate the union in marriage of Stella & Ugochukwu. #ADAUGO2027"
  },

  // Colours of the day (the accent swatch looks metallic)
  colors: [
    { name: "Burgundy", hex: "#3c071b" },
    { name: "Olive Green", hex: "#669d34", accent: true },
    { name: "Champagne Gold", hex: "#ffd9a8" },
    { name: "Peach", hex: "#ffc5ab" },
    { name: "White", hex: "#ffffff" }
  ],

  // Venues. mapQuery = text typed into Google Maps. mapsUrl (optional) = a pasted Google Maps link that overrides it.
  venues: [
    { label: "Ceremony",
      name: "Ngwuta Nworieghu Compound",
      sub: "Nweke Isi Offia Village",
      time: "10:30 AM",
      mapQuery: "Nwekeisi Offia, Ebonyi State, Nigeria",   // CHECK: replace with the exact Google Maps address
      mapsUrl: "",
      directions: [
        "Coming from Enugu, Lagos or Abuja: drop at Izzagbo Junction, take a bike to Nwekeisi Offia and ask for Ngwuta Nworieghu compound.",
        "Coming from Abakaliki: drop at Ukwu Achi, take a bike to Nwekeisi Offia and ask for Ngwuta Nworieghu compound."
      ] },
    { label: "Reception",
      name: "Ngwuta Nworieghu Compound",
      sub: "Nweke Isi Offia Village",
      time: "",
      mapQuery: "Nwekeisi Offia, Ebonyi State, Nigeria",   // same compound as the ceremony. CHECK: keep in step with venues[0]
      mapsUrl: "",
      tbc: "The reception will take place at the same compound.",
      directions: [] }
  ],

  fatherOfTheDay: { names: "", role: "" },   // leave names "" to hide this section

  chairman: { names: "", role: "Chairman of Ceremony", pending: "To be announced" },   // fill names when confirmed

  story: {
    intro: "Every love story is beautiful. Ours began on social media.",
    moments: [
      { label: "Where it began", title: "Social Media",
        text: "Our story started on social media.",
        photo: "assets/photos/photo-06-sm.webp", w: 520, h: 520, alt: "Stella and Ugochukwu close together, she holds a bouquet and shows her ring" },
      { label: "Growing closer", title: "Friends for 3 Months",
        text: "We were friends for three months first.",
        photo: "assets/photos/photo-07-sm.webp", w: 520, h: 658, alt: "Stella looking over Ugochukwu's shoulder, her ring hand on his head" },
      { label: "Forever begins", title: "The Proposal",
        text: "After 1 year and 3 months of dating, we got engaged.",
        photo: "assets/photos/photo-03-sm.webp", w: 520, h: 650, alt: "Ugochukwu on one knee proposing to Stella in front of a rose heart" }
    ],
    closing: "Love Rules."
  },

  gallery: [
    { src: "assets/photos/photo-01.webp", sm: "assets/photos/photo-01-sm.webp", w: 1100, h: 1413, smw: 520, smh: 668, alt: "Stella shows her ring while Ugochukwu stands beside her in front of a heart of roses" },
    { src: "assets/photos/photo-02.webp", sm: "assets/photos/photo-02-sm.webp", w: 1300, h: 842, smw: 520, smh: 337, alt: "Stella with her ring hand on Ugochukwu's head, roses behind them" },
    { src: "assets/photos/photo-03.webp", sm: "assets/photos/photo-03-sm.webp", w: 1100, h: 1375, smw: 520, smh: 650, alt: "Ugochukwu kneeling to propose among candles and rose petals" },
    { src: "assets/photos/photo-04.webp", sm: "assets/photos/photo-04-sm.webp", w: 1300, h: 860, smw: 520, smh: 344, alt: "The couple embracing in front of sparklers and roses" },
    { src: "assets/photos/photo-05.webp", sm: "assets/photos/photo-05-sm.webp", w: 1100, h: 1375, smw: 520, smh: 650, alt: "Stella and Ugochukwu kissing, a pink bouquet between them" },
    { src: "assets/photos/photo-06.webp", sm: "assets/photos/photo-06-sm.webp", w: 1300, h: 1300, smw: 520, smh: 520, alt: "A close portrait of the couple with the engagement bouquet" },
    { src: "assets/photos/photo-07.webp", sm: "assets/photos/photo-07-sm.webp", w: 1100, h: 1392, smw: 520, smh: 658, alt: "Stella gazing over Ugochukwu's shoulder, ring on show" }
  ],

  hero: {
    slides: [
      { src: "assets/photos/hero-1.webp", alt: "Stella and Ugochukwu in front of a heart of roses, she shows her engagement ring", w: 900, h: 1156 },
      { src: "assets/photos/hero-2.webp", alt: "Ugochukwu proposing to Stella in front of a heart of roses", w: 900, h: 1125 },
      { src: "assets/photos/hero-3.webp", alt: "Stella and Ugochukwu kissing among sparklers", w: 900, h: 1125 }
    ],
    intervalMs: 6500
  },

  toast: [
    "Igbo kwenu! Today two families become one.",
    "Our elders say: \"Onye wetara oji, wetara ndụ\". Whoever brings kola brings life.",
    "May the home of Stella and Ugochukwu overflow with peace, laughter and joy.",
    "May your love run steady like a river and your days be sweet like palm wine.",
    "May Chineke guide every step you take together, today and always.",
    "Raise your cups: to Stella and Ugochukwu. Love Rules!"
  ],

  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbxcCLNDEg4zKI6WFOR0NiPmf4GD6vJiq2kvFxhqiUT-H2_-BHZ4YJDn4yXpc0bRQ_Bw9Q/exec",   // paste your Google Apps Script Web App URL here (see README)
    ticketPrefix: "AU27",
    maxGuests: 10,
    whatsapp: "2349042099041",       // international format, no +
    phone: "+2349042099041",
    phoneDisplay: "+234 904 209 9041"
  },

  gifts: {
    message: "Your love and presence are the greatest gifts we could ask for. If you would like to bless us further, you may do so below.",
    pending: "Our account details will be shared here soon.",
    bank: { bank: "", accountName: "", accountNumber: "" }   // fill all three to show the bank card
  },

  faq: {
    dress: "Please dress in our colours of the day: Burgundy, Olive Green, Champagne Gold, Peach and White.",
    parking: "Parking is limited, so please arrive early.",
    accommodation: "We recommend Goemerie Luxury Apartments for guests who need a place to stay.",
    contactName: "ADAUGO2027",
    contactNote: "For anything else, please call or message our wedding contact, ADAUGO2027.",
    creator: {
      q: "Who created this beautiful wedding website?",
      a: "This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.",
      cta: "Planning your wedding? Let's create yours too!",
      button: "Chat with us on WhatsApp",
      whatsapp: "2348027134537",      // G.O.C's WhatsApp number, international format, no +. The button stays hidden until set.
      message: "Hello G.O.C, I saw the wedding website for Stella & Ugochukwu and I would love one for my wedding."
    }
  },

  vendors: [
    { role: "Event Planner", name: "Sapphire’s_Events" },
    { role: "Decorator", name: "Ciasluxe Events" },
    { role: "Cake & Dessert", name: "@culinaryschool_in_ebonyi & Shawarma Hub" },
    { role: "Make-up Artist", name: "Davis_glam" },
    { role: "Photography & Videography", name: "Kraftshots, Duro, East Side Kel" },
    { role: "Bride's Outfit", name: "Kamsystitches" },
    { role: "Groom's Outfit", name: "iamjoshambrose" },
    { role: "Website Design", name: "G.O.C | Brand Strategist × AI", whatsapp: "2348027134537", message: "Hello G.O.C, I saw the wedding website for Stella & Ugochukwu and I would love one for my wedding." }   // developer credit goes last
  ],

  footer: { thanks: "Thank you for being part of our story. We cannot wait to celebrate with you." },

  share: { message: "You are invited to the wedding of Stella & Ugochukwu on Tuesday, 12th January 2027. #ADAUGO2027" },

  music: { src: "assets/music.mp3", volume: 0.55 }
};

/* ===================== APP CODE (no editing needed below) ===================== */
(() => {
'use strict';

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const params = new URLSearchParams(location.search);
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = CONFIG;
const siteUrl = () => C.siteUrl || (location.origin + location.pathname.replace(/[^/]*$/, ''));
const guestName = (params.get('guest') || '').replace(/\s+/g, ' ').trim().slice(0, 60);

function fillConfig() {
  $$('[data-cfg]').forEach(el => { const v = get(C, el.dataset.cfg); if (v != null) el.textContent = v; });
}
let toastT;
function toast(msg) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}
const digits = s => String(s || '').replace(/\D/g, '');
const waLink = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;

/* ---------- QR code encoder (byte mode, versions 1-10) ---------- */
const QR = (() => {
  const ECC = { L: 1, M: 0, Q: 3, H: 2 };
  const EPB = { L: [-1,7,10,15,20,26,18,20,24,30,18], M: [-1,10,16,26,18,24,16,18,22,22,26], Q: [-1,13,22,18,26,18,24,18,22,20,24], H: [-1,17,28,22,16,22,28,26,26,24,28] };
  const NB = { L: [-1,1,1,1,1,1,2,2,2,2,4], M: [-1,1,1,1,2,2,4,4,4,5,5], Q: [-1,1,1,2,2,4,4,6,6,8,8], H: [-1,1,1,2,4,4,4,5,6,8,8] };
  const rawModules = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const dataCw = (v, e) => Math.floor(rawModules(v) / 8) - EPB[e][v] * NB[e][v];
  const gfMul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const rsDiv = deg => { const r = new Array(deg).fill(0); r[deg - 1] = 1; let root = 1; for (let i = 0; i < deg; i++) { for (let j = 0; j < r.length; j++) { r[j] = gfMul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = gfMul(root, 2); } return r; };
  const rsRem = (data, div) => { const r = div.map(() => 0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= gfMul(c, f); }); } return r; };
  const bit = (x, i) => ((x >>> i) & 1) !== 0;
  function encode(text, level = 'M') {
    const bytes = Array.from(new TextEncoder().encode(text));
    let ver = 1;
    for (; ver <= 10; ver++) { const cc = ver < 10 ? 8 : 16; if (4 + cc + bytes.length * 8 <= dataCw(ver, level) * 8) break; }
    if (ver > 10) throw new Error('QR data too long');
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    const cap = dataCw(ver, level) * 8;
    put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (let p = 0xEC; bits.length < cap; p ^= 0xEC ^ 0x11) put(p, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    // ECC + interleave
    const nb = NB[level][ver], ecl = EPB[level][ver], raw = Math.floor(rawModules(ver) / 8);
    const nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = rsDiv(ecl), blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const dat = data.slice(k, k + shortLen - ecl + (i < nShort ? 0 : 1)); k += dat.length;
      const ecc = rsRem(dat, div); if (i < nShort) dat.push(0); blocks.push(dat.concat(ecc));
    }
    const all = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - ecl || j >= nShort) all.push(b[i]); });
    // matrix
    const size = ver * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, d) => { m[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    if (ver > 1) {
      const na = Math.floor(ver / 7) + 2, step = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2, pos = [6];
      for (let p = size - 7; pos.length < na; p -= step) pos.splice(1, 0, p);
      pos.forEach((cx, i) => pos.forEach((cy, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }));
    }
    const formatBits = mask => {
      const d = ECC[level] << 3 | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = (d << 10 | r) ^ 0x5412;
      for (let i = 0; i <= 5; i++) set(8, i, bit(b, i)); set(8, 7, bit(b, 6)); set(8, 8, bit(b, 7)); set(7, 8, bit(b, 8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(b, i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(b, i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(b, i));
      set(8, size - 8, true);
    };
    formatBits(0);
    if (ver >= 7) {
      let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      const b = ver << 12 | r;
      for (let i = 0; i < 18; i++) { const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bit(b, i)); set(c, a, bit(b, i)); }
    }
    // codewords
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && i < all.length * 8) { m[y][x] = bit(all[i >>> 3], 7 - (i & 7)); i++; }
      }
    }
    // choose mask by penalty
    const maskFn = [(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
    const apply = k => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && maskFn[k](x, y)) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0, dark = 0;
      for (let y = 0; y < size; y++) { let run = 1; for (let x = 1; x <= size; x++) { if (x < size && m[y][x] === m[y][x - 1]) run++; else { if (run >= 5) p += run - 2; run = 1; } } }
      for (let x = 0; x < size; x++) { let run = 1; for (let y = 1; y <= size; y++) { if (y < size && m[y][x] === m[y - 1][x]) run++; else { if (run >= 5) p += run - 2; run = 1; } } }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = m[y][x]; if (c === m[y][x+1] && c === m[y+1][x] && c === m[y+1][x+1]) p += 3; }
      m.forEach(r => r.forEach(c => { if (c) dark++; }));
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let k = 0; k < 8; k++) { apply(k); formatBits(k); const p = penalty(); if (p < bestP) { bestP = p; best = k; } apply(k); }
    apply(best); formatBits(best);
    return { size, modules: m };
  }
  function draw(canvas, text, px = 240, level = 'M') {
    const q = encode(text, level), quiet = 2, n = q.size + quiet * 2;
    const cell = Math.max(1, Math.floor(px / n)), w = cell * n;
    canvas.width = w; canvas.height = w;
    const g = canvas.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#1a0510';
    for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) if (q.modules[y][x]) g.fillRect((x + quiet) * cell, (y + quiet) * cell, cell, cell);
    return canvas;
  }
  return { encode, draw };
})();

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
}

/* ---------- music ---------- */
const audio = { el: null, fadeT: null };
function musicBtnState(on) {
  const b = $('#sound'); if (!b) return;
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  b.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on');
}
function fadeTo(target, ms = 2000) {
  clearInterval(audio.fadeT); const a = audio.el; if (!a) return;
  const start = a.volume, t0 = performance.now();
  audio.fadeT = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    try { a.volume = Math.max(0, Math.min(1, start + (target - start) * k)); } catch (e) {}
    if (k >= 1) { clearInterval(audio.fadeT); if (target === 0) a.pause(); }
  }, 60);
}
function playMusic() {
  if (!audio.el) { audio.el = new Audio(); audio.el.loop = true; audio.el.preload = 'none'; audio.el.src = C.music.src; }
  audio.el.volume = 0;
  const p = audio.el.play();
  const ok = () => { musicBtnState(true); fadeTo(C.music.volume); };
  if (p && p.then) p.then(ok).catch(() => musicBtnState(false)); else ok();
}
function startMusicFromGesture() { if (store.get('au27_muted') === '1') { musicBtnState(false); return; } playMusic(); }
function initSound() {
  const b = $('#sound'); musicBtnState(false);
  b.addEventListener('click', () => {
    const playing = audio.el && !audio.el.paused;
    if (playing) { store.set('au27_muted', '1'); musicBtnState(false); fadeTo(0, 500); }
    else { store.set('au27_muted', '0'); playMusic(); }
  });
}

/* ---------- intro ---------- */
function initIntro() {
  const intro = $('#intro'), page = $('#page'), seal = $('#seal');
  const root = document.documentElement;
  if (guestName) { const g = $('#introGuest'); g.textContent = 'Dear ' + guestName; g.hidden = false; }
  let done = false;
  const timers = [], anims = [];
  const T = (fn, ms) => timers.push(setTimeout(fn, ms));
  const A = (el, kf, o) => { const a = el.animate(kf, Object.assign({ fill: 'forwards' }, o)); anims.push(a); return a; };

  function finish() {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    intro.style.display = 'none'; intro.setAttribute('aria-hidden', 'true');
    root.classList.remove('lock');
    page.removeAttribute('inert');
    const m = $('#main'); if (m) m.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    loadDeferred();
  }
  function fadeOutIntro(ms) {
    const a = A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease' });
    a.onfinish = finish; T(finish, ms + 200);
  }
  if (params.has('nointro')) { intro.style.display = 'none'; page.removeAttribute('inert'); loadDeferred(); done = true; return; }

  root.classList.add('lock'); page.setAttribute('inert', '');
  seal.focus({ preventScroll: true });
  let opened = false;

  function sparkles() {
    const wrap = $('.seal-wrap');
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span'); s.className = 'spark'; wrap.appendChild(s);
      const ang = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70, sc = 0.6 + Math.random() * 1.2;
      s.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(ang) * d}px),calc(-50% + ${Math.sin(ang) * d}px)) scale(${sc})`, opacity: 0 }], { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = () => s.remove();
    }
  }
  function sequence() {
    const halves = $$('.seal-half'), flap = $('#flap'), card = $('#envCard'), env = $('#env');
    seal.classList.add('opened'); $('#introHint').style.visibility = 'hidden';
    A(seal, [{ transform: 'scale(1)' }, { transform: 'scale(.88)' }], { duration: 170, easing: 'ease-out' });
    T(() => {
      sparkles();
      A(seal, [{ transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 120 });
      A(halves[0], [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-22px,26px) rotate(-18deg)', opacity: 0 }], { duration: 560, easing: 'ease-in' });
      A(halves[1], [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(22px,30px) rotate(20deg)', opacity: 0 }], { duration: 560, easing: 'ease-in' });
    }, 180);
    T(() => {
      A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 650, easing: 'cubic-bezier(.45,0,.2,1)' });
      T(() => { flap.style.zIndex = '1'; }, 330);
    }, 480);
    T(() => {
      const rise = card.getBoundingClientRect().height * 0.62;
      A(card, [{ transform: 'translateY(0)' }, { transform: `translateY(${-rise}px)` }], { duration: 720, easing: 'cubic-bezier(.3,.7,.2,1)' });
    }, 1130);
    T(() => {
      const r = card.getBoundingClientRect(), w = r.width, h = r.height;
      const fly = card.cloneNode(true); fly.removeAttribute('id'); fly.className = 'fly-card';
      Object.assign(fly.style, { left: r.left + 'px', top: r.top + 'px', width: w + 'px', height: h + 'px', position: 'fixed' });
      intro.appendChild(fly); card.style.visibility = 'hidden';
      const s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h);
      const dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
      A(fly, [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 880, easing: 'cubic-bezier(.5,0,.15,1)' });
    }, 1900);
    T(() => { A(env, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(110vh)', opacity: 0 }], { duration: 650, easing: 'ease-in' }); }, 2150);
    T(() => fadeOutIntro(650), 2800);
  }
  function open() {
    if (opened) return; opened = true;
    startMusicFromGesture();
    if (reduce) { fadeOutIntro(400); return; }
    sequence();
  }
  seal.addEventListener('click', open);
  $('#skip').addEventListener('click', () => {
    if (!opened) { opened = true; startMusicFromGesture(); }
    anims.forEach(a => { try { a.cancel(); } catch (e) {} });
    timers.forEach(clearTimeout);
    const a = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' });
    a.onfinish = finish; setTimeout(finish, 600);
  });
  // keep keyboard focus inside the intro while it is open
  intro.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('button', intro).filter(b => b.offsetParent !== null || b === seal);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ---------- hero slider ---------- */
let sliderStarted = false;
function loadDeferred() {
  if (sliderStarted) return; sliderStarted = true;
  const wrap = $('#heroSlides'), dots = $('#heroDots'), slides = C.hero.slides;
  const imgs = [$('.slide', wrap)];
  slides.slice(1).forEach(s => {
    const im = new Image(); im.className = 'slide'; im.alt = s.alt; im.width = s.w; im.height = s.h; im.decoding = 'async'; im.src = s.src;
    wrap.appendChild(im); imgs.push(im);
  });
  let cur = 0, timer;
  slides.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Show photo ${i + 1} of ${slides.length}`);
    b.addEventListener('click', () => { go(i); restart(); }); dots.appendChild(b);
  });
  function go(i) {
    imgs[cur].classList.remove('on'); cur = i; imgs[cur].classList.add('on');
    $$('button', dots).forEach((b, k) => b.setAttribute('aria-current', k === cur ? 'true' : 'false'));
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!document.hidden) go((cur + 1) % imgs.length); }, C.hero.intervalMs); }
  go(0); restart();
}

/* ---------- countdown + calendar ---------- */
function initCountdown() {
  const target = new Date(C.event.startISO).getTime();
  const ids = ['cdD', 'cdH', 'cdM', 'cdS'], els = ids.map(i => $('#' + i)), last = [];
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) { $('#cd').hidden = true; $('#cdDone').hidden = false; clearInterval(iv); return; }
    const s = Math.floor(diff / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    v.forEach((n, i) => {
      const t = i === 0 ? String(n) : pad(n);
      if (last[i] !== t) { els[i].textContent = t; if (last[i] !== undefined && !reduce) { els[i].classList.remove('flip'); void els[i].offsetWidth; els[i].classList.add('flip'); } last[i] = t; }
    });
  }
  const iv = setInterval(tick, 1000); tick();

  const start = new Date(C.event.startISO), end = new Date(start.getTime() + C.event.durationHours * 3600000);
  const fmt = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const v0 = C.venues[0] || {};
  const loc = [v0.name, v0.sub].filter(Boolean).join(', ');
  const desc = C.event.calDescription + '\n' + siteUrl();
  $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(C.event.calTitle) +
    '&dates=' + fmt(start) + '/' + fmt(end) + '&details=' + encodeURIComponent(desc) + '&location=' + encodeURIComponent(loc) + '&ctz=' + encodeURIComponent(C.event.timeZone);
  const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const fold = l => { const out = []; while (l.length > 74) { out.push(l.slice(0, 74)); l = ' ' + l.slice(74); } out.push(l); return out.join('\r\n'); };
  $('#calIcs').addEventListener('click', () => {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ADAUGO2027//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:' + fmt(start) + '-adaugo2027@wedding', 'DTSTAMP:' + fmt(new Date()), 'DTSTART:' + fmt(start), 'DTEND:' + fmt(end),
      'SUMMARY:' + icsEsc(C.event.calTitle), 'LOCATION:' + icsEsc(loc), 'DESCRIPTION:' + icsEsc(desc), 'END:VEVENT', 'END:VCALENDAR'];
    const blob = new Blob([lines.map(fold).join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'stella-ugochukwu-wedding.ics';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Calendar file downloaded');
  });
}

/* ---------- swatches, venues, father, story, toast, vendors ---------- */
function swatchesHTML() {
  return C.colors.map(c => `<li><span class="sw${c.accent ? ' metal' : ''}" style="background-color:${esc(c.hex)}"></span><span class="sw-name">${esc(c.name)}</span></li>`).join('');
}
function renderStatic() {
  $('#cardSwatches').innerHTML = swatchesHTML();
  // venues
  $('#venueList').innerHTML = C.venues.map(v => {
    const q = encodeURIComponent(v.mapQuery || '');
    const open = v.mapsUrl || (v.mapQuery ? `https://www.google.com/maps/search/?api=1&query=${q}` : '');
    const dir = v.mapQuery ? `https://www.google.com/maps/dir/?api=1&destination=${q}` : (v.mapsUrl || '');
    return `<article class="v-card reveal"><p class="v-label">${esc(v.label)}</p><h3 class="v-name">${esc(v.name)}</h3>` +
      (v.sub ? `<p class="v-sub">${esc(v.sub)}</p>` : '') + (v.time ? `<p class="v-time">${esc(v.time)}</p>` : '') +
      (v.tbc ? `<p class="v-tbc">${esc(v.tbc)}</p>` : '') +
      (v.directions && v.directions.length ? v.directions.map(d => { const i = d.indexOf(':'); return `<p class="v-note"><strong>${esc(d.slice(0, i + 1))}</strong>${esc(d.slice(i + 1))}</p>`; }).join('') : '') +
      (open ? `<div class="v-actions"><a class="btn btn-main" href="${esc(open)}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn btn-ghost-dk" href="${esc(dir)}" target="_blank" rel="noopener">Get directions</a></div>` : '') +
      `</article>`;
  }).join('');
  // father
  const f = C.fatherOfTheDay;
  if (f && f.names) { $('#father').hidden = false; $('#fatherNames').textContent = f.names; $('#fatherRole').textContent = f.role || ''; }
  // chairman of ceremony
  const ch = C.chairman;
  if (ch) { $('#chairmanTitle').textContent = ch.role || 'Chairman of Ceremony'; $('#chairmanNames').textContent = ch.names || ch.pending || 'To be announced'; $('#chairman').classList.toggle('is-tbc', !ch.names); }
  // story
  $('#timeline').innerHTML = C.story.moments.map(m => `<li class="moment reveal"><figure><img src="${esc(m.photo)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async"></figure><p class="m-label">${esc(m.label)}</p><h3 class="m-title">${esc(m.title)}</h3><p class="m-text">${esc(m.text)}</p></li>`).join('');
  // toast
  $('#toastLines').innerHTML = C.toast.map(t => `<p class="reveal">${esc(t)}</p>`).join('');
  // vendors
  $('#vendorList').innerHTML = C.vendors.map(v => `<li><span class="v-role">${esc(v.role)}</span>${v.whatsapp ? `<a class="v-who v-link" href="${esc(waLink(v.whatsapp, v.message || 'Hello'))}" target="_blank" rel="noopener" aria-label="${esc(v.name)} (opens WhatsApp)">${esc(v.name)}</a>` : `<span class="v-who">${esc(v.name)}</span>`}</li>`).join('');
  // gifts
  const b = C.gifts.bank;
  if (b.accountNumber) $('#bankCard').hidden = false; else $('#bankPending').hidden = false;
  // footer share
  $('#shareWa').addEventListener('click', () => window.open(`https://wa.me/?text=${encodeURIComponent(C.share.message + '\n' + siteUrl())}`, '_blank', 'noopener'));
  // guest greeting on card
  if (guestName) { const g = $('#cardGuest'); g.textContent = 'Dear ' + guestName; g.hidden = false; }
}

/* ---------- gallery + lightbox ---------- */
function initGallery() {
  const mas = $('#masonry');
  mas.innerHTML = C.gallery.map((g, i) => `<button class="g-item" type="button" data-i="${i}" aria-label="Open photo ${i + 1} of ${C.gallery.length}: ${esc(g.alt)}"><img src="${esc(g.sm)}" alt="${esc(g.alt)}" width="${g.smw}" height="${g.smh}" loading="lazy" decoding="async"></button>`).join('');
  const lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount');
  let idx = 0, opener = null;
  const n = C.gallery.length;
  function show(i) { idx = (i + n) % n; const g = C.gallery[idx]; img.src = g.src; img.alt = g.alt; cap.textContent = g.alt; cnt.textContent = `${idx + 1} / ${n}`; }
  function openLb(i, from) {
    opener = from; show(i); lb.hidden = false; document.documentElement.classList.add('lock');
    $('#page').setAttribute('inert', ''); $('#lbClose').focus();
  }
  function closeLb() { lb.hidden = true; document.documentElement.classList.remove('lock'); $('#page').removeAttribute('inert'); if (opener) opener.focus(); }
  mas.addEventListener('click', e => { const b = e.target.closest('.g-item'); if (b) openLb(+b.dataset.i, b); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => show(idx - 1));
  $('#lbNext').addEventListener('click', () => show(idx + 1));
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      const f = $$('button', lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = null;
  lb.addEventListener('pointerdown', e => { sx = e.clientX; });
  lb.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  lb.addEventListener('pointercancel', () => { sx = null; });
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
}

/* ---------- RSVP + QR pass ---------- */
function makeTicket() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = new Uint8Array(8);
  (window.crypto || window.msCrypto).getRandomValues(r);
  let s = ''; r.forEach(b => { s += A[b % 32]; });
  return `${C.rsvp.ticketPrefix}-${s.slice(0, 4)}-${s.slice(4)}`;
}
const passUrl = t => new URL('checkin.html?t=' + encodeURIComponent(t), location.href).href;

function drawPassImage(p) {
  const W = 900, H = 1300, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, '#561329'); grad.addColorStop(1, '#3c071b');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#a9d476'; g.lineWidth = 3; g.strokeRect(28, 28, W - 56, H - 56);
  g.strokeStyle = 'rgba(169,212,118,.5)'; g.lineWidth = 1; g.strokeRect(42, 42, W - 84, H - 84);
  g.textAlign = 'center'; g.fillStyle = '#ffc5ab'; g.font = '600 26px Montserrat, system-ui, sans-serif';
  if (g.letterSpacing !== undefined) g.letterSpacing = '8px';
  g.fillText('WEDDING ENTRY PASS', W / 2, 130);
  g.fillStyle = '#a9d476'; if (g.letterSpacing !== undefined) g.letterSpacing = '0px';
  let fs = 110; do { g.font = fs + 'px "Great Vibes","Snell Roundhand","Brush Script MT",cursive'; fs -= 4; } while (g.measureText(C.couple.shortNames).width > W - 140 && fs > 30);
  g.fillText(C.couple.shortNames, W / 2, 270);
  g.fillStyle = '#ffd9a8'; g.font = '34px Cinzel, "Times New Roman", serif'; g.fillText(C.event.dateLong.toUpperCase(), W / 2, 350);
  const q = document.createElement('canvas'); QR.draw(q, passUrl(p.ticket), 560);
  g.fillStyle = '#fff'; g.fillRect(W / 2 - 320, 400, 640, 640); g.imageSmoothingEnabled = false; g.drawImage(q, W / 2 - 300, 420, 600, 600);
  g.fillStyle = '#ffd9a8'; g.font = '600 44px Cinzel, "Times New Roman", serif'; g.fillText(p.name.toUpperCase().slice(0, 28), W / 2, 1110);
  g.fillStyle = '#ffc5ab'; g.font = '600 28px Montserrat, system-ui, sans-serif'; if (g.letterSpacing !== undefined) g.letterSpacing = '6px';
  g.fillText(`ADMITS ${p.guests}`, W / 2, 1160);
  g.fillStyle = '#fff'; g.font = '600 38px Montserrat, system-ui, sans-serif'; g.fillText(p.ticket, W / 2, 1230);
  return cv;
}

function initRsvp() {
  const form = $('#rsvpForm'), result = $('#rsvpResult'), btn = $('#rsvpBtn'), note = $('#rsvpNote');
  const gs = $('#rGuests');
  for (let i = 1; i <= C.rsvp.maxGuests; i++) gs.insertAdjacentHTML('beforeend', `<option value="${i}">${i}</option>`);
  if (guestName) $('#rName').value = guestName;
  const callEl = $('#callRsvp'); callEl.href = 'tel:' + C.rsvp.phone; callEl.textContent = 'Call to RSVP';
  const waEl = $('#waRsvp');
  const radios = () => $$('input[name=attending]', form);
  const attending = () => { const r = radios().find(x => x.checked); return r ? r.value : ''; };
  const syncGuests = () => { $('#guestsField').hidden = attending() === 'No'; };
  radios().forEach(r => r.addEventListener('change', () => { syncGuests(); updateWa(); }));
  function updateWa() {
    const n = $('#rName').value.trim() || guestName || '', a = attending(), g = gs.value;
    const who = n ? `This is ${n}. ` : '';
    const body = a === 'No' ? `${who}I am sorry I will not be able to attend the wedding of ${C.couple.shortNames} on ${C.event.dateLong}.`
      : `${who}I will gladly attend the wedding of ${C.couple.shortNames} on ${C.event.dateLong}. Number of guests: ${g}.`;
    waEl.href = waLink(C.rsvp.whatsapp, 'Hello! ' + body);
  }
  ['input', 'change'].forEach(ev => form.addEventListener(ev, updateWa)); updateWa(); syncGuests();

  const setErr = (id, input, msg) => { const e = $('#' + id); e.textContent = msg; if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); } };
  function validate() {
    let first = null;
    const name = $('#rName'), phone = $('#rPhone');
    const bad = (id, el, msg) => { setErr(id, el, msg); if (msg && !first) first = el; };
    bad('rNameErr', name, name.value.trim().length < 2 ? 'Please enter your full name.' : '');
    const d = digits(phone.value);
    bad('rPhoneErr', phone, d.length < 7 || d.length > 15 ? 'Please enter a valid phone number.' : '');
    bad('rAttErr', null, attending() ? '' : 'Please choose whether you will attend.'); if (!attending() && !first) first = radios()[0];
    return first;
  }

  // returning guest: show saved pass
  function savedPass() { try { return JSON.parse(store.get('au27_pass') || 'null'); } catch (e) { return null; } }

  function renderSuccess(p) {
    form.hidden = true; $('.rsvp-alt').hidden = false;
    const chk = '<svg class="check" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><path d="M16 29l8 8 16-17"/></svg>';
    if (p.attending === 'No') {
      result.innerHTML = `<div class="ok-card">${chk}<p class="ok-title">Thank you</p><p class="ok-text">We are sorry you cannot join us, ${esc(p.name)}. You will be in our hearts on the day.</p><div class="ok-actions"><button class="btn btn-ghost-dk" type="button" id="rsvpAgain">Change my reply</button></div></div>`;
    } else {
      result.innerHTML = `<div class="ok-card">${chk}<p class="ok-title">See you there!</p><p class="ok-text">Your RSVP is in, ${esc(p.name)}. Save your personal pass below and show it at the entrance.</p>
        <div class="pass"><p class="pass-kick">Entry pass</p><p class="pass-names">${esc(C.couple.shortNames)}</p><p class="pass-date">${esc(C.event.dateLong)}</p>
        <div class="qr-box"><canvas id="qrCanvas" role="img" aria-label="QR code entry pass for ${esc(p.name)}. Code ${esc(p.ticket)}"></canvas></div>
        <p class="pass-guest">${esc(p.name)}</p><p class="pass-admit">Admits ${esc(p.guests)}</p><p class="pass-code">${esc(p.ticket)}</p></div>
        <p class="pass-tip">Screenshot this or save the image. If your phone cannot show it, give the code above at the entrance.</p>
        <div class="ok-actions"><button class="btn btn-main" type="button" id="savePass">Save pass image</button><button class="btn btn-ghost-dk" type="button" id="rsvpAgain">Change my reply</button></div></div>`;
      try { QR.draw($('#qrCanvas'), passUrl(p.ticket), 420); } catch (e) { $('#qrCanvas').outerHTML = '<p>Code: ' + esc(p.ticket) + '</p>'; }
      $('#savePass').addEventListener('click', async () => {
        const cv = drawPassImage(p);
        cv.toBlob(async blob => {
          const file = new File([blob], 'wedding-pass-' + p.ticket + '.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: 'My wedding pass' }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
          toast('Pass saved');
        }, 'image/png');
      });
    }
    $('#rsvpAgain').addEventListener('click', () => { result.innerHTML = ''; form.hidden = false; $('#rName').value = p.name; $('#rPhone').value = p.phone; gs.value = p.guests || '1'; syncGuests(); $('#rName').focus(); });
    result.focus({ preventScroll: false });
    result.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  const saved = savedPass();
  if (saved && saved.name) renderSuccess(saved);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const first = validate(); if (first) { first.focus(); return; }
    if (form.elements.company.value) { renderSuccess({ name: $('#rName').value.trim(), attending: attending(), guests: gs.value, ticket: makeTicket(), phone: $('#rPhone').value }); return; } // honeypot: pretend success, send nothing
    if (!C.rsvp.endpoint) {
      note.hidden = false; note.textContent = 'Online RSVP is not open yet. Please use the WhatsApp or Call buttons below to reply. Thank you!';
      note.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); return;
    }
    const prev = savedPass(), phone = $('#rPhone').value.trim();
    const ticket = prev && prev.ticket && digits(prev.phone) === digits(phone) ? prev.ticket : makeTicket();
    const a = attending();
    const payload = { name: $('#rName').value.trim(), phone, attending: a, guests: a === 'Yes' ? Number(gs.value) : 0, message: $('#rMsg').value.trim(), ticket: a === 'Yes' ? ticket : '', site: location.hostname, sent: new Date().toISOString() };
    btn.disabled = true; btn.textContent = 'Sending…'; note.hidden = true;
    const ctl = 'AbortController' in window ? new AbortController() : null; const to = setTimeout(() => ctl && ctl.abort(), 20000);
    try {
      await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined });
      clearTimeout(to);
      const p = { name: payload.name, phone, attending: a, guests: String(a === 'Yes' ? payload.guests : 0), ticket };
      store.set('au27_pass', JSON.stringify(p)); renderSuccess(p);
    } catch (err) {
      clearTimeout(to); note.hidden = false;
      note.textContent = 'Sorry, we could not send your RSVP. Please try again, or use the WhatsApp or Call buttons below.';
    } finally { btn.disabled = false; btn.textContent = 'Send my RSVP'; }
  });
}

/* ---------- gifts + FAQ ---------- */
function initGifts() {
  const btn = $('#copyAcc'); if (!btn) return;
  btn.addEventListener('click', async () => {
    const num = C.gifts.bank.accountNumber; let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(num); ok = true; } } catch (e) {}
    if (!ok) { const t = document.createElement('textarea'); t.value = num; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); }
    toast(ok ? 'Account number copied' : 'Please copy the number manually');
  });
}
function initFaq() {
  const F = C.faq, R = C.rsvp, cr = F.creator;
  const items = [
    { q: 'What is the dress code?', a: `<p>${esc(F.dress)}</p><ul class="swatches">${swatchesHTML()}</ul>` },
    { q: 'Where can I park?', a: `<p>${esc(F.parking)}</p>` },
    { q: 'Where can I stay?', a: `<p>${esc(F.accommodation)}</p>` },
    { q: 'Who can I contact?', a: `<p>${esc(F.contactNote)}</p><p><a href="tel:${esc(R.phone)}">${esc(R.phoneDisplay)}</a>${R.whatsapp && '+' + R.whatsapp !== R.phone ? ` · WhatsApp: <a href="${esc(waLink(R.whatsapp, 'Hello'))}" target="_blank" rel="noopener">${esc(R.whatsapp)}</a>` : ' (also on WhatsApp)'}</p>` },
    { q: cr.q, a: `<p>${esc(cr.a)}</p><p class="f-cta">${esc(cr.cta)}</p>` + (cr.whatsapp ? `<p><a class="btn btn-wa" href="${esc(waLink(cr.whatsapp, cr.message))}" target="_blank" rel="noopener">${esc(cr.button)}</a></p>` : '') }
  ];
  const list = $('#faqList');
  list.innerHTML = items.map((it, i) => `<div class="f-item"><h3 style="margin:0"><button class="f-q" type="button" id="fq${i}" aria-expanded="false" aria-controls="fp${i}">${esc(it.q)}</button></h3><div class="f-panel" id="fp${i}" role="region" aria-labelledby="fq${i}"><div><div class="f-body">${it.a}</div></div></div></div>`).join('');
  list.addEventListener('click', e => {
    const b = e.target.closest('.f-q'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.f-q', list).forEach(x => { x.setAttribute('aria-expanded', 'false'); $('#' + x.getAttribute('aria-controls')).classList.remove('open'); });
    if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).classList.add('open'); }
  });
}

/* ---------- check-in page (wedding team) ---------- */
function initCheckin() {
  const key = $('#ciKey'), code = $('#ciCode'), out = $('#ciResult');
  key.value = store.get('au27_staffkey') || '';
  const t = (params.get('t') || '').toUpperCase(); if (t) code.value = t;
  const norm = s => { const m = String(s).toUpperCase().match(/[A-Z0-9]{2,6}-[A-Z0-9]{4}-[A-Z0-9]{4}/); return m ? m[0] : String(s).trim().toUpperCase(); };
  const card = (cls, html) => { out.innerHTML = `<div class="ci-card ${cls}">${html}</div>`; };
  async function call(action) {
    if (!C.rsvp.endpoint) { card('bad', '<h2>Not connected</h2><p>The RSVP endpoint is not set in script.js yet.</p>'); return null; }
    if (!key.value) { card('warn', '<h2>Staff key needed</h2><p>Enter the staff key from the Apps Script.</p>'); return null; }
    store.set('au27_staffkey', key.value);
    const u = C.rsvp.endpoint + (C.rsvp.endpoint.includes('?') ? '&' : '?') + new URLSearchParams({ action, ticket: norm(code.value), key: key.value });
    card('', '<p>Checking…</p>');
    try { const r = await fetch(u); return await r.json(); } catch (e) { card('bad', '<h2>Could not reach the sheet</h2><p>Check the internet connection and try again.</p>'); return null; }
  }
  function show(r) {
    if (!r) return;
    if (!r.ok) { card('bad', `<h2>${esc(r.error === 'unauthorized' ? 'Wrong staff key' : 'Something went wrong')}</h2>`); return; }
    if (!r.found) { card('bad', '<h2>Pass not found</h2><p class="ci-state">Do not admit without checking with the couple</p>'); return; }
    const arrived = !!r.checkedIn;
    card(arrived ? 'warn' : '', `<h2>${esc(r.name)}</h2><p class="ci-big">${esc(r.guests)}</p><p>${r.guests == 1 ? 'guest' : 'guests'} admitted</p>
      <p class="ci-state">${arrived ? 'Already checked in ' + esc(r.checkedInAt || '') : 'Valid · not yet arrived'}</p>
      ${arrived ? '' : '<button class="btn btn-main" id="ciMark" type="button">Mark as arrived</button>'}`);
    const mk = $('#ciMark'); if (mk) mk.addEventListener('click', async () => { const r2 = await call('checkin'); if (r2 && r2.ok && r2.found) { card('', `<h2>${esc(r2.name)}</h2><p class="ci-state">Checked in ✓ · ${esc(r2.guests)} admitted</p>`); } else show(r2); });
  }
  $('#ciLookup').addEventListener('click', async () => show(await call('lookup')));
  code.addEventListener('keydown', e => { if (e.key === 'Enter') $('#ciLookup').click(); });
  if (t && key.value) $('#ciLookup').click();
  // optional camera scanner (Chrome on Android supports BarcodeDetector)
  if ('BarcodeDetector' in window) {
    const sb = $('#ciScan'), v = $('#ciVideo'); sb.hidden = false;
    sb.addEventListener('click', async () => {
      try {
        const det = new BarcodeDetector({ formats: ['qr_code'] });
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        v.srcObject = stream; v.hidden = false; await v.play();
        const loop = async () => {
          if (v.hidden) return;
          try { const r = await det.detect(v); if (r.length) { code.value = norm(r[0].rawValue.split('t=').pop()); stream.getTracks().forEach(x => x.stop()); v.hidden = true; $('#ciLookup').click(); return; } } catch (e) {}
          requestAnimationFrame(loop);
        };
        loop();
      } catch (e) { toast('Camera not available'); }
    });
  }
}

/* ---------- boot ---------- */
function boot() {
  fillConfig();
  if (document.body.dataset.page === 'checkin') { initCheckin(); return; }
  renderStatic(); initGallery(); initRsvp(); initGifts(); initFaq(); initCountdown(); initSound(); initReveal(); initIntro();
  if (params.has('nointro')) loadDeferred();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
