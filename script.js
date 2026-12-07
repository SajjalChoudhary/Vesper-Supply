(() => {
const $ = s => document.querySelector(s);
const ICON = {
  bm: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>'
};
const PRODUCTS = [
  {id:'ceramic-pour-over-dripper',name:'Ceramic Pour-Over Dripper',price:18,cat:'Kitchen',icon:'☕',t:['#F8DCCB','#EDB9A0'],
   summary:'Matte-glazed stoneware cone engineered for steady thermal extraction.',
   desc:'Wheel-finished stoneware cone with steep internal spiral ribs that keep paper filters lifted off the wall for even water flow and clean flavour clarity.',
   material:'High-fired matte black stoneware',dims:'118 × 104 mm (02 filter size)',weight:'310 g',origin:'Mino, Japan',care:'Dishwasher safe; rinse right after brewing',sku:'VS-KIT-018'},
  {id:'brushed-brass-page-marker',name:'Brushed Brass Page Marker',price:14,cat:'Desk',icon:'🔖',t:['#F7E8C4','#E8CB86'],
   summary:'Precision-milled solid brass bookmark with dual millimetre scale.',
   desc:'Stamped and laser-etched from unlacquered C260 brass. Slips onto notebook edges and doubles as a 15 cm architectural straightedge.',
   material:'Solid brushed C260 brass',dims:'165 × 22 × 1.2 mm',weight:'34 g',origin:'Osaka, Japan',care:'Develops a natural patina; polish with a dry cloth',sku:'VS-DSK-014'},
  {id:'hinoki-wood-hand-balm',name:'Hinoki Wood Hand Balm',price:16.5,cat:'Care',icon:'🧴',t:['#DDEBD6','#B5D3A9'],
   summary:'Fast-absorbing botanical hand cream infused with Japanese cypress.',
   desc:'Cold-emulsified shea butter, squalane and steam-distilled Kiso hinoki oil in a recyclable aluminium tube for daily studio use.',
   material:'45 ml recyclable brushed aluminium tube',dims:'132 × 36 mm',weight:'58 g',origin:'Nagano, Japan',care:'Store below 25°C, away from direct sunlight',sku:'VS-CAR-016'},
  {id:'pocket-grid-notebooks',name:'Pocket Grid Notebooks (3-Pack)',price:12,cat:'Desk',icon:'📓',t:['#EBDDF2','#CFB5E0'],
   summary:'Thread-sewn 90 gsm fountain-pen-friendly notebooks with 5 mm dot grid.',
   desc:'Three lay-flat pocket notebooks bound with exposed linen stitching and heavyweight dyed cotton covers for field sketches and daily notes.',
   material:'90 gsm acid-free Japanese paper, cotton cover',dims:'140 × 90 × 8 mm (each)',weight:'195 g (set of 3)',origin:'Kyoto, Japan',care:'Store flat in a dry place',sku:'VS-DSK-012'},
  {id:'cedarwood-mineral-soap',name:'Cedarwood Mineral Bar Soap',price:15,cat:'Care',icon:'🧼',t:['#F5D9DD','#E6B1BA'],
   summary:'Cold-process charcoal and Atlas cedarwood cleansing bar.',
   desc:'Small-batch soap with activated binchotan charcoal, French green clay and cold-pressed olive oil for balanced daily cleansing.',
   material:'140 g cold-cured vegetable oil and mineral clay',dims:'84 × 56 × 30 mm',weight:'140 g',origin:'Grasse, France',care:'Rest on a draining dish between uses',sku:'VS-CAR-015'},
  {id:'anodized-aluminum-tray',name:'Anodized Aluminium Desk Tray',price:38,cat:'Desk',icon:'🗃️',t:['#E0E2E8','#BCC1CE'],
   summary:'CNC-milled modular catchall lined with charcoal merino wool felt.',
   desc:'Machined from a single billet of 6061 aluminium and bead-blasted before slate anodising. Keeps pens, notebooks and small hardware apart.',
   material:'6061 anodised aluminium, 3 mm merino felt',dims:'240 × 155 × 18 mm',weight:'485 g',origin:'Portland, USA',care:'Wipe with a damp microfibre cloth',sku:'VS-DSK-038'},
  {id:'fluted-borosilicate-carafe',name:'Fluted Borosilicate Carafe',price:46,cat:'Kitchen',icon:'🍶',t:['#D8EEEA','#A9D6CF'],
   summary:'Thermal-shock resistant ribbed water pitcher with nesting tumbler.',
   desc:'Mouth-blown fluted borosilicate glass vessel with an inverted tumbler that keeps dust out on bedside tables or studio desks.',
   material:'3.3 laboratory-grade borosilicate glass',dims:'225 × 88 mm (850 ml carafe, 240 ml glass)',weight:'410 g',origin:'Prague, Czechia',care:'Top-rack dishwasher safe',sku:'VS-KIT-046'},
  {id:'frosted-opal-table-lamp',name:'Frosted Opal Table Lamp',price:68,cat:'Lighting',icon:'🕯️',t:['#FCE9C9','#F3CC8E'],
   summary:'Brushed aluminium base with a hand-blown acid-etched glass dome.',
   desc:'Compact ambient lamp pairing a turned aluminium cylinder with a warm 2700K diffused opal glass shade and a stepless inline dimmer.',
   material:'Turned brushed aluminium, frosted opal glass',dims:'215 × 96 mm',weight:'920 g',origin:'Malmö, Sweden',care:'Wipe the shade with a soft dry cloth; G9 LED included',sku:'VS-LGT-068'},
  {id:'spun-steel-task-lamp',name:'Spun-Steel Architectural Lamp',price:124,cat:'Lighting',icon:'💡',t:['#F9DCC2','#EDB48A'],
   summary:'Counterbalanced articulated task lamp with warm dimmable LED bulb.',
   desc:'Precision-tensioned dual-arm frame in powder-coated steel with a spun shade and braided textile cord for glare-free task light.',
   material:'Powder-coated spun steel, braided nylon cord',dims:'460 × 180 × 520 mm (max reach)',weight:'2.4 kg',origin:'Copenhagen, Denmark',care:'Dust with a dry lint-free cloth; E26 max 15W LED',sku:'VS-LGT-124'}
];
const PALETTES = [
  {id:'plum',label:'Plum',a:'#8A4B72'},
  {id:'sage',label:'Sage',a:'#3F7A5F'},
  {id:'apricot',label:'Apricot',a:'#B4531F'},
  {id:'rose',label:'Rosewood',a:'#A8445A'}
];
const CATS = ['All','Kitchen','Desk','Care','Lighting'];
const FREE_AT = 50, FLAT = 8;
const S = {under:false, saved:false, cat:'All', sort:'featured', q:'', open:new Set(), savedIds:new Set(), bag:new Map(), pal:PALETTES[0], dark:false, done:false};
const money = n => '$' + n.toFixed(2);
const grid = $('#grid');

/* ---------- colour helpers ---------- */
const rgb = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const rgba = (h, a) => 'rgba(' + rgb(h).join(',') + ',' + a + ')';
const shade = (h, k) => hex(rgb(h).map(v => v * k));
const lighten = (h, t) => hex(rgb(h).map(v => v + (255 - v) * t));

function applyTheme(){
  const r = document.documentElement, a = S.pal.a, d = S.dark;
  const set = (k, v) => r.style.setProperty(k, v);
  r.dataset.theme = d ? 'dark' : 'light';
  set('--accent', a); set('--accent-hover', shade(a, .84)); set('--accent-text', d ? lighten(a, .5) : a);
  set('--accent-soft', rgba(a, d ? .22 : .11)); set('--accent-border', rgba(a, d ? .5 : .3)); set('--accent-glow', rgba(a, d ? .34 : .22));
  $('#themeBtn').textContent = d ? '☀' : '☾';
  document.querySelectorAll('.sw').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === S.pal.id));
}
function buildSwatches(){
  $('#swatches').innerHTML = PALETTES.map(p =>
    '<button class="sw" data-id="' + p.id + '" style="background:' + p.a + '" aria-label="' + p.label + ' accent" aria-pressed="false"></button>').join('') +
    '<label class="sw-custom" title="Custom colour"><input type="color" id="custom" value="#A8445A" aria-label="Custom accent colour"></label>';
}

/* ---------- catalog ---------- */
const under20 = PRODUCTS.filter(p => p.price < 20).length;
function filtered(){
  const q = S.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (!S.under || p.price < 20) && (!S.saved || S.savedIds.has(p.id)) && (S.cat === 'All' || p.cat === S.cat) &&
    (!q || (p.name + ' ' + p.cat + ' ' + p.summary + ' ' + p.material + ' ' + p.origin).toLowerCase().includes(q)));
  if(S.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if(S.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if(S.sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}
function card(p, i){
  const o = S.open.has(p.id), sv = S.savedIds.has(p.id);
  return '<article class="card' + (o ? ' open' : '') + '" data-id="' + p.id + '" style="--i:' + Math.min(i, 8) + '">' +
    '<div class="tile" style="--t1:' + p.t[0] + ';--t2:' + p.t[1] + '"><span class="emoji" aria-hidden="true">' + p.icon + '</span>' +
    '<button class="save" data-act="save" aria-pressed="' + sv + '" aria-label="' + (sv ? 'Remove ' : 'Save ') + p.name + '">' + ICON.bm + '</button></div>' +
    '<div class="body"><div class="kicker"><span>' + p.cat + '</span><span>In stock</span>' + (p.price < 20 ? '<span class="u20">Under $20</span>' : '') + '</div>' +
    '<div class="title-row"><h3>' + p.name + '</h3><span class="price">' + money(p.price) + '</span></div>' +
    '<p class="summary">' + p.summary + '</p>' +
    '<div class="actions"><button class="btn btn-ghost toggle" data-act="details" aria-expanded="' + o + '" aria-controls="d-' + p.id + '"><span>' + (o ? 'Hide details' : 'Show details') + '</span>' + ICON.chev + '</button>' +
    '<button class="btn btn-primary" data-act="add">Add to bag</button></div>' +
    '<div class="details" id="d-' + p.id + '"><div><div class="d-in"><p>' + p.desc + '</p><dl>' +
    [['Material', p.material], ['Dimensions', p.dims], ['Weight', p.weight], ['Origin', p.origin], ['Care', p.care], ['SKU', p.sku]].map(r => '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>').join('') +
    '</dl></div></div></div></div></article>';
}
function render(animate = true){
  const list = filtered();
  grid.classList.toggle('still', !animate);
  grid.innerHTML = list.length ? list.map(card).join('') :
    '<div class="empty"><h3>No matching products found</h3><button class="btn btn-primary" id="emptyReset">Show all products</button></div>';
  const has = S.under || S.saved || S.cat !== 'All' || S.sort !== 'featured' || S.q.trim();
  $('#showing').textContent = 'Showing ' + list.length + ' of ' + PRODUCTS.length + ' objects';
  $('#reset').hidden = !has;
  $('#expandAll').hidden = !list.length;
  $('#expandAll').textContent = list.length && list.every(p => S.open.has(p.id)) ? 'Collapse all details' : 'Expand all details';
  $('#fAll').textContent = 'All products (' + PRODUCTS.length + ')';
  $('#fUnder').textContent = 'Under $20 (' + under20 + ')';
  $('#fSaved').textContent = 'Saved (' + S.savedIds.size + ')';
  $('#fAll').setAttribute('aria-pressed', !S.under && !S.saved);
  $('#fUnder').setAttribute('aria-pressed', S.under);
  $('#fSaved').setAttribute('aria-pressed', S.saved);
  $('#cats').innerHTML = CATS.map(c => '<button data-cat="' + c + '" aria-pressed="' + (S.cat === c) + '">' + c + '</button>').join('');
  $('#heroUnder').textContent = 'View under $20 (' + under20 + ')';
}
function setOpen(el, o){
  el.classList.toggle('open', o);
  const b = el.querySelector('.toggle');
  b.setAttribute('aria-expanded', o);
  b.firstElementChild.textContent = o ? 'Hide details' : 'Show details';
}
function resetFilters(){ Object.assign(S, {under:false, saved:false, cat:'All', sort:'featured', q:''}); $('#search').value = ''; $('#sort').value = 'featured'; render(); }
function goCatalog(){ $('#catalog').scrollIntoView({behavior:'smooth'}); }
function onlyUnder(){ S.under = true; S.saved = false; S.cat = 'All'; render(); goCatalog(); }

grid.addEventListener('click', e => {
  if(e.target.id === 'emptyReset') return resetFilters();
  const b = e.target.closest('[data-act]'); if(!b) return;
  const el = b.closest('.card'), id = el.dataset.id, act = b.dataset.act;
  if(act === 'details'){
    const o = !S.open.has(id); o ? S.open.add(id) : S.open.delete(id); setOpen(el, o);
    $('#expandAll').textContent = filtered().every(p => S.open.has(p.id)) ? 'Collapse all details' : 'Expand all details';
  }
  if(act === 'save'){
    S.savedIds.has(id) ? S.savedIds.delete(id) : S.savedIds.add(id);
    if(S.saved) return render(false);
    b.setAttribute('aria-pressed', S.savedIds.has(id));
    $('#fSaved').textContent = 'Saved (' + S.savedIds.size + ')';
  }
  if(act === 'add'){
    const p = PRODUCTS.find(x => x.id === id);
    S.bag.set(id, (S.bag.get(id) || 0) + 1); S.done = false; renderBag();
    b.innerHTML = ICON.check + ' Added'; setTimeout(() => b.textContent = 'Add to bag', 1200);
    toast(p.name);
  }
});
$('#cats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if(b){ S.cat = b.dataset.cat; render(); } });
$('#fAll').onclick = () => { S.under = false; S.saved = false; render(); };
$('#fUnder').onclick = () => { S.under = !S.under; render(); };
$('#fSaved').onclick = () => { S.saved = !S.saved; render(); };
$('#search').oninput = e => { S.q = e.target.value; render(false); };
$('#sort').onchange = e => { S.sort = e.target.value; render(); };
$('#reset').onclick = resetFilters;
$('#expandAll').onclick = () => {
  const list = filtered(), all = list.every(p => S.open.has(p.id));
  list.forEach(p => all ? S.open.delete(p.id) : S.open.add(p.id));
  grid.querySelectorAll('.card').forEach(el => setOpen(el, S.open.has(el.dataset.id)));
  $('#expandAll').textContent = all ? 'Expand all details' : 'Collapse all details';
};
$('#heroUnder').onclick = onlyUnder;
$('#navUnder').onclick = e => { e.preventDefault(); onlyUnder(); };
$('#navCatalog').onclick = e => { e.preventDefault(); resetFilters(); goCatalog(); };
$('#brand').onclick = e => { e.preventDefault(); resetFilters(); window.scrollTo({top:0, behavior:'smooth'}); };

/* ---------- theme ---------- */
$('#swatches').addEventListener('click', e => {
  const b = e.target.closest('.sw'); if(!b) return;
  S.pal = PALETTES.find(p => p.id === b.dataset.id); applyTheme();
});
$('#swatches').addEventListener('input', e => {
  if(e.target.id === 'custom'){ S.pal = {id:'custom', label:'Custom', a:e.target.value}; applyTheme(); }
});
$('#themeBtn').onclick = () => { S.dark = !S.dark; applyTheme(); };

/* ---------- bag ---------- */
function totals(){
  const items = [...S.bag].map(([id, q]) => ({p:PRODUCTS.find(x => x.id === id), q}));
  const n = items.reduce((s, i) => s + i.q, 0), sub = items.reduce((s, i) => s + i.p.price * i.q, 0);
  const ship = !items.length || sub >= FREE_AT ? 0 : FLAT;
  return {items, n, sub, ship, total: sub + ship};
}
function renderBag(){
  const {items, n, sub, ship, total} = totals(), body = $('#bagBody'), foot = $('#bagFoot');
  const c = $('#bagCount'); c.textContent = n; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  if(S.done){
    body.innerHTML = '<div class="state tick"><div class="big">🎉</div><h3>Order confirmed</h3><p>Your order is queued for studio packing. Items ship within 1–2 business days with tracking.</p><button class="btn btn-primary" id="keepGoing">Continue browsing</button></div>';
    foot.hidden = true; return;
  }
  if(!items.length){
    body.innerHTML = '<div class="state"><div class="big">🛍️</div><h3>Your bag is empty</h3><p>Add objects from the catalog to review quantities and shipping totals here.</p></div>';
    foot.hidden = true; return;
  }
  const left = FREE_AT - sub;
  body.innerHTML = '<div class="free">' + (left > 0 ? 'Add <b>' + money(left) + '</b> more for free shipping' : 'Free shipping unlocked 🎉') +
    '<div class="bar-track"><i style="width:' + Math.min(100, sub / FREE_AT * 100) + '%"></i></div></div>' +
    items.map(({p, q}) => '<div class="line"><div class="mini" style="--t1:' + p.t[0] + ';--t2:' + p.t[1] + '">' + p.icon + '</div><div class="l-info">' +
      '<div class="l-top"><span>' + p.name + '</span><span>' + money(p.price * q) + '</span></div>' +
      '<div class="l-bot"><div class="qty"><button data-dec="' + p.id + '" aria-label="Decrease quantity">−</button><span>' + q + '</span><button data-inc="' + p.id + '" aria-label="Increase quantity">+</button></div>' +
      '<button class="link-btn" data-rm="' + p.id + '">Remove</button></div></div></div>').join('');
  foot.hidden = false;
  foot.innerHTML = '<div class="sum"><div><span>Subtotal</span><span>' + money(sub) + '</span></div><div><span>Flat-rate shipping</span><span>' + (ship ? money(ship) : 'Free') + '</span></div><div class="tot"><span>Total</span><span>' + money(total) + '</span></div></div><button class="btn btn-primary" id="order">Place order</button>';
}
$('#bagBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  const d = b.dataset;
  if(b.id === 'keepGoing') return setBag(false);
  if(d.inc) S.bag.set(d.inc, S.bag.get(d.inc) + 1);
  if(d.dec){ const q = S.bag.get(d.dec) - 1; q > 0 ? S.bag.set(d.dec, q) : S.bag.delete(d.dec); }
  if(d.rm) S.bag.delete(d.rm);
  renderBag();
});
$('#bagFoot').addEventListener('click', e => { if(e.target.id === 'order'){ S.bag.clear(); S.done = true; renderBag(); } });
function setBag(show){
  $('#drawer').classList.toggle('show', show); $('#scrim').classList.toggle('show', show);
  $('#drawer').setAttribute('aria-hidden', !show);
  if(show) $('#closeBag').focus(); else { S.done = false; renderBag(); $('#bagBtn').focus(); }
}
$('#bagBtn').onclick = () => setBag(true);
$('#closeBag').onclick = () => setBag(false);
$('#scrim').onclick = () => setBag(false);
document.addEventListener('keydown', e => { if(e.key === 'Escape' && $('#drawer').classList.contains('show')) setBag(false); });

/* ---------- toast ---------- */
let tt;
function toast(name){
  const t = $('#toast');
  t.innerHTML = '<span>Added ' + name + '</span><button class="link-btn" id="viewBag">View bag</button>';
  t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800);
  $('#viewBag').onclick = () => { t.classList.remove('show'); setBag(true); };
}

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- start ---------- */
S.dark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
buildSwatches(); applyTheme(); render(); renderBag();
})();
