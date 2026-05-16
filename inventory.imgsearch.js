// ── Image Search (client-side, no AI) ─────────────────────────────────────

// HSL hue-wheel color definitions (hue in degrees 0-360)
// Each entry: hue range, min saturation, lightness range, name
// Ordered from most specific to least specific
const HSL_COLOR_MAP = [
  // Neutrals (detected by low saturation regardless of hue)
  { name: 'white',      neutral:true, minL:85, maxS:25 },
  { name: 'black',      neutral:true, maxL:18, maxS:40 },
  { name: 'grey',       neutral:true, minL:20, maxL:80, maxS:18 },
  // Colors by hue
  { name: 'red',        hMin:345, hMax:360, minS:40, minL:25, maxL:75 },
  { name: 'red',        hMin:0,   hMax:10,  minS:40, minL:25, maxL:75 },
  { name: 'rust',       hMin:10,  hMax:22,  minS:45, minL:25, maxL:55 },
  { name: 'orange',     hMin:18,  hMax:38,  minS:50, minL:40, maxL:80 },
  { name: 'gold',       hMin:38,  hMax:50,  minS:50, minL:35, maxL:65 },
  { name: 'yellow',     hMin:45,  hMax:65,  minS:50, minL:45, maxL:85 },
  { name: 'mehendi',    hMin:65,  hMax:95,  minS:30, minL:20, maxL:55 },
  { name: 'green',      hMin:90,  hMax:150, minS:35, minL:20, maxL:70 },
  { name: 'mint green', hMin:140, hMax:175, minS:30, minL:60, maxL:90 },
  { name: 'teal',       hMin:165, hMax:195, minS:35, minL:25, maxL:65 },
  { name: 'blue',       hMin:195, hMax:250, minS:35, minL:20, maxL:75 },
  { name: 'purple',     hMin:255, hMax:295, minS:30, minL:20, maxL:75 },
  { name: 'magenta',    hMin:295, hMax:330, minS:40, minL:25, maxL:80 },
  { name: 'rose pink',  hMin:325, hMax:355, minS:35, minL:55, maxL:85 },
  { name: 'pink',       hMin:310, hMax:355, minS:30, minL:65, maxL:92 },
  // Muted/earthy tones (low-mid saturation)
  { name: 'brown',      hMin:10,  hMax:35,  minS:20, maxS:60, minL:15, maxL:45 },
  { name: 'peach',      hMin:15,  hMax:38,  minS:40, minL:70, maxL:92 },
  { name: 'beige',      hMin:25,  hMax:50,  minS:15, maxS:45, minL:65, maxL:88 },
  { name: 'ivory',      hMin:40,  hMax:70,  minS:5,  maxS:30, minL:85, maxL:98 },
];

// Keywords that map color name aliases → search terms
const COLOR_ALIASES = {
  'rust':       ['rust','orange'],
  'rose pink':  ['rose','pink'],
  'mint green': ['mint','green'],
  'mehendi':    ['mehendi','green'],
  'orange':     ['orange','rust'],
  'magenta':    ['magenta','pink'],
  'teal':       ['teal','blue','green'],
  'gold':       ['gold','yellow'],
  'peach':      ['peach','pink','orange'],
  'ivory':      ['ivory','off white','white','cream'],
  'beige':      ['beige','cream'],
};

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s, l = (max+min)/2;
  if (max === min) { h = 0; s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d/(2-max-min) : d/(max+min);
    switch(max) {
      case r: h = ((g-b)/d + (g<b?6:0))/6; break;
      case g: h = ((b-r)/d + 2)/6; break;
      case b: h = ((r-g)/d + 4)/6; break;
    }
  }
  return [h*360, s*100, l*100];
}

function hslToColorName(h, s, l) {
  // Check neutrals first
  for (const c of HSL_COLOR_MAP) {
    if (!c.neutral) continue;
    if (c.name === 'white' && l >= (c.minL||0) && s <= (c.maxS||100)) return c.name;
    if (c.name === 'black' && l <= (c.maxL||100) && s <= (c.maxS||100)) return c.name;
    if (c.name === 'grey'  && l >= (c.minL||0) && l <= (c.maxL||100) && s <= (c.maxS||100)) return c.name;
  }
  // Check chromatic colors
  for (const c of HSL_COLOR_MAP) {
    if (c.neutral) continue;
    const hMatch = c.hMin <= c.hMax
      ? (h >= c.hMin && h <= c.hMax)
      : (h >= c.hMin || h <= c.hMax); // wraps around 360
    if (!hMatch) continue;
    if (s < (c.minS||0)) continue;
    if (c.maxS !== undefined && s > c.maxS) continue;
    if (l < (c.minL||0)) continue;
    if (l > (c.maxL||100)) continue;
    return c.name;
  }
  return null;
}

function openImageSearch() {
  document.getElementById('imgSearchPreview').style.display = 'none';
  document.getElementById('imgSearchResults').innerHTML = '';
  document.getElementById('imgSearchDrop').classList.remove('drag-over');
  // Show API key section only if no key saved yet
  document.getElementById('apiKeySection').style.display = getApiKey() ? 'none' : 'block';
  document.getElementById('imgSearchModal').classList.add('open');
}

function handleImgSearchDrop(e) {
  e.preventDefault();
  document.getElementById('imgSearchDrop').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) handleImgSearchFile(file);
}

function handleImgSearchFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const src = e.target.result;
    document.getElementById('imgSearchThumb').src = src;
    document.getElementById('imgSearchPreview').style.display = 'block';
    extractAndSearch(src);
  };
  reader.readAsDataURL(file);
}

function extractAndSearch(src) {
  // Strategy: if Gemini API key exists, use it ONLY for cheap text extraction
  // (read color/product keywords visible in the image). Fallback to pixel analysis.
  const apiKey = getApiKey();
  if (apiKey) {
    extractWithGeminiText(src, apiKey);
  } else {
    extractWithPixels(src);
  }
}

// ── Mode 1: Gemini text extraction (cheap — just reads visible text & garment color) ──
async function extractWithGeminiText(src, apiKey) {
  const swatchRow = document.getElementById('colorSwatchRow');
  swatchRow.innerHTML = `<span style="color:#888;font-size:11px">🔍 Reading image text…</span>`;

  const base64 = src.split(',')[1];
  const mimeType = src.match(/data:(.*?);/)?.[1] || 'image/jpeg';

  try {
    const resp = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + apiKey,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [
              { inline_data: { mime_type: mimeType, data: base64 } },
              { text: `The top portion of this image has text overlays (price, size, color labels). Ignore that text area and focus on the garment itself in the middle/lower part of the image. Extract ONLY:
1. All text visible in the image (price tags, labels, overlays — copy exactly)
2. The main garment color(s) you can see visually

Reply in this exact JSON format, nothing else:
{"text":"<all visible text here>","colors":["<color1>","<color2>"]}

Examples of colors: rose pink, pink, orange, rust, green, blue, purple, teal, red, yellow, grey, beige, ivory, white, brown, magenta, mint green, mehendi green` }
            ]
          }],
          generationConfig: { temperature: 0, maxOutputTokens: 200 }
        })
      }
    );

    const data = await resp.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Parse JSON response (strip markdown fences if present)
    let parsed = null;
    try {
      const clean = raw.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(clean);
    } catch { /* fall through */ }

    if (parsed) {
      // Build search terms from both visible text AND visual colors
      const allText = ((parsed.text || '') + ' ' + (parsed.colors || []).join(' ')).toLowerCase();
      const textKeywords = extractKeywordsFromText(allText);
      const visualColors = (parsed.colors || []).map(c => ({ name: c.toLowerCase().trim(), source: 'visual' }));

      // Combine: text keywords (highest priority) + visual colors
      const allDetected = [...visualColors];
      // Also add text-derived colors
      for (const kw of textKeywords) {
        if (!allDetected.find(d => d.name === kw)) {
          allDetected.push({ name: kw, source: 'text' });
        }
      }

      swatchRow.innerHTML = `
        <span style="font-size:11px;color:#555">
          📝 From image: <b>${allDetected.map(d=>d.name).slice(0,4).join(', ') || 'no keywords'}</b>
          <span style="color:#aaa;margin-left:6px">(via Gemini text read)</span>
        </span>`;

      const scored = products.map(p => ({p, score: scoreProductByKeywords(p, allDetected, allText)}))
        .filter(x => x.score > 0)
        .sort((a,b) => b.score - a.score)
        .slice(0, 12);

      renderImageSearchResults(scored, allDetected);
    } else {
      // JSON parse failed — fall back to pixel
      extractWithPixels(src);
    }
  } catch(err) {
    // API error — fall back to pixel
    extractWithPixels(src);
  }
}

// Extract color/style keywords from raw text string
function extractKeywordsFromText(text) {
  const colorKeywords = [
    'rose pink','mint green','off white','bottle green','mehendi green',
    'rust orange','light grey','ice grey','bridal red',
    'pink','red','orange','yellow','green','blue','purple','teal','magenta',
    'grey','gray','white','black','brown','beige','ivory','peach','rust',
    'gold','maroon','navy','cream','coral','lavender','lilac',
  ];
  const found = [];
  // Check multi-word first, then single-word
  const sorted = [...colorKeywords].sort((a,b) => b.split(' ').length - a.split(' ').length);
  for (const kw of sorted) {
    if (text.includes(kw) && !found.includes(kw)) found.push(kw);
  }
  return found;
}

// Score product using both detected color objects AND raw text from image
function scoreProductByKeywords(p, detectedColors, rawText) {
  const nameLower = p.name.toLowerCase();
  let score = 0;

  // 1. Direct name-match against raw text from image (highest signal)
  // e.g. if image text says "Kurtha Rose Pink" and product is "Kurtha - Rose Pink Set"
  const nameWords = nameLower.replace(/[^a-z\s]/g,' ').split(/\s+/).filter(w=>w.length>3);
  for (const w of nameWords) {
    if (rawText.includes(w)) score += 8;
  }

  // 2. Color match with aliases
  for (const dc of detectedColors) {
    const boost = dc.source === 'text' ? 1.2 : dc.source === 'visual' ? 1.0 : 0.7;
    const terms = [dc.name, ...(COLOR_ALIASES[dc.name] || [])];
    dc.name.split(' ').forEach(w => { if (w.length > 2 && !terms.includes(w)) terms.push(w); });

    for (const term of terms) {
      if (nameLower.includes(term)) {
        const pts = term.includes(' ') ? 50 : 30;
        score += Math.round(pts * boost);
        break;
      }
    }
  }

  if (getImgUrl(p)) score += 3;
  if (stockStatus(p) === 'in') score += 2;
  return score;
}

// ── Mode 2: Pure pixel analysis (no API needed) ───────────────────────────
function extractWithPixels(src) {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    const W = 120, H = 120;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, W, H);

    const hueVotes = new Array(36).fill(0);
    const colorPixels = [];
    const allData = ctx.getImageData(0, 0, W, H).data;

    for (let py=0; py<H; py++) {
      for (let px=0; px<W; px++) {
        const i = (py*W+px)*4;
        const r=allData[i], g=allData[i+1], b=allData[i+2];
        const [h,s,l] = rgbToHsl(r,g,b);
        if (l > 85 || l < 12) continue;
        if (s < 18) continue;
        const cx = px/W, cy = py/H;
        // Skip top 30% (text overlays). Weight center band 25-85% 3x, edges 1x.
        if (cy < 0.30) continue;
        const weight = (cx>0.15 && cx<0.85 && cy>0.30 && cy<0.85) ? 3 : 1;
        const bucket = Math.floor(h/10) % 36;
        hueVotes[bucket] += weight;
        colorPixels.push({r,g,b,h,s,l,weight});
      }
    }

    let detectedColors = [];
    let domR=180, domG=120, domB=80;

    if (colorPixels.length > 10) {
      let maxVotes=0, winBucket=0;
      hueVotes.forEach((v,i) => { if(v>maxVotes){maxVotes=v;winBucket=i;} });

      let rS=0,gS=0,bS=0,cnt=0,sS=0,lS=0;
      for (const px of colorPixels) {
        const diff = Math.min(Math.abs(px.h-(winBucket*10+5)), 360-Math.abs(px.h-(winBucket*10+5)));
        if (diff < 25) { rS+=px.r*px.weight; gS+=px.g*px.weight; bS+=px.b*px.weight; sS+=px.s*px.weight; lS+=px.l*px.weight; cnt+=px.weight; }
      }
      if (cnt > 0) {
        domR=Math.round(rS/cnt); domG=Math.round(gS/cnt); domB=Math.round(bS/cnt);
        const primary = hslToColorName(winBucket*10+5, sS/cnt, lS/cnt);
        if (primary) detectedColors.push({ name: primary, source: 'dominant' });

        let max2=0, win2=0;
        hueVotes.forEach((v,i) => {
          if (i===winBucket) return;
          const diff = Math.min(Math.abs(i-winBucket), 36-Math.abs(i-winBucket));
          if (diff > 3 && v > max2) { max2=v; win2=i; }
        });
        if (max2 > maxVotes*0.3) {
          let r2=0,g2=0,b2=0,s2=0,l2=0,c2=0;
          for (const px of colorPixels) {
            const diff = Math.min(Math.abs(px.h-(win2*10+5)), 360-Math.abs(px.h-(win2*10+5)));
            if (diff < 25) { r2+=px.r*px.weight; g2+=px.g*px.weight; b2+=px.b*px.weight; s2+=px.s*px.weight; l2+=px.l*px.weight; c2+=px.weight; }
          }
          if (c2>0) {
            const sec = hslToColorName(win2*10+5, s2/c2, l2/c2);
            if (sec && sec !== detectedColors[0]?.name) detectedColors.push({ name: sec, source: 'secondary' });
          }
        }
      }
    }

    if (detectedColors.length === 0) {
      const [fh,fs,fl] = rgbToHsl(domR,domG,domB);
      const fb = hslToColorName(fh,fs,fl);
      detectedColors.push({ name: fb || 'unknown', source: 'dominant' });
    }

    const swatchRow = document.getElementById('colorSwatchRow');
    swatchRow.innerHTML = `
      <div class="extracted-swatch" style="background:rgb(${domR},${domG},${domB})"></div>
      <span>Detected (pixel): <b>${detectedColors.map(c=>c.name).join(', ')}</b>
      <span style="color:#aaa;font-size:10px;margin-left:4px">— add Gemini key for text-based matching</span></span>
    `;

    const scored = products.map(p => ({p, score: scoreProduct(p, detectedColors)}))
      .filter(x => x.score > 0)
      .sort((a,b) => b.score - a.score)
      .slice(0, 12);

    renderImageSearchResults(scored, detectedColors);
  };
  img.src = src;
}

function matchColors(domR, domG, domB) {
  // Legacy wrapper — now unused but kept for safety
  const [h,s,l] = rgbToHsl(domR,domG,domB);
  const name = hslToColorName(h,s,l);
  return name ? [{ name, source:'dominant' }] : [];
}

function scoreProduct(p, detectedColors) {
  const nameLower = p.name.toLowerCase();
  let score = 0;

  for (const dc of detectedColors) {
    const sourceBonus = dc.source === 'dominant' ? 1.0 : 0.6;

    // Build search terms: the color name itself + any aliases
    const terms = [dc.name, ...(COLOR_ALIASES[dc.name] || [])];
    // Also add individual words of multi-word color names
    dc.name.split(' ').forEach(w => { if (!terms.includes(w)) terms.push(w); });

    let matched = false;
    for (const term of terms) {
      if (nameLower.includes(term)) {
        // Exact multi-word match scores highest
        const isMultiWord = term.includes(' ') || dc.name.includes(' ');
        const pts = isMultiWord ? 50 : 30;
        score += Math.round(pts * sourceBonus);
        matched = true;
        break;
      }
    }
  }

  // Bonus: has a product image (user can visually compare)
  if (getImgUrl(p)) score += 4;
  // Small stock bonus so in-stock items surface slightly higher on ties
  if (stockStatus(p) === 'in') score += 2;

  return score;
}

function renderImageSearchResults(scored, detectedColors) {
  const el = document.getElementById('imgSearchResults');

  if (scored.length === 0) {
    el.innerHTML = `<p style="text-align:center;color:#aaa;font-size:13px;margin-top:12px">
      No close color matches found. Try a clearer photo with the garment filling most of the frame.
    </p>`;
    return;
  }

  const colorLabel = detectedColors.slice(0,2).map(c=>c.name).join(', ') || 'unknown';
  el.innerHTML = `
    <div style="font-size:11px;color:#888;margin-bottom:8px;letter-spacing:0.3px">
      BEST MATCHES for detected color: <b style="color:#111">${colorLabel}</b>
      — sorted by relevance. Click to highlight in inventory.
    </div>
    <div class="img-result-list">
      ${scored.map(({p, score}) => {
        const imgUrl = getImgUrl(p) || '';
        const thumb = imgUrl ? `<img class="img-result-thumb" src="${imgUrl}" alt="" onerror="this.style.background='#eee'">` 
                             : `<div class="img-result-thumb" style="display:flex;align-items:center;justify-content:center;font-size:18px">📷</div>`;
        const total = totalStock(p);
        const status = stockStatus(p);
        const statusText = status==='in'?`${total} in stock`:status==='low'?`⚠ Low: ${total}`:'Out of stock';
        const scoreClass = score >= 40 ? 'score-high' : score >= 15 ? 'score-med' : 'score-low';
        const scoreLabel = score >= 40 ? '★ Strong' : score >= 15 ? '~ Good' : '· Weak';
        return `<div class="img-result-item" onclick="highlightProduct(${p.id})">
          ${thumb}
          <div class="img-result-info">
            <div class="img-result-name">${p.name}</div>
            <div class="img-result-sub">Rs.${p.price?p.price.toLocaleString('en-IN'):'—'} · ${statusText}</div>
          </div>
          <div class="img-result-score ${scoreClass}">${scoreLabel}</div>
        </div>`;
      }).join('')}
    </div>
  `;
}

function highlightProduct(id) {
  closeModal('imgSearchModal');
  // Clear filters so product is visible
  currentFilter = 'all';
  currentSizeFilter = 'all';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.filter-btn[onclick*="all"]')?.classList.add('active');
  document.querySelectorAll('.size-filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.size-filter-btn[data-size="all"]')?.classList.add('active');
  document.getElementById('searchInput').value = '';
  applyFilters();

  // Scroll to and flash the card
  setTimeout(() => {
    const card = document.querySelector(`[data-id="${id}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.outline = '3px solid #111';
      card.style.outlineOffset = '3px';
      setTimeout(() => { card.style.outline = ''; card.style.outlineOffset = ''; }, 2500);
    }
  }, 150);
}

// ── API Key (used by Photo Search) ───────────────────────────────────────
function saveApiKey() {
  const key = document.getElementById('apiKeyInput').value.trim();
  if (!key) { alert('Please enter your Gemini API key'); return; }
  localStorage.setItem('gemini_api_key', key);
  document.getElementById('apiKeySection').style.display = 'none';
  toast('API key saved! Photo Search will now use text detection.');
}

function getApiKey() { return localStorage.getItem('gemini_api_key') || ''; }
