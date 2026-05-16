// ── Initial product data ────────────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  {id:1,  name:"Kurtha - Rose Pink Set",           price:7000,  driveId:"11O1NrE0qNrquHyxu0n0h81kR2fe8htwg"},
  {id:2,  name:"Grey Simmer",                      price:5000,  driveId:"1feSszIndBFuoy1vntQPbSs_B2FNGj2Sw"},
  {id:3,  name:"Peach Simmer",                     price:5000,  driveId:null},
  {id:4,  name:"Ice Grey Kauda Set",               price:5500,  driveId:null},
  {id:5,  name:"Orange Kauda Set",                 price:5500,  driveId:null},
  {id:6,  name:"Mehendi Green Kauda",              price:5500,  driveId:null},
  {id:7,  name:"Rust Orange Cotton Set",           price:3500,  driveId:"1-UfzpBB30-hyiO5X2cCuz8vNntAwPSuQ"},
  {id:8,  name:"Rust Mehendi Cotton Set",          price:3500,  driveId:null},
  {id:9,  name:"Rust Coffee Brown Set",            price:3500,  driveId:null},
  {id:10, name:"Rust Bottle Green Set",            price:3500,  driveId:null},
  {id:11, name:"Contrast Set",                     price:5500,  driveId:"1IY0RQFsPywhNIwZjG6XJ02vlCyB5uBCh"},
  {id:12, name:"Baby Pink Sarara",                 price:7500,  driveId:"1dGo3RVUgyqA-i8xDuBXaMUzGrmTrc_77"},
  {id:13, name:"Pastel Green Sarara",              price:7500,  driveId:null},
  {id:14, name:"Pure Georgette Set - Purple",      price:5000,  driveId:"1JiOvlvTlM76ccsEjIGMTmtjgkyRPk1M2"},
  {id:15, name:"Pure Georgette Set - Light Grey",  price:5000,  driveId:null},
  {id:16, name:"Chiffon Umbrella - Teal Blue",     price:7500,  driveId:"16Oqaq8rklASUheMWmOvvH3B3Ez6AwOol"},
  {id:17, name:"Chiffon Umbrella - Magenta Pink",  price:7500,  driveId:null},
  {id:18, name:"Beige Anarkali",                   price:7000,  driveId:"1Nf4Q1er2AVL9EUdUL4Xp2JiwqP4u3kkl"},
  {id:19, name:"Banarasi Anarkali - Ivory",        price:6500,  driveId:"1GO0UcBulY-cDEE8x3vjXN6Te3vLmwdU5"},
  {id:20, name:"Silk Anarkali - Orange",           price:6000,  driveId:"1JsrBkjn5epDbmQH2Q1HZkmYwscPJjPMQ"},
  {id:21, name:"Off White Silk Anarkali",          price:6000,  driveId:null},
  {id:22, name:"Pink Silk Anarkali",               price:6000,  driveId:null},
  {id:23, name:"Green Silk Anarkali",              price:6000,  driveId:null},
  {id:24, name:"Sleeveless Heavy Sarara - Pink",   price:15500, driveId:"1JsrBkjn5epDbmQH2Q1HZkmYwscPJjPMQ"},
  {id:25, name:"Sleeveless Heavy Sarara - Peach",  price:15500, driveId:null},
  {id:26, name:"Sleeveless Heavy Sarara - Green",  price:15500, driveId:null},
  {id:27, name:"Sleeveless Heavy Sarara - Blue",   price:15500, driveId:null},
  {id:28, name:"Mirror Set Kurtha - Pink",         price:4500,  driveId:"1dP8EuWfjcsvOQOA-gz3b-ozURO8tW8U-"},
  {id:29, name:"Straight Silk Kurtha - Light Green",price:6000, driveId:"17VgAfmqxglI049vCIDhzQ3jG9xx8z3p8"},
  {id:30, name:"Straight Silk Kurtha - Brown",     price:6000,  driveId:null},
  {id:31, name:"A Line Kurtha - Yellow",           price:5000,  driveId:"1ajgNL7qgxrOTjOQFqppqwKz32DiIM_gT"},
  {id:32, name:"A Line Kurtha - Orange",           price:5000,  driveId:null},
  {id:33, name:"Sleeveless Skirt Set - Magenta Pink",price:7000,driveId:"1EVKmWYDC3iPvOkrV8u0YOCQDWoNxpazI"},
  {id:34, name:"Party Wear Kurtha - White",        price:8000,  driveId:"1M36zUzfmQ8Z4O7s83NSDzijym8o4UF_-"},
  {id:35, name:"Floral Print Sarara",              price:6500,  driveId:"1YHrQidE3h8DtsPTguYTKzrGkibtgglXN"},
  {id:36, name:"Plain Chinon Sarara - Green",      price:6000,  driveId:null},
  {id:37, name:"Plain Chinon Sarara - Mint Green", price:6000,  driveId:null},
  {id:38, name:"Plain Chinon Sarara - Purple",     price:6000,  driveId:null},
  {id:39, name:"Plain Chinon Sarara - Pink",       price:6000,  driveId:null},
  {id:40, name:"Plain Chinon Sarara - Blue",       price:6000,  driveId:null},
  {id:41, name:"Silk Straight Kurtha - Rose Pink", price:5500,  driveId:"1Yr1vrK1oeTiY_A6LinysnbylpN65mRRu"},
  {id:42, name:"Bridal Saree - Purple",            price:16000, driveId:null},
  {id:43, name:"Bridal Saree - Teal Blue",         price:16000, driveId:null},
  {id:44, name:"Bridal Saree - Bridal Red",        price:16000, driveId:null},
  {id:45, name:"Sleeveless Sarara Vintage - Pink", price:null,  driveId:null},
  {id:46, name:"Sleeveless Sarara Vintage - Orange",price:null, driveId:null},
  {id:47, name:"Sleeveless Sarara Vintage - Purple",price:null, driveId:null},
  {id:48, name:"Polka Dot Set",                    price:5500,  driveId:null},
  {id:49, name:"Georgette Red Set",                price:5000,  driveId:null},
  {id:50, name:"Georgette Blue Set",               price:5000,  driveId:null},
];

const SIZES = ['38','40','42','44','46','Plus'];
const COLOR_PRESETS = [
  {name:'Rose Pink',   hex:'#f43f88'},
  {name:'Red',         hex:'#ef4444'},
  {name:'Orange',      hex:'#f97316'},
  {name:'Yellow',      hex:'#eab308'},
  {name:'Green',       hex:'#22c55e'},
  {name:'Mint Green',  hex:'#6ee7b7'},
  {name:'Teal',        hex:'#14b8a6'},
  {name:'Blue',        hex:'#3b82f6'},
  {name:'Purple',      hex:'#a855f7'},
  {name:'Magenta',     hex:'#e879f9'},
  {name:'Peach',       hex:'#fda4af'},
  {name:'Ivory',       hex:'#f5f0e8'},
  {name:'Beige',       hex:'#d4b896'},
  {name:'Brown',       hex:'#92400e'},
  {name:'Grey',        hex:'#9ca3af'},
  {name:'Black',       hex:'#111111'},
  {name:'White',       hex:'#f8f8f8'},
];

// ── State ─────────────────────────────────────────────────────────────────
let products = [];
let currentFilter = 'all';
let currentSizeFilter = 'all';
let editingProductId = null;
let selectedColorHex = '#ff9900';
let nextId = 51;

// ── Init ──────────────────────────────────────────────────────────────────
function init() {
  const saved = localStorage.getItem('inventory_v2');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      products = parsed.products || [];
      nextId = parsed.nextId || 51;
    } catch { loadDefaults(); }
  } else {
    loadDefaults();
  }
  renderAll();
}

function loadDefaults() {
  products = INITIAL_PRODUCTS.map(p => ({
    ...p,
    sizes: { '38':0,'40':0,'42':0,'44':0,'46':0,'Plus':0 },
    colors: [],
    customImgUrl: null,
  }));
  nextId = 51;
}

function save() {
  localStorage.setItem('inventory_v2', JSON.stringify({ products, nextId }));
}

// ── Image URL ─────────────────────────────────────────────────────────────
function getImgUrl(p) {
  if (p.customImgUrl) return p.customImgUrl;
  if (p.driveId) return `https://lh3.googleusercontent.com/d/${p.driveId}=w600`;
  return null;
}

function extractDriveId(url) {
  if (!url || !url.trim()) return null;
  url = url.trim();
  let m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  m = url.match(/id=([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  return null;
}

function driveUrlToImg(url) {
  if (!url || !url.trim()) return null;
  url = url.trim();
  if (url.startsWith('http') && !url.includes('drive.google.com')) return url;
  const id = extractDriveId(url);
  if (id) return `https://lh3.googleusercontent.com/d/${id}=w600`;
  return url;
}

// ── Stock helpers ─────────────────────────────────────────────────────────
function totalStock(p) {
  return Object.values(p.sizes || {}).reduce((a,b) => a + (b||0), 0);
}
function stockStatus(p) {
  const t = totalStock(p);
  if (t === 0) return 'out';
  if (t <= 3) return 'low';
  return 'in';
}

// ── Render ────────────────────────────────────────────────────────────────
function renderAll() {
  updateStats();
  applyFilters();
}

function applyFilters() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  const filtered = products.filter(p => {
    const matchQ = p.name.toLowerCase().includes(q);
    const status = stockStatus(p);
    const matchF = currentFilter === 'all' || status === currentFilter;
    const matchSize = currentSizeFilter === 'all' || ((p.sizes && p.sizes[currentSizeFilter]) > 0);
    return matchQ && matchF && matchSize;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty"><div class="icon">📦</div><p>No products found</p></div>`;
    return;
  }

  filtered.forEach(p => grid.appendChild(buildCard(p)));
  updateStats();
  checkLowStock();
}

function buildCard(p) {
  const imgUrl = getImgUrl(p);
  const status = stockStatus(p);
  const total = totalStock(p);

  const badgeClass = status === 'in' ? 'in' : status === 'low' ? 'low' : 'out';
  const badgeText  = status === 'in' ? `${total} in stock` : status === 'low' ? `⚠ Low: ${total}` : 'Out of Stock';

  const card = document.createElement('div');
  card.className = `product-card${status === 'out' ? ' out-of-stock' : ''}`;
  card.dataset.id = p.id;

  // S.N number (global index in products array)
  const globalIdx = products.findIndex(x => x.id === p.id) + 1;

  // Image
  const imgHtml = imgUrl
    ? `<img src="${imgUrl}" alt="${p.name}" crossorigin="anonymous" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" onclick="openLightbox('${imgUrl}','${p.name.replace(/'/g,"\\'")}')">
       <div class="img-placeholder" style="display:none"><div class="icon">🖼️</div><p>Image unavailable</p></div>`
    : `<div class="img-placeholder"><div class="icon">📷</div><p>No image — click Edit to add</p></div>`;

  // Sizes
  const sizesHtml = SIZES.map(s => {
    const count = (p.sizes && p.sizes[s]) || 0;
    const cls = count === 0 ? 'zero' : count <= 2 ? 'low' : '';
    return `
      <div class="size-item">
        <div class="size-label">${s}</div>
        <div class="size-controls">
          <button class="size-btn" onclick="adjustSize(${p.id},'${s}',-1)">−</button>
          <div class="size-count ${cls}" id="sc-${p.id}-${s}">${count}</div>
          <button class="size-btn" onclick="adjustSize(${p.id},'${s}',1)">+</button>
        </div>
      </div>`;
  }).join('');

  // Colors
  const colorsHtml = (p.colors || []).map((c,ci) =>
    `<div class="color-tag">
      <div class="color-dot" style="background:${c.hex}"></div>
      ${c.name}
      <button class="color-remove" onclick="removeColor(${p.id},${ci})">×</button>
    </div>`
  ).join('');

  card.innerHTML = `
    <div class="card-img-wrap">
      <div class="sn-badge">#${globalIdx}</div>
      ${imgHtml}
      <div class="stock-badge ${badgeClass}">${badgeText}</div>
      <button class="img-edit-btn" onclick="openImgModal(${p.id})">📷 Edit Image</button>
    </div>
    <div class="card-body">
      <div class="card-title-row">
        <div class="card-name">${p.name}</div>
        <div class="card-price">${p.price ? 'Rs.'+p.price.toLocaleString('en-IN') : '—'}</div>
      </div>
      <div>
        <div class="sizes-label">Sizes & Stock</div>
        <div class="sizes-grid">${sizesHtml}</div>
      </div>
      <div>
        <div class="sizes-label">Colors</div>
        <div class="colors-row" id="colors-${p.id}">
          ${colorsHtml}
          <button class="add-color-btn" onclick="openColorModal(${p.id})">+ Add Color</button>
        </div>
      </div>
    </div>
    <div class="card-footer">
      <button class="footer-btn" onclick="openImgModal(${p.id})">🖼 Image</button>
      <button class="footer-btn danger" onclick="deleteProduct(${p.id})">🗑 Delete</button>
    </div>
  `;
  return card;
}

// ── Size adjust ───────────────────────────────────────────────────────────
function adjustSize(id, size, delta) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (!p.sizes) p.sizes = {};
  p.sizes[size] = Math.max(0, (p.sizes[size] || 0) + delta);

  // Update count display in-place (no full re-render)
  const el = document.getElementById(`sc-${id}-${size}`);
  if (el) {
    const v = p.sizes[size];
    el.textContent = v;
    el.className = 'size-count' + (v === 0 ? ' zero' : v <= 2 ? ' low' : '');
  }

  // Update badge
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) {
    const badge = card.querySelector('.stock-badge');
    const status = stockStatus(p);
    const total = totalStock(p);
    badge.className = `stock-badge ${status === 'in' ? 'in' : status === 'low' ? 'low' : 'out'}`;
    badge.textContent = status === 'in' ? `${total} in stock` : status === 'low' ? `⚠ Low: ${total}` : 'Out of Stock';
    card.className = `product-card${status === 'out' ? ' out-of-stock' : ''}`;
  }

  save();
  updateStats();
  checkLowStock();
}

// ── Stats ─────────────────────────────────────────────────────────────────
function updateStats() {
  document.getElementById('stat-total').textContent = products.length;
  document.getElementById('stat-in').textContent  = products.filter(p => stockStatus(p) === 'in').length;
  document.getElementById('stat-low').textContent  = products.filter(p => stockStatus(p) === 'low').length;
  document.getElementById('stat-out').textContent  = products.filter(p => stockStatus(p) === 'out').length;
}

function checkLowStock() {
  const low = products.filter(p => stockStatus(p) === 'low');
  const bar = document.getElementById('lowStockBar');
  if (low.length > 0) {
    document.getElementById('lowStockText').textContent =
      `${low.length} product${low.length>1?'s':''} running low: ${low.slice(0,3).map(p=>p.name).join(', ')}${low.length>3?' …':''}`;
    bar.classList.add('show');
  } else {
    bar.classList.remove('show');
  }
}

// ── Filter ────────────────────────────────────────────────────────────────
function setFilter(f, btn) {
  currentFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}

function setSizeFilter(s) {
  currentSizeFilter = s;
  document.querySelectorAll('.size-filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll(`.size-filter-btn[data-size="${s}"]`).forEach(b => b.classList.add('active'));
  applyFilters();
}

// ── Image modal ───────────────────────────────────────────────────────────
function openImgModal(id) {
  editingProductId = id;
  const p = products.find(x => x.id === id);
  document.getElementById('imgModal-name').textContent = p.name;
  document.getElementById('img-url-input').value = p.customImgUrl || (p.driveId ? `https://drive.google.com/file/d/${p.driveId}/view` : '');
  document.getElementById('imgModal').classList.add('open');
}

function saveImage() {
  const p = products.find(x => x.id === editingProductId);
  if (!p) return;
  const url = document.getElementById('img-url-input').value.trim();
  p.customImgUrl = url ? driveUrlToImg(url) : null;
  save();
  closeModal('imgModal');
  applyFilters();
  toast('Image updated!');
}

// ── Color modal ───────────────────────────────────────────────────────────
function openColorModal(id) {
  editingProductId = id;
  const p = products.find(x => x.id === id);
  document.getElementById('colorModal-name').textContent = p.name;
  document.getElementById('color-name-input').value = '';
  selectedColorHex = '#ff9900';
  document.getElementById('color-hex-input').value = selectedColorHex;

  const presets = document.getElementById('colorPresets');
  presets.innerHTML = COLOR_PRESETS.map(c =>
    `<div class="color-preset" style="background:${c.hex}" title="${c.name}"
      onclick="selectPreset('${c.hex}','${c.name}',this)"></div>`
  ).join('');

  document.getElementById('colorModal').classList.add('open');
}

function selectPreset(hex, name, el) {
  selectedColorHex = hex;
  document.getElementById('color-hex-input').value = hex;
  document.getElementById('color-name-input').value = name;
  document.querySelectorAll('.color-preset').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
}

function saveColor() {
  const p = products.find(x => x.id === editingProductId);
  if (!p) return;
  const name = document.getElementById('color-name-input').value.trim() || 'Color';
  const hex  = document.getElementById('color-hex-input').value || selectedColorHex;
  if (!p.colors) p.colors = [];
  p.colors.push({ name, hex });
  save();
  closeModal('colorModal');

  // Update color row in-place
  const row = document.getElementById(`colors-${p.id}`);
  if (row) {
    const colorsHtml = p.colors.map((c,ci) =>
      `<div class="color-tag">
        <div class="color-dot" style="background:${c.hex}"></div>
        ${c.name}
        <button class="color-remove" onclick="removeColor(${p.id},${ci})">×</button>
      </div>`
    ).join('');
    row.innerHTML = colorsHtml + `<button class="add-color-btn" onclick="openColorModal(${p.id})">+ Add Color</button>`;
  }
  toast('Color added!');
}

function removeColor(id, idx) {
  const p = products.find(x => x.id === id);
  if (!p || !p.colors) return;
  p.colors.splice(idx, 1);
  save();
  const row = document.getElementById(`colors-${p.id}`);
  if (row) {
    const colorsHtml = p.colors.map((c,ci) =>
      `<div class="color-tag">
        <div class="color-dot" style="background:${c.hex}"></div>
        ${c.name}
        <button class="color-remove" onclick="removeColor(${p.id},${ci})">×</button>
      </div>`
    ).join('');
    row.innerHTML = colorsHtml + `<button class="add-color-btn" onclick="openColorModal(${p.id})">+ Add Color</button>`;
  }
}

// ── Add product ───────────────────────────────────────────────────────────
function openAddProduct() { document.getElementById('addProductModal').classList.add('open'); }

function addProduct() {
  const name = document.getElementById('np-name').value.trim();
  if (!name) { alert('Please enter a product name.'); return; }
  const price = parseInt(document.getElementById('np-price').value) || null;
  const imgUrl = document.getElementById('np-img').value.trim();
  const converted = imgUrl ? driveUrlToImg(imgUrl) : null;

  products.push({
    id: nextId++,
    name, price,
    driveId: null,
    customImgUrl: converted,
    sizes: {'38':0,'40':0,'42':0,'44':0,'46':0,'Plus':0},
    colors: [],
  });
  save();
  document.getElementById('np-name').value = '';
  document.getElementById('np-price').value = '';
  document.getElementById('np-img').value = '';
  closeModal('addProductModal');
  applyFilters();
  toast('Product added!');
}

// ── Delete product ────────────────────────────────────────────────────────
function deleteProduct(id) {
  if (!confirm('Delete this product? This cannot be undone.')) return;
  products = products.filter(p => p.id !== id);
  save();
  applyFilters();
  toast('Product deleted.');
}

// ── Modal helpers ─────────────────────────────────────────────────────────
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); });
});

// ── Lightbox ──────────────────────────────────────────────────────────────
function openLightbox(src, name) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-name').textContent = name;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});

// ── Toast ─────────────────────────────────────────────────────────────────
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

// ── Export HTML (embed data into file) ───────────────────────────────────
function exportHTML() {
  toast('Preparing export…');
  setTimeout(() => {
    const dataStr = JSON.stringify({ products, nextId });
    const html = document.documentElement.outerHTML;
    // Replace the INITIAL_PRODUCTS const with saved data embedded as pre-loaded state
    const exported = html.replace(
      /\/\/ ── Init ─+[\s\S]*?function loadDefaults\(\) \{[\s\S]*?\}/,
      `// ── Init ────────────────────────────────────────────────────────────────────
function init() {
  // Embedded saved data
  const embedded = ${dataStr};
  products = embedded.products;
  nextId = embedded.nextId;
  renderAll();
}
function loadDefaults() { /* not used in exported version */ }`
    );

    const blob = new Blob([exported], {type: 'text/html'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'inventory_manager_exported.html';
    a.click();
    toast('✅ Exported! Share the downloaded file.');
  }, 100);
}

// ── Start ─────────────────────────────────────────────────────────────────
init();
