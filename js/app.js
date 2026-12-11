(() => {
  'use strict';

  // =====================================================================
  //  Data
  // =====================================================================
  const KEY = 'macro-tracker-v1';
  const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
  const MEAL_EMOJI = { Breakfast: '🍳', Lunch: '🥗', Dinner: '🍽️', Snacks: '🍎' };
  const ic = window.ic;
  const MEAL_STYLE = { Breakfast: ['sunrise', 'var(--orange)'], Lunch: ['sun', 'var(--yellow)'], Dinner: ['moon', 'var(--indigo)'], Snacks: ['cookie', 'var(--pink)'] };
  const mealIcon = (m, cls = '') => `<span class="itile ${cls}" style="--c:${MEAL_STYLE[m][1]}">${ic(MEAL_STYLE[m][0])}</span>`;
  const itile = (name, color, cls = '') => `<span class="itile ${cls}" style="--c:${color}">${ic(name)}</span>`;
  const CHEV = `<span class="chev">${ic('chevron-right')}</span>`;
  const RECIPE_EMOJIS = ['🍲', '🥣', '🍗', '🥩', '🌯', '🍝', '🍚', '🥗', '🍳', '🧱', '🍫', '🥞', '🍔', '🍕', '🥤', '🍪'];
  const DB = window.FOOD_DB || [];
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const dbFind = n => DB.find(d => d.n === n);
  const CAT_EMOJI = { 'Meat & fish': '🍗', 'Dairy & eggs': '🥚', 'Protein & supplements': '💪', 'Bread, grains & pasta': '🍞',
    'Prepared meals': '🍲', 'Israeli & Middle Eastern': '🧆', 'Fruit': '🍎', 'Vegetables': '🥦', 'Legumes': '🫘', 'Nuts & seeds': '🌰',
    'Snacks & sweets': '🍫', 'Drinks': '🥤', 'Sauces & oils': '🫙', 'Baking & sweeteners': '🍯', 'Spices & extras': '🧂' };
  const CAT_STYLE = { 'Meat & fish': ['drumstick', 'var(--red)'], 'Dairy & eggs': ['milk', 'var(--blue)'], 'Protein & supplements': ['dumbbell', 'var(--purple)'],
    'Bread, grains & pasta': ['croissant', 'var(--brown)'], 'Prepared meals': ['cooking-pot', 'var(--teal)'], 'Israeli & Middle Eastern': ['utensils-crossed', 'var(--indigo)'],
    'Fruit': ['apple', 'var(--pink)'], 'Vegetables': ['carrot', 'var(--green)'], 'Legumes': ['bean', 'var(--brown)'], 'Nuts & seeds': ['nut', 'var(--orange)'],
    'Snacks & sweets': ['candy', 'var(--pink)'], 'Drinks': ['cup-soda', 'var(--cyan)'], 'Sauces & oils': ['flask-conical', 'var(--yellow)'],
    'Baking & sweeteners': ['cake-slice', 'var(--purple)'], 'Spices & extras': ['leaf', 'var(--mint)'] };
  const catIcon = (c, cls = '') => itile((CAT_STYLE[c] || ['utensils'])[0], (CAT_STYLE[c] || [0, 'var(--blue)'])[1], cls);
  const CATS = Object.keys(CAT_EMOJI).filter(c => DB.some(d => d.cat === c));
  const dbMatch = (d, ql) => d.n.toLowerCase().includes(ql) || d.a.some(a => a.includes(ql));

  function dbIngredient(name, grams) {
    const d = dbFind(name);
    return { name: d.n, e: d.e, mode: 'g', amt: grams, base: { k: d.k, p: d.p, c: d.c, f: d.f } };
  }

  function presetRecipes() {
    return [
      { id: uid(), name: 'Protein Brick', e: '🧱', servings: 2, source: '', notes: 'Blend everything, pour into a loaf pan, bake 35 min at 180°C. Cool, then cut in half.',
        items: [dbIngredient('Rolled oats', 100), dbIngredient('Whey protein', 60), dbIngredient('Egg whites', 300), dbIngredient('Greek yogurt 0%', 200),
          dbIngredient('Banana', 100), dbIngredient('Cocoa powder', 15), dbIngredient('Baking powder / soda', 4)] },
      { id: uid(), name: 'Protein Oats', e: '🥣', servings: 1, source: '', notes: 'Cook the oats in the milk, stir in the whey off the heat, top with banana.',
        items: [dbIngredient('Rolled oats', 60), dbIngredient('Whey protein', 30), dbIngredient('Milk 2%', 200), dbIngredient('Banana', 118), dbIngredient('Peanut butter powder', 13)] },
      { id: uid(), name: 'Chicken Rice Bowl', e: '🍗', servings: 1, source: '', notes: '',
        items: [dbIngredient('Chicken breast (cooked)', 150), dbIngredient('White rice (cooked)', 200), dbIngredient('Broccoli', 100),
          dbIngredient('Olive oil', 5), dbIngredient('Soy sauce', 10)] },
    ];
  }

  const DEFAULT_FOODS = [
    { name: 'Chicken breast, cooked', e: '🍗', unit: '100g', kcal: 165, p: 31, c: 0, f: 3.6 },
    { name: 'Egg (large)', e: '🥚', unit: 'serving', label: '1 egg', kcal: 72, p: 6.3, c: 0.4, f: 4.8 },
    { name: 'Cottage cheese 5%', e: '🧀', unit: '100g', kcal: 100, p: 11, c: 2.5, f: 5 },
    { name: 'Greek yogurt 0%', e: '🥛', unit: '100g', kcal: 59, p: 10, c: 3.6, f: 0.4 },
    { name: 'Whey protein', e: '💪', unit: 'serving', label: '1 scoop (30 g)', kcal: 120, p: 24, c: 3, f: 1.5 },
    { name: 'Tuna in water', e: '🐟', unit: '100g', kcal: 116, p: 26, c: 0, f: 1 },
    { name: 'White rice, cooked', e: '🍚', unit: '100g', kcal: 130, p: 2.7, c: 28, f: 0.3 },
    { name: 'Banana (medium)', e: '🍌', unit: 'serving', label: '1 banana', kcal: 105, p: 1.3, c: 27, f: 0.4 },
  ];

  function freshState() {
    return {
      v: 2,
      goals: { kcal: 2200, p: 140, c: 230, f: 65, w: 8 },
      foods: DEFAULT_FOODS.map(f => ({ id: uid(), ...f })),
      recipes: presetRecipes(),
      days: {},
      weights: {},
      celebrated: {},
      notes: [],
    };
  }

  function guessEmoji(name) {
    const low = (name || '').toLowerCase();
    let best = null;
    for (const d of DB) for (const a of d.a) if (low.includes(a) && (!best || a.length > best.len)) best = { e: d.e, len: a.length };
    return best ? best.e : '🍽️';
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return freshState();
      return migrate(JSON.parse(raw));
    } catch (e) { return freshState(); }
  }
  function migrate(s) {
    const base = freshState();
    const out = {
      v: 2,
      goals: { ...base.goals, ...(s.goals || {}) },
      foods: s.foods || base.foods,
      recipes: s.recipes || base.recipes,
      days: s.days || {},
      weights: s.weights || {},
      celebrated: s.celebrated || {},
      notes: s.notes || [],
      theme: s.theme || 'system',
      calc: s.calc,
    };
    out.foods.forEach(f => { if (!f.e) f.e = guessEmoji(f.name); if (!f.id) f.id = uid(); });
    Object.values(out.days).forEach(d => (d.entries || []).forEach(e => { if (!e.e) e.e = guessEmoji(e.name); }));
    return out;
  }

  let state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { toast('Could not save on this device'); }
  }

  // =====================================================================
  //  Helpers
  // =====================================================================
  const $ = s => document.querySelector(s);
  const r1 = n => Math.round((n || 0) * 10) / 10;
  const r0 = n => Math.round(n || 0);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayKey = () => dkey(new Date());
  const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); };
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : NaN; };
  const vibrate = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* not supported */ } };
  let current = todayKey();

  function dayLabel(k) {
    if (k === todayKey()) return 'Today';
    if (k === addDays(todayKey(), -1)) return 'Yesterday';
    if (k === addDays(todayKey(), 1)) return 'Tomorrow';
    return parseKey(k).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  }
  function day(k) { return state.days[k] || (state.days[k] = { entries: [] }); }
  function totals(entries) {
    return entries.reduce((t, e) => ({ kcal: t.kcal + e.kcal, p: t.p + e.p, c: t.c + e.c, f: t.f + e.f }), { kcal: 0, p: 0, c: 0, f: 0 });
  }
  function hue(name) { let h = 0; for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
  function tile(item, size = '') {
    const img = item.img ? `<img src="${esc(item.img)}" alt="" loading="lazy" onerror="this.remove()">` : '';
    return `<span class="tile ${size}" style="--h:${hue(item.name)}">${esc(item.e || '🍽️')}${img}</span>`;
  }
  function pills(m) {
    return `<div class="macro-pills"><span class="pill k">${r0(m.kcal)} kcal</span><span class="pill p">${r1(m.p)}P</span><span class="pill c">${r1(m.c)}C</span><span class="pill f">${r1(m.f)}F</span></div>`;
  }
  function foodSub(f) {
    const per = f.unit === '100g' ? 'per 100 g' : (f.label || 'per serving');
    return `${r0(f.kcal)} kcal · ${r1(f.p)}P ${r1(f.c)}C ${r1(f.f)}F · ${esc(per)}`;
  }
  let toastT;
  function toast(msg, action) {
    const t = $('#toast');
    t.classList.toggle('act', !!action);
    if (action) {
      t.innerHTML = `<span>${esc(msg)}</span><button>${esc(action.label)}</button>`;
      t.querySelector('button').onclick = () => { t.classList.remove('show'); action.fn(); };
    } else t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), action ? 4500 : 2200);
  }
  // remove an entry with a chance to undo
  function removeEntry(k, id) {
    const d = day(k), idx = d.entries.findIndex(x => x.id === id);
    if (idx < 0) return;
    const [gone] = d.entries.splice(idx, 1);
    save(); renderToday();
    toast(`Removed ${gone.name}`, { label: 'Undo', fn: () => { day(k).entries.splice(idx, 0, gone); save(); renderToday(); } });
  }
  function animateNumber(el, to) {
    const from = el._v == null ? 0 : el._v;
    el._v = to;
    const start = performance.now(), dur = 650;
    const step = now => {
      const t = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // confetti burst
  function confetti() {
    const cv = $('#confetti'), ctx = cv.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const colors = ['#3ddc97', '#5aa9ff', '#ffb547', '#ff6b8a', '#22b8cf', '#ffffff'];
    const parts = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
      s: 5 + Math.random() * 6, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4, c: colors[(Math.random() * colors.length) | 0],
    }));
    const start = performance.now();
    const frame = now => {
      const t = now - start;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - t / 2200);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      }
      if (t < 2200) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    requestAnimationFrame(frame);
  }

  // =====================================================================
  //  Recipe math
  // =====================================================================
  function itemMacros(it) {
    if (it.unmatched || !it.base) return { kcal: 0, p: 0, c: 0, f: 0 };
    const k = it.mode === 'g' ? (it.amt || 0) / 100 : (it.amt || 0);
    return { kcal: it.base.k * k, p: it.base.p * k, c: it.base.c * k, f: it.base.f * k };
  }
  function recipeTotals(r) {
    return r.items.reduce((t, it) => { const m = itemMacros(it); return { kcal: t.kcal + m.kcal, p: t.p + m.p, c: t.c + m.c, f: t.f + m.f }; }, { kcal: 0, p: 0, c: 0, f: 0 });
  }
  function perServing(r) {
    const t = recipeTotals(r), s = Math.max(r.servings || 1, 0.25);
    return { kcal: t.kcal / s, p: t.p / s, c: t.c / s, f: t.f / s };
  }
  function recipeAsFood(r) {
    if (r.cookedG > 0) {
      // the finished dish was weighed: log it by grams, with "1 serving" as a shortcut
      const t = recipeTotals(r), k = 100 / r.cookedG;
      return { src: 'recipe', id: r.id, name: r.name, e: r.e, img: r.img, unit: '100g', servingG: r.cookedG / Math.max(r.servings || 1, 1),
        kcal: t.kcal * k, p: t.p * k, c: t.c * k, f: t.f * k };
    }
    const m = perServing(r);
    return { src: 'recipe', id: r.id, name: r.name, e: r.e, img: r.img, unit: 'serving', label: '1 serving', kcal: m.kcal, p: m.p, c: m.c, f: m.f };
  }
  function itemFromPick(food, res) {
    if (food.unit === '100g') return { name: food.name, e: food.e, img: food.img, mode: 'g', amt: res.qty, base: { k: food.kcal, p: food.p, c: food.c, f: food.f } };
    return { name: food.name, e: food.e, img: food.img, mode: 'x', amt: res.qty, label: food.label, base: { k: food.kcal, p: food.p, c: food.c, f: food.f } };
  }
  function itemFromParsed(pi) {
    if (!pi.matched) return { unmatched: true, name: pi.name, raw: pi.raw, e: '❓' };
    if (pi.per100) return { name: pi.name, e: pi.e, mode: 'g', amt: r0(pi.grams), base: { ...pi.per100 }, guess: pi.guess };
    if (pi.grams > 0) { const k = pi.grams / 100; return { name: pi.name, e: pi.e, mode: 'g', amt: r0(pi.grams), base: { k: pi.kcal / k, p: pi.p / k, c: pi.c / k, f: pi.f / k }, guess: pi.guess }; }
    const q = pi.qty || 1;
    return { name: pi.name, e: pi.e, mode: 'x', amt: q, base: { k: pi.kcal / q, p: pi.p / q, c: pi.c / q, f: pi.f / q }, guess: pi.guess };
  }

  // =====================================================================
  //  Food sources: built-in, mine, Open Food Facts
  // =====================================================================
  function fromDb(d) {
    return { src: 'db', cat: d.cat, name: d.n, e: d.e, unit: '100g', kcal: d.k, p: d.p, c: d.c, f: d.f, pc: d.pc, cup: d.cup, tbsp: d.tbsp, scoop: d.scoop, free: d.free };
  }
  function fromMine(f) { return { ...f, src: 'mine' }; }

  const HEB = /[֐-׿]/;
  const BRANDS_EN = { 'תנובה': 'Tnuva', 'שטראוס': 'Strauss', 'אסם': 'Osem', 'עלית': 'Elite', 'טרה': 'Tara', 'יטבתה': 'Yotvata',
    'תלמה': 'Telma', 'זוגלובק': 'Zoglowek', 'סוגת': 'Sugat', 'ויסוצקי': 'Wissotzky', 'גד': 'Gad', 'שופרסל': 'Shufersal',
    'רמי לוי': 'Rami Levy', 'נסטלה': 'Nestle', 'דנונה': 'Danone', 'מולר': 'Muller', 'יוטבתה': 'Yotvata', 'מעדנות': 'Maadanot',
    'עוף טוב': 'Of Tov', 'מאמא עוף': 'Mama Of', 'אחלה': 'Achla', 'פרי ניר': 'Pri Nir', 'הנמל': 'HaNamal', 'וילי פוד': 'Willi-Food',
    'קוקה קולה': 'Coca-Cola', 'פריגת': 'Prigat', 'ברמן': 'Berman', 'אנג\'ל': 'Angel', 'שקדיה': 'Shkedia', 'מן': 'Man' };
  const prettyTag = t => t.replace(/^en:/, '').replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase());

  function offToFood(p, code) {
    if (!p) return null;
    const n = p.nutriments || {};
    let k = num(n['energy-kcal_100g']);
    if (!(k >= 0)) { const kj = num(n['energy_100g']); if (kj >= 0) k = kj / 4.184; }
    if (!(k >= 0)) return null;
    const rawBrand = (p.brands || '').split(',')[0].trim();
    const brand = BRANDS_EN[rawBrand] || rawBrand;
    const local = p.product_name || p.product_name_he || '';
    let en = p.product_name_en || p.generic_name_en || (!HEB.test(local) ? local : '');
    if (!en) {
      // no English name: use the most specific English category, e.g. "Cottage cheeses"
      const cat = (p.categories_tags || []).filter(t => t.startsWith('en:')).pop();
      if (cat) en = prettyTag(cat);
    }
    const nameCore = en || local || 'Unknown product';
    const name = [nameCore, brand && !HEB.test(brand) ? brand : ''].filter(Boolean).join(' · ');
    return {
      src: 'off', name, orig: HEB.test(local) ? [local, rawBrand].filter(Boolean).join(' · ') : null,
      e: guessEmoji(local + ' ' + nameCore), img: p.image_front_small_url || null, unit: '100g',
      kcal: k, p: num(n.proteins_100g) || 0, c: num(n.carbohydrates_100g) || 0, f: num(n.fat_100g) || 0,
      servingG: num(p.serving_quantity) > 0 ? num(p.serving_quantity) : null, barcode: code || p.code || null,
    };
  }
  const OFF_FIELDS = 'code,product_name,product_name_en,product_name_he,generic_name_en,brands,categories_tags,nutriments,image_front_small_url,serving_quantity';
  async function offSearch(q) {
    const base = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&fields=${OFF_FIELDS}`;
    const get = url => fetch(url).then(r => { if (!r.ok) throw new Error('search failed'); return r.json(); }).then(j => j.products || []);
    // products sold in Israel first, then the rest of the world
    const [il, world] = await Promise.allSettled([
      get(base + '&page_size=20&tagtype_0=countries&tag_contains_0=contains&tag_0=israel'),
      get(base + '&page_size=24'),
    ]);
    if (il.status === 'rejected' && world.status === 'rejected') throw new Error('search failed');
    const seen = new Set(), out = [];
    for (const p of [...(il.value || []), ...(world.value || [])]) {
      const key = p.code || p.product_name;
      if (seen.has(key)) continue;
      seen.add(key);
      const f = offToFood(p); if (f) out.push(f);
    }
    return out.slice(0, 36);
  }
  async function offBarcode(code) {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_FIELDS}`);
    if (!r.ok && r.status !== 404) throw new Error('lookup failed');
    const j = await r.json();
    if (j.status !== 1) return null;
    const f = offToFood(j.product, code);
    if (f) return f;
    // the product is listed but has no nutrition numbers
    const pn = j.product && (j.product.product_name_en || j.product.product_name || '');
    return { missing: true, name: [pn, (j.product && j.product.brands || '').split(',')[0]].filter(Boolean).join(' · ') };
  }

  // save a picked built-in / online food into My foods so it shows up next time
  function upsertFood(food) {
    if (food.src === 'mine') {
      const f = state.foods.find(x => x.id === food.id);
      if (f) { f.lastUsed = Date.now(); return f; }
    }
    if (food.src === 'recipe') return null;
    let f = state.foods.find(x => (food.barcode && x.barcode === food.barcode) || x.name.toLowerCase() === food.name.toLowerCase());
    if (!f) {
      f = { id: uid(), name: food.name, e: food.e, img: food.img || undefined, unit: food.unit, label: food.label,
        kcal: food.kcal, p: food.p, c: food.c, f: food.f, pc: food.pc, cup: food.cup, tbsp: food.tbsp, scoop: food.scoop,
        servingG: food.servingG, barcode: food.barcode || undefined };
      state.foods.push(f);
    }
    f.lastUsed = Date.now();
    return f;
  }

  // =====================================================================
  //  Bottom sheet with a back stack
  // =====================================================================
  const Sheet = {
    stack: [], _cleanup: null,
    open(title, render) { this.cleanup(); this.stack = [{ title, render }]; $('#sheet').classList.add('open'); $('#backdrop').classList.add('open'); this.draw(); },
    push(title, render) { this.cleanup(); this.stack.push({ title, render }); this.draw(); },
    back(n = 1) { this.cleanup(); for (let i = 0; i < n && this.stack.length > 1; i++) this.stack.pop(); this.draw(); },
    replace(title, render) { this.cleanup(); this.stack[this.stack.length - 1] = { title, render }; this.draw(); },
    draw() {
      const top = this.stack[this.stack.length - 1];
      $('#sheetTitle').textContent = top.title;
      $('#sheetBack').style.visibility = this.stack.length > 1 ? 'visible' : 'hidden';
      const body = $('#sheetBody');
      body.innerHTML = '<div class="pane"></div>';
      body.scrollTop = 0;
      this._cleanup = top.render(body.firstChild) || null;
    },
    cleanup() { if (this._cleanup) { try { this._cleanup(); } catch (e) { /* ignore */ } this._cleanup = null; } },
    close() { this.cleanup(); this.stack = []; $('#sheet').classList.remove('open'); $('#backdrop').classList.remove('open'); },
    isOpen() { return this.stack.length > 0; },
  };
  $('#sheetClose').onclick = () => Sheet.close();
  $('#sheetBack').onclick = () => Sheet.back();
  $('#backdrop').onclick = () => Sheet.close();

  // =====================================================================
  //  TODAY
  // =====================================================================
  function streakCount() {
    let k = todayKey(), n = 0;
    if (!(state.days[k] && state.days[k].entries.length)) k = addDays(k, -1);
    while (state.days[k] && state.days[k].entries.length) { n++; k = addDays(k, -1); }
    return n;
  }

  let lastRendered = { day: null, ids: new Set() };
  function renderToday() {
    $('#hello').textContent = parseKey(current).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    $('#dateLabel').textContent = dayLabel(current);
    const st = streakCount();
    $('#streak').lastElementChild.textContent = st;
    $('#streak').classList.toggle('cold', st === 0);
    $('#streak').title = `${st} day logging streak`;

    const entries = (state.days[current] || { entries: [] }).entries;
    const t = totals(entries), g = state.goals;
    const left = g.kcal - t.kcal;
    animateNumber($('#kcalLeft'), r0(Math.abs(left)));
    $('#kcalEyebrow').textContent = left >= 0 ? 'Calories left' : 'Calories over';
    $('#kcalLeft').classList.toggle('over', left < 0);
    $('#kcalLeftLabel').textContent = `${r0(t.kcal).toLocaleString()} eaten · goal ${Number(g.kcal).toLocaleString()}`;

    // Apple-Fitness-style rings: calories outside, then protein, carbs, fat
    const rings = [
      [t.kcal / (g.kcal || 1), left < 0 ? 'var(--red)' : 'var(--kcal)'],
      [t.p / (g.p || 1), 'var(--p)'], [t.c / (g.c || 1), 'var(--c)'], [t.f / (g.f || 1), 'var(--f)'],
    ];
    const svg = $('#rings');
    if (!svg.childElementCount) {
      svg.innerHTML = rings.map((_, idx) => {
        const r = 58 - idx * 13.5;
        return `<circle class="trk" cx="66" cy="66" r="${r}" fill="none" stroke-width="11"/>
          <circle class="arc" cx="66" cy="66" r="${r}" fill="none" stroke-width="11" stroke-linecap="round" transform="rotate(-90 66 66)"
            stroke-dasharray="${(2 * Math.PI * r).toFixed(2)}" stroke-dashoffset="${(2 * Math.PI * r).toFixed(2)}"/>`;
      }).join('');
    }
    const trks = svg.querySelectorAll('.trk'), arcs = svg.querySelectorAll('.arc');
    rings.forEach(([pct, col], idx) => {
      const C = 2 * Math.PI * (58 - idx * 13.5), v = Math.max(0, Math.min(pct, 1));
      trks[idx].style.stroke = col; arcs[idx].style.stroke = col;
      arcs[idx].style.opacity = pct > 0.005 ? '1' : '0';
      requestAnimationFrame(() => { arcs[idx].style.strokeDashoffset = (C * (1 - v)).toFixed(2); });
    });

    const rows = [['Protein', 'p', 'var(--p)'], ['Carbs', 'c', 'var(--c)'], ['Fat', 'f', 'var(--f)']];
    $('#macroBars').innerHTML = rows.map(([name, k, col]) => {
      const done = name === 'Protein' && t.p >= g.p && g.p > 0;
      const over = name !== 'Protein' && t[k] > g[k] * 1.05;
      return `<div class="lg-item"><div class="lt"><i style="background:${col}"></i>${name}${done ? ` <span class="done-badge" style="margin-left:auto;display:grid">${ic('circle-check', 'sm')}</span>` : ''}</div>
        <div class="lv ${over ? 'over' : ''}">${r0(t[k])}<small> / ${g[k]} g</small></div>
        <div class="lbar"><i data-w="${Math.min((t[k] / (g[k] || 1)) * 100, 100)}" style="background:${col}"></i></div></div>`;
    }).join('');
    requestAnimationFrame(() => document.querySelectorAll('#macroBars .lbar i').forEach(i => { i.style.width = i.dataset.w + '%'; }));

    renderWeek();

    const isNewDay = lastRendered.day !== current;
    $('#meals').innerHTML = MEALS.map(m => {
      const es = entries.filter(e => e.meal === m);
      const mt = totals(es);
      const yest = (state.days[addDays(current, -1)] || { entries: [] }).entries.filter(e => e.meal === m);
      const copy = !es.length && yest.length ? `<button class="copybtn" data-copy="${m}">${ic('copy', 'sm')}Copy yesterday's ${m.toLowerCase()} · ${r0(totals(yest).kcal)} kcal</button>` : '';
      const list = es.length ? es.map(e => `
        <div class="entry ${!isNewDay && !lastRendered.ids.has(e.id) ? 'new' : ''}" data-entry="${e.id}">
          <div class="left">${tile(e)}<div style="min-width:0"><div class="name">${esc(e.name)}</div>
            <div class="sub">${esc(e.amount)} · ${r1(e.p)}P ${r1(e.c)}C ${r1(e.f)}F</div></div></div>
          <div style="display:flex;align-items:center;gap:2px"><span class="kc">${r0(e.kcal)}</span>
            <button class="del" data-del="${e.id}" aria-label="Remove">${ic('x')}</button></div>
        </div>`).join('') : copy;
      return `<div class="card">
        <div class="meal-head"><div>${mealIcon(m)}<div><h3>${m}</h3><div class="mk">${es.length ? `${r0(mt.kcal)} kcal · ${r0(mt.p)} g protein` : 'Nothing logged'}</div></div></div>
          <button class="add round" data-add="${m}" aria-label="Add to ${m}">${ic('plus')}</button></div>${list ? `<div class="entries">${list}</div>` : ''}</div>`;
    }).join('');
    lastRendered = { day: current, ids: new Set(entries.map(e => e.id)) };
    renderWater(); renderDayNote(); renderRecent();
  }

  // ---- log again: foods from the last 2 weeks, one tap to add with the same amount ----
  let recentList = [];
  function renderRecent() {
    const seen = new Set(day(current).entries.map(e => e.name + '|' + e.amount));
    recentList = [];
    for (let i = 0; i <= 14 && recentList.length < 10; i++) {
      const k = addDays(current, -i);
      const es = (state.days[k] || { entries: [] }).entries.slice().reverse();
      for (const e of es) {
        const key = e.name + '|' + e.amount;
        if (seen.has(key)) continue;
        seen.add(key); recentList.push(e);
        if (recentList.length >= 10) break;
      }
    }
    $('#recentCard').hidden = !recentList.length;
    $('#recentChips').innerHTML = recentList.map((e, i) => `<button class="rchip" data-rec="${i}">${tile(e)}<div style="min-width:0"><b>${esc(e.name)}</b><span>${esc(e.amount)} · ${r0(e.kcal)} kcal</span></div></button>`).join('');
  }
  $('#recentChips').onclick = ev => {
    const b = ev.target.closest('[data-rec]'); if (!b) return;
    const src = recentList[+b.dataset.rec], meal = current === todayKey() ? defaultMeal() : src.meal;
    const copy = { ...JSON.parse(JSON.stringify(src)), id: uid(), meal };
    day(current).entries.push(copy); save(); renderToday(); vibrate(15);
    toast(`Added to ${meal}`, { label: 'Undo', fn: () => removeEntry(current, copy.id) });
  };

  // ---- water ----
  function renderWater() {
    const goal = Math.max(1, Math.min(16, state.goals.w || 8));
    const have = (state.days[current] || {}).water || 0;
    $('#waterLabel').textContent = `${have} / ${goal} glasses · ${(have * 0.25).toFixed(2).replace(/\.?0+$/, '')} L`;
    $('#glasses').style.gridTemplateColumns = `repeat(${Math.min(goal, 8)}, 1fr)`;
    $('#glasses').innerHTML = Array.from({ length: Math.max(goal, have) }, (_, i) =>
      `<button class="glass ${i < have ? 'full' : ''}" data-g="${i}" aria-label="Glass ${i + 1}"><i></i></button>`).join('');
  }
  $('#glasses').onclick = e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    const d = day(current), i = +b.dataset.g;
    const before = d.water || 0;
    d.water = before === i + 1 ? i : i + 1;
    save(); renderWater(); vibrate(8);
    if (before < (state.goals.w || 8) && d.water >= (state.goals.w || 8)) toast('Water goal reached');
  };
  $('#waterMinus').onclick = () => { const d = day(current); d.water = Math.max(0, (d.water || 0) - 1); save(); renderWater(); };

  // ---- note for the day ----
  let noteT;
  function renderDayNote() { const ta = $('#dayNote'); if (document.activeElement !== ta) ta.value = (state.days[current] || {}).note || ''; }
  $('#dayNote').addEventListener('input', e => {
    const k = current, v = e.target.value;
    clearTimeout(noteT);
    noteT = setTimeout(() => { day(k).note = v; save(); }, 300);
  });

  // ---- edit a logged entry ----
  function openEntryEditor(id) {
    const d = day(current), e = d.entries.find(x => x.id === id);
    if (!e) return;
    Sheet.open('Edit entry', pane => {
      const canAmount = !!e.base;
      const isG = e.unit === '100g';
      pane.innerHTML = `
        <div style="display:flex;gap:14px;align-items:center">${tile(e, 'lg')}
          <div style="min-width:0"><div style="font-weight:800;font-size:17px">${esc(e.name)}</div><div class="hint" style="margin:3px 0 0">${esc(e.amount)}</div></div></div>
        <label class="f">${canAmount ? (isG ? 'Amount (grams)' : 'Servings') : 'Multiply this entry by'}</label>
        <input id="eq" type="number" inputmode="decimal" value="${canAmount ? r1(e.qty) : 1}">
        <div class="preview" id="epv"></div>
        <label class="f">Meal</label>
        <div class="chips">${MEALS.map(m => `<button class="chip ${m === e.meal ? 'on' : ''}" data-meal="${m}">${ic(MEAL_STYLE[m][0])}${m}</button>`).join('')}</div>
        <button class="primary" id="esave">Save</button>
        ${current !== todayKey() ? `<button class="ghost" id="ecopy">${ic('copy')}Copy to today</button>` : `<button class="ghost" id="edup">${ic('copy')}Add again</button>`}
        <button class="ghost danger" id="edel">${ic('trash-2')}Remove</button>`;
      let meal = e.meal;
      const calc = () => {
        const v = parseFloat(pane.querySelector('#eq').value) || 0;
        if (canAmount) { const k = isG ? v / 100 : v; return { qty: v, kcal: e.base.k * k, p: e.base.p * k, c: e.base.c * k, f: e.base.f * k }; }
        return { qty: v, kcal: e.kcal * v, p: e.p * v, c: e.c * v, f: e.f * v };
      };
      const pv = () => { const m = calc(); pane.querySelector('#epv').innerHTML = `<div class="pk"><b>${r0(m.kcal)}</b><span>kcal</span></div><div class="pp"><b>${r1(m.p)}</b><span>protein</span></div>
        <div class="pc"><b>${r1(m.c)}</b><span>carbs</span></div><div class="pf"><b>${r1(m.f)}</b><span>fat</span></div>`; };
      pv();
      pane.querySelector('#eq').oninput = pv;
      pane.querySelectorAll('[data-meal]').forEach(b => b.onclick = () => { meal = b.dataset.meal; pane.querySelectorAll('[data-meal]').forEach(x => x.classList.toggle('on', x === b)); });
      pane.querySelector('#esave').onclick = () => {
        const m = calc(); if (!(m.qty > 0)) return toast('Enter an amount');
        Object.assign(e, { meal, kcal: m.kcal, p: m.p, c: m.c, f: m.f });
        if (canAmount) {
          e.qty = m.qty;
          const lbl = e.ulabel || '1 serving';
          e.amount = isG ? `${r0(m.qty)} g` : lbl === '1 serving' ? `${m.qty} serving${m.qty === 1 ? '' : 's'}` : `${m.qty} × ${lbl}`;
        } else if (m.qty !== 1) e.amount = `${e.amount} × ${m.qty}`;
        save(); Sheet.close(); renderToday(); toast('Updated');
      };
      const cp = pane.querySelector('#ecopy') || pane.querySelector('#edup');
      cp.onclick = () => { day(todayKey()).entries.push({ ...JSON.parse(JSON.stringify(e)), id: uid() }); save(); Sheet.close(); renderToday(); toast(current === todayKey() ? 'Added again' : 'Copied to today'); };
      pane.querySelector('#edel').onclick = () => { Sheet.close(); removeEntry(current, id); };
      return null;
    });
  }

  function renderWeek() {
    const g = state.goals.kcal || 1;
    const end = current > todayKey() ? current : (addDays(current, 3) > todayKey() ? todayKey() : addDays(current, 3));
    const days = Array.from({ length: 7 }, (_, i) => addDays(end, i - 6));
    const max = Math.max(g * 1.25, ...days.map(k => totals((state.days[k] || { entries: [] }).entries).kcal));
    $('#week').innerHTML = days.map(k => {
      const kc = totals((state.days[k] || { entries: [] }).entries).kcal;
      const hgt = (kc / max) * 100, goalTop = 100 - (g / max) * 100;
      const letter = parseKey(k).toLocaleDateString(undefined, { weekday: 'narrow' });
      return `<button class="wday ${k === current ? 'sel' : ''}" data-day="${k}" aria-label="${dayLabel(k)}: ${r0(kc)} kcal">
        <div class="wbar"><div class="goal" style="top:${goalTop}%"></div><i class="${kc > g * 1.08 ? 'hi' : ''}" data-h="${hgt}"></i></div><span>${letter}</span></button>`;
    }).join('');
    requestAnimationFrame(() => document.querySelectorAll('#week .wbar i').forEach(i => { i.style.height = i.dataset.h + '%'; }));
  }
  $('#week').onclick = e => { const b = e.target.closest('[data-day]'); if (b) { current = b.dataset.day; renderToday(); } };

  $('#meals').addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) return openAdd(a.dataset.add);
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const m = cp.dataset.copy;
      (state.days[addDays(current, -1)] || { entries: [] }).entries.filter(x => x.meal === m)
        .forEach(x => day(current).entries.push({ ...JSON.parse(JSON.stringify(x)), id: uid() }));
      save(); renderToday(); toast(`Copied yesterday's ${m.toLowerCase()}`); vibrate(15); return;
    }
    if (!e.target.closest('[data-del]')) { const en = e.target.closest('[data-entry]'); if (en) return openEntryEditor(en.dataset.entry); }
    const d = e.target.closest('[data-del]');
    if (d) {
      const dd = day(current);
      const row = d.closest('.entry');
      row.style.transition = 'all .25s ease'; row.style.opacity = '0'; row.style.transform = 'translateX(30px)';
      setTimeout(() => removeEntry(current, d.dataset.del), 220);
    }
  });
  $('#prevDay').onclick = () => { current = addDays(current, -1); renderToday(); };
  $('#nextDay').onclick = () => { current = addDays(current, 1); renderToday(); };
  $('#dateLabel').onclick = () => { current = todayKey(); renderToday(); };

  function logEntry(meal, food, res) {
    const before = totals(day(current).entries).p;
    day(current).entries.push({ id: uid(), meal, name: food.name, e: food.e, img: food.img || undefined, amount: res.label,
      kcal: res.kcal, p: res.p, c: res.c, f: res.f, unit: food.unit, qty: res.qty, ulabel: food.label,
      base: { k: food.kcal, p: food.p, c: food.c, f: food.f } });
    if (food.src !== 'recipe') upsertFood(food);
    else { const r = state.recipes.find(x => x.id === food.id); if (r) r.lastUsed = Date.now(); }
    const after = totals(day(current).entries).p;
    save(); Sheet.close(); renderToday(); renderFoods(); vibrate(15);
    if (before < state.goals.p && after >= state.goals.p && state.goals.p > 0 && !state.celebrated[current]) {
      state.celebrated[current] = true; save();
      setTimeout(() => { confetti(); toast('Protein goal hit! 💪'); vibrate([20, 40, 20]); }, 350);
    } else toast(`Added ${food.name}`);
  }

  // =====================================================================
  //  Add sheet: Search / Meals / Scan / Quick
  // =====================================================================
  const TAB_LABELS = { search: `${ic('search')}Food`, meals: `${ic('chef-hat')}Meals`, scan: `${ic('scan-barcode')}Scan`, quick: `${ic('zap')}Quick` };

  // One picker used everywhere: logging food, adding ingredients to a meal, fixing unmatched import lines
  function renderPicker(pane, opts) {
    let innerCleanup = null;
    const draw = () => {
      if (innerCleanup) { try { innerCleanup(); } catch (e) { /* ignore */ } innerCleanup = null; }
      pane.innerHTML = `<div class="seg">${opts.tabs.map(t => `<button data-tab="${t}" class="${t === opts.tab ? 'on' : ''}">${TAB_LABELS[t]}</button>`).join('')}</div><div class="pane"></div>`;
      pane.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { opts.tab = b.dataset.tab; draw(); });
      const inner = pane.querySelector('.pane');
      if (opts.tab === 'search') innerCleanup = renderSearch(inner, { onPick: opts.onPick, gaps: !!opts.meal });
      else if (opts.tab === 'meals') innerCleanup = renderMealPicker(inner, { onPick: opts.onPick });
      else if (opts.tab === 'scan') innerCleanup = renderScanner(inner, { onFood: opts.onPick });
      else innerCleanup = renderQuick(inner, opts.meal);
    };
    draw();
    return () => { if (innerCleanup) innerCleanup(); };
  }

  function openAdd(meal, tab = 'search') {
    const opts = { tabs: ['search', 'meals', 'scan', 'quick'], tab, meal };
    opts.onPick = food => { const ao = { cta: `Add to ${meal}`, onDone: (res, f) => logEntry(meal, f, res) }; Sheet.push(food.name, p => renderAmount(p, food, ao)); };
    Sheet.open(`Add to ${meal}`, pane => renderPicker(pane, opts));
  }

  // ---- macro filters: what share of a food's calories comes from each macro ----
  const share = (f, k) => f.kcal > 4 ? (f[k] * (k === 'f' ? 9 : 4)) / f.kcal : 0;
  const FILTERS = [
    { id: 'hp', label: 'High protein', icon: 'dumbbell', key: 'p', test: f => share(f, 'p') >= 0.35, score: f => share(f, 'p') },
    { id: 'hc', label: 'High carbs', icon: 'wheat', key: 'c', test: f => share(f, 'c') >= 0.6, score: f => share(f, 'c') + f.c / 1000 },
    { id: 'hf', label: 'High fat', icon: 'droplet', key: 'f', test: f => share(f, 'f') >= 0.6, score: f => share(f, 'f') + f.f / 1000 },
    { id: 'lcal', label: 'Low calorie', icon: 'leaf', test: f => (f.unit === '100g' ? f.kcal <= 60 : f.kcal <= 100), score: f => -f.kcal + share(f, 'p') * 50 },
    { id: 'lcarb', label: 'Low carb', icon: 'beef', test: f => share(f, 'c') <= 0.1, score: f => share(f, 'p') },
    { id: 'lfat', label: 'Low fat', icon: 'activity', test: f => share(f, 'f') <= 0.15, score: f => share(f, 'p') + share(f, 'c') / 3 },
  ];
  const FILTER = Object.fromEntries(FILTERS.map(f => [f.id, f]));
  const passes = (f, flt) => !flt || (!f.free && f.kcal > 4 && FILTER[flt].test(f));
  function filterChips(active) {
    return `<div class="fchips">${FILTERS.map(f => `<button class="chip ${f.id === active ? 'on' : ''}" data-flt="${f.id}">${ic(f.icon)}${f.label}</button>`).join('')}</div>`;
  }
  // small bar showing how a food's calories split into protein / carbs / fat
  function macroBar(f) {
    const p = f.p * 4, c = f.c * 4, fa = f.f * 9, t = p + c + fa;
    if (!t) return '';
    return `<span class="mbar"><i style="flex:${p / t};background:var(--p)"></i><i style="flex:${c / t};background:var(--c)"></i><i style="flex:${fa / t};background:var(--f)"></i></span>`;
  }

  // what's still missing today; the biggest gap is measured in calories (174 g carbs > 50 g fat)
  function todayGaps() {
    const g = state.goals, t = totals(day(current).entries);
    const rem = { kcal: g.kcal - t.kcal, p: g.p - t.p, c: g.c - t.c, f: g.f - t.f };
    let key = null;
    if (rem.kcal > 60) {
      const ranked = [['p', rem.p * 4], ['c', rem.c * 4], ['f', rem.f * 9]].filter(x => x[1] > 20).sort((a, b) => b[1] - a[1]);
      if (ranked.length) key = ranked[0][0];
    }
    return { rem, key, flt: key ? { p: 'hp', c: 'hc', f: 'hf' }[key] : 'lcal' };
  }
  // oils, sauces, spices and sweeteners aren't eaten on their own, so they're never suggested
  const SUGGEST_SKIP = new Set(['Sauces & oils', 'Baking & sweeteners', 'Spices & extras', 'Baking & sweeteners', 'Snacks & sweets', 'Drinks']);
  // on a cut, suggestions should be real food: staples get a boost, processed snacks get pushed down
  const STAPLE = new Set(['Meat & fish', 'Dairy & eggs', 'Fruit', 'Vegetables', 'Legumes', 'Bread, grains & pasta', 'Nuts & seeds', 'Protein & supplements']);
  const JUNK = /bissli|bamba|noodle|croissant|cereal|pillow|chocolate|cookie|cake|wafer|chips|crisps|candy|donut|doughnut|pastry|burekas|croutons|sufganiya|ice cream|cream cheese|shkedei|soup almonds|pretzel|popcorn|cracker|biscuit|danish|rugelach|syrup|nutella|halva/i;
  // ingredients you cook with rather than eat as they are (flour, dry rice…) aren't suggested; the cooked version is
  const RAW = /flour|\bbran\b|\(dry\)|uncooked|polenta|cornmeal|starch|yeast|gelatin|butter powder|cocoa|pancake mix/i;
  function quality(f) { return (JUNK.test(f.name) ? 0.45 : 1) * (STAPLE.has(f.cat) ? 1.15 : 1); }
  // how closely a food's protein/carbs/fat mix matches what's left (1 = perfect match)
  function fitScore(f, rem) {
    const r = [Math.max(rem.p, 0) * 4, Math.max(rem.c, 0) * 4, Math.max(rem.f, 0) * 9], v = [f.p * 4, f.c * 4, f.f * 9];
    const dot = r[0] * v[0] + r[1] * v[1] + r[2] * v[2], nr = Math.hypot(...r), nv = Math.hypot(...v);
    return nr && nv ? dot / (nr * nv) : 0;
  }
  // a portion that helps without pushing calories or any macro over what's left
  function suggestPortion(food, rem, key) {
    if (!(food.kcal > 0) || !(rem.kcal > 30)) return null;
    const per = food.unit === '100g' ? 100 : 1;
    // one portion is meal-sized: at most half of what's left, and never more than 700 kcal
    const lim = [(Math.min(rem.kcal * 0.4, 550) / food.kcal) * per];
    // and a portion a person would actually eat in one go
    if (food.unit === '100g' && /dried|raisin|\bdates?\b|jerky/i.test(food.name)) lim.push(60);
    if (food.unit === '100g') lim.push(food.pc ? food.pc * (food.pc > 50 ? 2 : 3) : food.scoop ? food.scoop * 2 : food.cup ? food.cup * 1.5 : food.kcal > 300 ? 150 : 350);
    for (const m of ['p', 'c', 'f']) if (food[m] > 0.5 && rem[m] > 0) lim.push((rem[m] / food[m]) * per * (m === key ? 1 : 1.15));
    if (key && food[key] > 0 && rem[key] > 0) lim.push((rem[key] / food[key]) * per);
    let a = Math.min(...lim);
    if (food.unit === '100g') { a = Math.min(Math.round(a / 10) * 10, 400); return a >= 20 ? { g: a } : null; }
    a = Math.min(Math.round(a * 2) / 2, 6); return a >= 0.5 ? { q: a } : null;
  }

  function renderSearch(pane, { onPick, gaps }) {
    pane.innerHTML = `<div class="searchbar">${ic('search')}<input id="fs" placeholder="Search foods" autocomplete="off" enterkeyhint="search"></div><div id="fl"></div>`;
    const fl = pane.querySelector('#fl'), input = pane.querySelector('#fs');
    let lookup = new Map(), cat = null;
    const gap = gaps ? todayGaps() : null;
    let flt = null;
    const KEYNAME = { p: 'protein', c: 'carbs', f: 'fat' };
    const row = (key, food) => {
      lookup.set(key, food);
      const amt = food.suggestG ? food.suggestG / 100 : food.suggestQ || 0;
      const sug = amt ? `<div class="sug">${ic('sparkles', 'sm')}${food.suggestG ? food.suggestG + ' g' : food.suggestQ + '×'} → ${r0(food.kcal * amt)} kcal · ${r0(food.p * amt)}P ${r0(food.c * amt)}C ${r0(food.f * amt)}F</div>` : '';
      return `<button class="foodrow" data-k="${key}"><div class="left">${tile(food)}<div style="min-width:0"><div class="name">${esc(food.name)}</div><div class="sub">${foodSub(food)}</div>${macroBar(food)}${sug}</div></div>${CHEV}</button>`;
    };
    const pool = () => {
      const mine = state.foods.map(fromMine), names = new Set(mine.map(f => f.name.toLowerCase()));
      return [...mine, ...DB.filter(d => !names.has(d.n.toLowerCase())).map(fromDb)];
    };
    const draw = q => {
      const ql = q.trim().toLowerCase();
      lookup = new Map();
      let html = filterChips(flt);
      if (gap && !ql && !cat) {
        const r = gap.rem, R = v => r0(Math.max(0, v));
        const msg = r.kcal <= 60 ? "You're at your calories for today. If you're still hungry, pick something low-calorie."
          : gap.key ? `Biggest gap: <b>${KEYNAME[gap.key]}</b> (${R(r[gap.key])} g). These foods fit what's left, with a portion that won't push you over.` : 'Your macros are covered. Nice.';
        html += `<div class="gapcard"><div class="gt">${ic('target', 'sm')}Still to go today</div>
          <div class="gaps"><div class="pk"><b>${R(r.kcal)}</b><span>kcal</span></div><div class="pp"><b>${R(r.p)}</b><span>protein</span></div>
          <div class="pc"><b>${R(r.c)}</b><span>carbs</span></div><div class="pf"><b>${R(r.f)}</b><span>fat</span></div></div>
          <div class="hint" style="margin-top:8px">${msg}</div>
          </div>`;
        if (!flt && r.kcal > 60 && gap.key) {
          // score = how well the mix matches × how much of a meal the portion actually covers (so 400 g of lettuce loses)
          const target = Math.min(r.kcal * 0.4, 550);
          const best = pool().filter(f => !f.free && f.kcal > 20 && !SUGGEST_SKIP.has(f.cat) && !RAW.test(f.name))
            .map(f => { const sp = suggestPortion(f, r, gap.key); if (!sp) return null;
              const amt = sp.g ? sp.g / 100 : sp.q, cover = Math.min(1, (f.kcal * amt) / target);
              return { f: { ...f, suggestG: sp.g, suggestQ: sp.q }, s: fitScore(f, r) * cover * quality(f) * (1 + 0.25 * share(f, 'p')) }; })
            .filter(x => x && x.s > 0.5).sort((a, b) => b.s - a.s).slice(0, 10).map(x => x.f);
          if (best.length) html += `<div class="section-label">${ic('sparkles', 'sm')} Best fits for what's left</div><div class="list-card">${best.map((f, i) => row('b' + i, f)).join('')}</div>`;
        }
      }
      if (flt && !ql && !cat) {
        // best foods for the chosen filter, with a suggested portion when it matches today's gap
        const F = FILTER[flt];
        const list = pool().filter(f => passes(f, flt)).sort((a, b) => F.score(b) - F.score(a)).slice(0, 40)
          .map(f => { const sp = gap ? suggestPortion(f, gap.rem, F.key) : null; return sp ? { ...f, suggestG: sp.g, suggestQ: sp.q } : f; });
        html += `<div class="section-label">${esc(F.label)}</div><div class="list-card">${list.map((f, i) => row('f' + i, f)).join('') || '<div class="empty">Nothing matches.</div>'}</div>`;
        fl.innerHTML = html; return;
      }
      const catChips = `<div class="section-label">Browse all ${DB.length} foods</div><div class="chips" style="margin-top:6px">${CATS.map(c =>
        `<button class="chip ${c === cat ? 'on' : ''}" data-cat="${esc(c)}">${ic(CAT_STYLE[c][0])}${esc(c)}</button>`).join('')}</div>`;
      const mine = cat ? [] : [...state.foods].filter(f => f.name.toLowerCase().includes(ql) && passes(f, flt))
        .sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0) || a.name.localeCompare(b.name)).slice(0, ql ? 30 : 8);
      const mineNames = new Set(mine.map(f => f.name.toLowerCase()));
      const common = (cat ? DB.filter(d => d.cat === cat && (!ql || dbMatch(d, ql))).sort((a, b) => a.n.localeCompare(b.n))
        : ql ? DB.filter(d => !mineNames.has(d.n.toLowerCase()) && dbMatch(d, ql)) : []).filter(d => passes(fromDb(d), flt)).slice(0, cat ? 200 : 40);
      if (!ql || cat) html += catChips;
      if (mine.length) html += `<div class="section-label">${ql ? 'My foods' : 'Recent & saved'}</div><div class="list-card">` + mine.map(f => row('m' + f.id, fromMine(f))).join('') + '</div>';
      if (common.length) html += `<div class="section-label">${cat ? esc(cat) : 'Common foods'}</div><div class="list-card">` + common.map((d, i) => row('d' + i, fromDb(d))).join('') + '</div>';
      if (ql.length >= 2) html += `<button class="online-btn" id="onl">${itile('globe', 'var(--blue)', 'lg')}<div>Search online for "${esc(q.trim())}"<div class="sub" style="color:var(--muted);font-weight:500;font-size:12.5px">Millions of products from Open Food Facts</div></div></button><div id="onlres"></div>`;
      fl.innerHTML = html;
      const ob = fl.querySelector('#onl');
      if (ob) ob.onclick = () => online(q.trim());
    };
    const online = async q => {
      const res = fl.querySelector('#onlres');
      res.innerHTML = '<div class="spinner"></div>';
      try {
        const foods = (await offSearch(q)).filter(f => passes(f, flt));
        if (!res.isConnected) return;
        res.innerHTML = foods.length ? `<div class="section-label">Online results</div><div class="list-card">` + foods.map((f, i) => row('o' + i, f)).join('') + '</div>'
          : `<div class="empty" style="padding:12px 4px">Nothing found online. Try simpler words, or add it yourself in the Food tab.</div>`;
      } catch (e) { if (res.isConnected) res.innerHTML = `<div class="empty" style="padding:12px 4px">Couldn't reach the online database. Check your internet.</div>`; }
    };
    draw('');
    input.oninput = e => draw(e.target.value);
    input.onkeydown = e => { if (e.key === 'Enter' && input.value.trim().length >= 2) online(input.value.trim()); };
    fl.onclick = e => {
      const fb = e.target.closest('[data-flt]');
      if (fb) { flt = flt === fb.dataset.flt ? null : fb.dataset.flt; draw(input.value); vibrate(8); return; }
      const c = e.target.closest('[data-cat]');
      if (c) { cat = cat === c.dataset.cat ? null : c.dataset.cat; draw(input.value); return; }
      const b = e.target.closest('[data-k]'); if (b && lookup.has(b.dataset.k)) onPick(lookup.get(b.dataset.k));
    };
    return null;
  }

  // the ways an amount can be entered for a food that has values per 100 g
  function unitsFor(food) {
    const u = [{ id: 'g', label: 'grams', short: 'g', g: 1 }];
    let cup = food.cup, tbsp = food.tbsp, tsp = food.tsp;
    if (!cup && tbsp) cup = tbsp * 16;
    if (!tbsp && cup) tbsp = cup / 16;
    if (!tsp && tbsp) tsp = tbsp / 3;
    if (food.servingG) u.push({ id: 'serv', label: 'servings', one: 'serving', g: food.servingG });
    if (food.pc) u.push({ id: 'pc', label: 'pieces', one: 'piece', g: food.pc });
    if (food.scoop) u.push({ id: 'scoop', label: 'scoops', one: 'scoop', g: food.scoop });
    if (cup) u.push({ id: 'cup', label: 'cups', one: 'cup', g: cup });
    if (tbsp) u.push({ id: 'tbsp', label: 'tablespoons', one: 'tbsp', g: tbsp });
    if (tsp) u.push({ id: 'tsp', label: 'teaspoons', one: 'tsp', g: tsp });
    u.push({ id: 'oz', label: 'ounces', one: 'oz', g: 28.35 });
    return u;
  }
  function fmtQty(q) {
    const w = Math.floor(q), fr = Math.round((q - w) * 100) / 100;
    if (!fr) return String(w);
    const sym = { 0.25: '¼', 0.5: '½', 0.75: '¾', 0.33: '⅓', 0.67: '⅔' }[fr];
    return sym ? (w ? w : '') + sym : String(r1(q));
  }

  // opts is kept across re-renders: opts.swap holds a scanned brand product that replaces a generic food
  function renderAmount(pane, food0, opts) {
    const { cta, onDone } = opts;
    const food = opts.swap || food0;
    const isG = food.unit === '100g';
    const editName = food.src === 'off' || HEB.test(food.name);
    const units = isG ? unitsFor(food) : null;
    // start with the most natural unit: a serving, a piece, or grams
    let unit = isG ? (units.find(x => x.id === 'serv') || units.find(x => x.id === 'pc' && food.pc >= 20) || units[0]) : null;
    pane.innerHTML = `
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:6px">${tile(food, 'lg')}
        <div style="min-width:0"><div style="font-weight:800;font-size:17px">${esc(food.name)}</div><div class="hint" style="margin:3px 0 0">${foodSub(food)}</div>
        ${food.orig ? `<div class="hint he" style="margin:3px 0 0">${esc(food.orig)}</div>` : ''}</div></div>
      ${editName ? `<label class="f">Name it in English (saved for next time)</label><input id="nm" value="${esc(food.name)}" autocomplete="off">` : ''}
      <label class="f">${isG ? 'Amount' : 'Servings' + (food.label ? ` (1 = ${esc(food.label)})` : '')}</label>
      <div style="display:flex;gap:10px">
        <input id="qty" type="number" inputmode="decimal" step="any" style="flex:1">
        ${isG ? `<select id="unit" style="width:auto;min-width:46%">${units.map(x => `<option value="${x.id}">${x.id === 'g' ? 'grams' : `${x.label} (${r0(x.g)} g)`}</option>`).join('')}</select>` : ''}
      </div>
      <div class="chips" id="qchips"></div>
      <div class="hint" id="gramsHint" style="margin-top:8px"></div>
      <div class="preview" id="pv"></div>
      ${opts.swap ? `<p class="hint" style="color:var(--green);display:flex;gap:6px;align-items:center">${ic('circle-check', 'sm')}Using your scanned product instead of the generic "${esc(food0.name)}".</p>` : ''}
      <button class="primary" id="addIt">${esc(cta)}</button>
      ${isG && (food.src === 'db' || opts.swap) ? `<button class="ghost" id="scanBrand">${ic('scan-barcode')}${opts.swap ? 'Scan a different product' : 'Scan your brand for exact numbers'}</button>` : ''}`;
    const q = pane.querySelector('#qty'), sel = pane.querySelector('#unit');
    const grams = () => (parseFloat(q.value) || 0) * (isG ? unit.g : 1);
    const calc = () => { const v = parseFloat(q.value) || 0, k = isG ? grams() / 100 : v; return { qty: isG ? grams() : v, n: v, kcal: food.kcal * k, p: food.p * k, c: food.c * k, f: food.f * k }; };
    const drawChips = () => {
      const opts = !isG ? [0.5, 1, 1.5, 2, 3] : unit.id === 'g' ? [50, 100, 150, 200, 250] : unit.id === 'tsp' || unit.id === 'tbsp' ? [0.5, 1, 2, 3, 4] : [0.25, 0.5, 1, 1.5, 2, 3];
      pane.querySelector('#qchips').innerHTML = opts.map(v => `<button class="chip" data-q="${v}">${!isG ? v + '×' : unit.id === 'g' ? v + ' g' : fmtQty(v) + ' ' + (v <= 1 ? unit.one : unit.label)}</button>`).join('');
    };
    const pv = () => {
      const m = calc();
      pane.querySelector('#pv').innerHTML = `<div class="pk"><b>${r0(m.kcal)}</b><span>kcal</span></div><div class="pp"><b>${r1(m.p)}</b><span>protein</span></div>
        <div class="pc"><b>${r1(m.c)}</b><span>carbs</span></div><div class="pf"><b>${r1(m.f)}</b><span>fat</span></div>`;
      pane.querySelector('#gramsHint').textContent = isG && unit.id !== 'g' && m.n > 0 ? `= ${r0(grams())} g` : '';
      pane.querySelectorAll('#qchips .chip').forEach(c => c.classList.toggle('on', parseFloat(c.dataset.q) === m.n));
    };
    if (isG) {
      q.value = unit.id === 'g' ? 100 : 1;
      if (!opts.keep && food.suggestG) { unit = units[0]; q.value = food.suggestG; }
      if (opts.keep) {
        // came back from scanning a brand: keep the amount that was typed
        const ku = units.find(x => x.id === opts.keep.unit);
        if (ku) { unit = ku; q.value = opts.keep.n; } else { unit = units[0]; q.value = r0(opts.keep.g) || 100; }
      }
      sel.value = unit.id;
      sel.onchange = () => {
        const g = grams();
        unit = units.find(x => x.id === sel.value);
        q.value = g > 0 ? r1(g / unit.g) : (unit.id === 'g' ? 100 : 1);   // keep the same amount, just in the new unit
        drawChips(); pv();
      };
    } else q.value = food.suggestQ || 1;
    drawChips(); pv();
    q.oninput = pv;
    pane.querySelector('#qchips').onclick = e => { const b = e.target.closest('[data-q]'); if (b) { q.value = b.dataset.q; pv(); } };
    pane.querySelector('#addIt').onclick = () => {
      if (editName) { const nv = pane.querySelector('#nm').value.trim(); if (nv) food.name = nv; }
      const m = calc();
      if (!(m.qty > 0)) return toast('Enter an amount');
      let label;
      if (isG) label = unit.id === 'g' ? `${r0(m.qty)} g` : `${fmtQty(m.n)} ${m.n <= 1 ? unit.one : unit.label} · ${r0(m.qty)} g`;
      else { const lbl = food.label || '1 serving'; label = lbl === '1 serving' ? `${m.qty} serving${m.qty === 1 ? '' : 's'}` : `${m.qty} × ${lbl}`; }
      onDone({ ...m, label }, food);
    };
    const sb = pane.querySelector('#scanBrand');
    if (sb) sb.onclick = () => {
      opts.keep = { unit: unit.id, n: q.value, g: grams() };
      Sheet.push('Scan your brand', p => renderScanner(p, { onFood: f2 => {
        if (f2.unit !== '100g') { toast('That product is saved per serving. Pick it from your foods instead.'); return; }
        opts.swap = f2; Sheet.back(); toast(`Matched: ${f2.name}`); vibrate(15);
      } }));
    };
    return null;
  }

  function renderMealPicker(pane, { onPick }) {
    const list = [...state.recipes].sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0) || a.name.localeCompare(b.name));
    pane.innerHTML = list.length ? `<p class="hint" style="margin-top:0">Pick a meal and how many servings you ate.</p>` + list.map(r => `
      <button class="mealcard" data-r="${r.id}">${tile(r, 'lg')}<div style="min-width:0;flex:1"><div class="name">${esc(r.name)}</div>
        <div class="sub">per serving · makes ${r.servings}</div>${pills(perServing(r))}</div>${CHEV}</button>`).join('')
      : `<div class="empty" style="padding:14px 4px">No meals yet. Make one in the Food tab, or import one from a video.</div>`;
    pane.onclick = e => { const b = e.target.closest('[data-r]'); if (b) onPick(recipeAsFood(state.recipes.find(r => r.id === b.dataset.r))); };
    return null;
  }

  function renderQuick(pane, meal) {
    pane.innerHTML = `
      <label class="f">Name</label><input id="qn" placeholder="e.g. Shawarma plate" autocomplete="off">
      <div class="grid4">
        <div><label class="f">kcal</label><input id="qk" type="number" inputmode="decimal"></div>
        <div><label class="f">Protein</label><input id="qp" type="number" inputmode="decimal"></div>
        <div><label class="f">Carbs</label><input id="qc" type="number" inputmode="decimal"></div>
        <div><label class="f">Fat</label><input id="qf" type="number" inputmode="decimal"></div>
      </div>
      <label class="check"><input type="checkbox" id="qs"> Also save to My foods</label>
      <button class="primary" id="qAdd">Add to ${meal}</button>`;
    pane.querySelector('#qAdd').onclick = () => {
      const name = pane.querySelector('#qn').value.trim() || 'Quick add';
      const v = id => parseFloat(pane.querySelector(id).value) || 0;
      const m = { kcal: v('#qk'), p: v('#qp'), c: v('#qc'), f: v('#qf') };
      if (!m.kcal && (m.p || m.c || m.f)) m.kcal = m.p * 4 + m.c * 4 + m.f * 9;
      if (!m.kcal) return toast('Enter at least calories or macros');
      const food = { src: 'quick', name, e: guessEmoji(name), unit: 'serving', label: '1 serving', ...m };
      if (!pane.querySelector('#qs').checked) {
        day(current).entries.push({ id: uid(), meal, name, e: food.e, amount: '1 serving', ...m });
        save(); Sheet.close(); renderToday(); toast(`Added ${name}`); return;
      }
      logEntry(meal, food, { ...m, qty: 1, label: '1 serving' });
    };
    return null;
  }

  // =====================================================================
  //  Barcode scanner
  // =====================================================================
  let zxingLoading = null;
  function loadZXing() {
    if (window.ZXing) return Promise.resolve();
    if (!zxingLoading) zxingLoading = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = 'vendor/zxing.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    return zxingLoading;
  }

  // One camera stream shared by every scan. Keeping it open for a couple of minutes after you close the
  // scanner means the phone doesn't ask for camera permission again on every scan (iPhone home-screen apps
  // forget the permission as soon as the camera is turned off).
  const Cam = {
    stream: null, timer: null,
    async get() {
      clearTimeout(this.timer);
      if (this.stream && this.stream.getVideoTracks().some(t => t.readyState === 'live')) return this.stream;
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      return this.stream;
    },
    release(ms = 120000) { clearTimeout(this.timer); this.timer = setTimeout(() => this.stop(), ms); },
    stop() { clearTimeout(this.timer); if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; } },
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Cam.stop(); });

  async function makeDecoder() {
    if ('BarcodeDetector' in window) {
      try {
        const supported = await window.BarcodeDetector.getSupportedFormats();
        const formats = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'].filter(f => supported.includes(f));
        if (formats.length) {
          const det = new window.BarcodeDetector({ formats });
          return async video => { const codes = await det.detect(video); return codes.length ? codes[0].rawValue : null; };
        }
      } catch (e) { /* fall back to ZXing */ }
    }
    await loadZXing();
    const Z = window.ZXing;
    const hints = new Map();
    hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E, Z.BarcodeFormat.CODE_128]);
    const reader = new Z.MultiFormatReader();
    reader.setHints(hints);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    return async video => {
      const vw = video.videoWidth, vh = video.videoHeight;
      if (!vw || !vh) return null;
      // only look at the middle band of the picture, where the scan frame is
      const sy = vh * 0.25, sh = vh * 0.5, scale = Math.min(1, 960 / vw);
      canvas.width = Math.round(vw * scale); canvas.height = Math.round(sh * scale);
      ctx.drawImage(video, 0, sy, vw, sh, 0, 0, canvas.width, canvas.height);
      try {
        const bmp = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(canvas)));
        return reader.decodeWithState(bmp).getText();
      } catch (e) { return null; } // no barcode in this frame
    };
  }

  async function startCamera(video, onCode) {
    const stream = await Cam.get();
    video.srcObject = stream;
    await video.play();
    const decode = await makeDecoder();
    let stopped = false;
    const loop = async () => {
      if (stopped) return;
      try { const code = await decode(video); if (code) { stopped = true; onCode(code); return; } } catch (e) { /* frame not ready */ }
      setTimeout(loop, 140);
    };
    loop();
    return () => { stopped = true; video.srcObject = null; Cam.release(); };
  }

  function renderScanner(pane, { onFood, noCreate }) {
    pane.innerHTML = `
      <div class="scanbox"><video playsinline muted></video><div class="frame"></div><div class="laser"></div><div class="msg" id="smsg">Starting camera…</div></div>
      <label class="f">Or type the barcode</label>
      <div style="display:flex;gap:10px"><input id="bc" inputmode="numeric" placeholder="e.g. 7290000066318"><button class="add" id="bcGo" style="padding:0 16px">Look up</button></div>
      <div id="bres"></div>`;
    const video = pane.querySelector('video'), msg = pane.querySelector('#smsg');
    let stop = null, cancelled = false, busy = false;

    const lookup = async code => {
      if (busy) return; busy = true;
      code = String(code).replace(/\D/g, '');
      if (stop) { stop(); stop = null; }
      vibrate(30);
      msg.textContent = `Found ${code}`;
      const out = pane.querySelector('#bres');
      out.innerHTML = '<div class="spinner"></div>';
      try {
        const mine = state.foods.find(f => f.barcode === code);
        const food = mine ? fromMine(mine) : await offBarcode(code);
        if (!out.isConnected) return;
        if (food && !food.missing) { onFood(food); return; }
        out.innerHTML = `<div class="card" style="margin-top:14px"><b>${food ? esc(food.name || 'Found it') : 'Not in the database yet'}</b>
          <p class="hint">${food ? 'This product is listed but has no nutrition numbers yet.' : `Barcode ${esc(code)} isn't listed.`} Add it once from the label and it'll scan instantly next time.</p>
          ${noCreate ? '' : '<button class="primary" id="mk">Add it from the label</button>'}<button class="ghost" id="again">Scan again</button></div>`;
        if (!noCreate) out.querySelector('#mk').onclick = () => Sheet.push('New food', p => renderFoodEditor(p, null, { barcode: code, name: food && food.name, afterSave: f => { Sheet.back(); onFood(fromMine(f)); } }));
        out.querySelector('#again').onclick = () => { out.innerHTML = ''; busy = false; start(); };
      } catch (e) {
        if (out.isConnected) out.innerHTML = `<div class="empty" style="padding:12px 4px">Couldn't reach the database. Check your internet and try again.</div>`;
        busy = false;
      }
    };

    const start = async () => {
      msg.textContent = 'Point at a barcode';
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('no camera');
        const s = await startCamera(video, lookup);
        if (cancelled) s(); else stop = s;
      } catch (e) {
        msg.textContent = location.protocol === 'https:' || location.hostname === 'localhost'
          ? 'Camera blocked. Allow camera access, or type the barcode below.' : 'The camera needs the app opened over https.';
      }
    };
    start();
    pane.querySelector('#bcGo').onclick = () => { const v = pane.querySelector('#bc').value.trim(); if (v.length >= 6) lookup(v); else toast('Enter the full barcode'); };
    return () => { cancelled = true; if (stop) stop(); };
  }

  // =====================================================================
  //  Food editor (My foods)
  // =====================================================================
  let editorFill = null;   // a scanned product waiting to fill the food form
  function renderFoodEditor(pane, id, opts = {}) {
    const stored = id ? state.foods.find(x => x.id === id) : null;
    let f = stored || { name: opts.name || '', e: '', unit: '100g', label: '1 serving', kcal: '', p: '', c: '', f: '', barcode: opts.barcode || '' };
    const fill = editorFill; editorFill = null;
    if (fill) f = { ...f, name: fill.name, e: fill.e, unit: fill.unit, label: fill.label, kcal: r1(fill.kcal), p: r1(fill.p), c: r1(fill.c), f: r1(fill.f), barcode: fill.barcode || f.barcode };
    pane.innerHTML = `
      <button class="scanfill" id="scanFill">${itile('scan-barcode', 'var(--blue)', 'lg')}<div><b>${fill ? 'Filled from the barcode' : 'Scan the barcode to fill this in'}</b>
        <span>${fill ? 'Check the numbers against the label, then save.' : 'Name and nutrition come straight from the product.'}</span></div>${fill ? `<span class="done-badge">${ic('circle-check')}</span>` : CHEV}</button>
      <div style="display:flex;gap:12px;align-items:end">
        <div style="width:74px"><label class="f">Icon</label><input id="ee" value="${esc(f.e || '')}" placeholder="🍽️" style="text-align:center;font-size:22px;padding:8px"></div>
        <div style="flex:1"><label class="f">Name</label><input id="en" value="${esc(f.name)}" autocomplete="off" placeholder="e.g. Tnuva cottage 5%"></div>
      </div>
      <label class="f">Numbers are</label>
      <div class="seg" id="eu"><button data-u="100g" class="${f.unit === '100g' ? 'on' : ''}">Per 100 g</button>
        <button data-u="serving" class="${f.unit === 'serving' ? 'on' : ''}">Per serving</button></div>
      <div id="elWrap" style="${f.unit === '100g' ? 'display:none' : ''}"><label class="f">Serving name</label>
        <input id="el" value="${esc(f.label || '1 serving')}" placeholder="e.g. 1 scoop"></div>
      <div class="grid4">
        <div><label class="f">kcal</label><input id="ek" type="number" inputmode="decimal" value="${f.kcal}"></div>
        <div><label class="f">Protein</label><input id="ep" type="number" inputmode="decimal" value="${f.p}"></div>
        <div><label class="f">Carbs</label><input id="ec" type="number" inputmode="decimal" value="${f.c}"></div>
        <div><label class="f">Fat</label><input id="ef" type="number" inputmode="decimal" value="${f.f}"></div>
      </div>
      <label class="f">Barcode (optional)</label><input id="eb" inputmode="numeric" value="${esc(f.barcode || '')}">
      <p class="hint">Copy these from the nutrition label. Israeli labels list values per 100 g.</p>
      <button class="primary" id="es">Save food</button>
      ${id ? '<button class="ghost danger" id="ed">Delete food</button>' : ''}`;
    let unit = f.unit;
    pane.querySelectorAll('#eu [data-u]').forEach(b => b.onclick = () => {
      unit = b.dataset.u;
      pane.querySelectorAll('#eu button').forEach(x => x.classList.toggle('on', x === b));
      pane.querySelector('#elWrap').style.display = unit === '100g' ? 'none' : '';
    });
    pane.querySelector('#scanFill').onclick = () => Sheet.push('Scan to fill', p => renderScanner(p, { noCreate: true, onFood: food => {
      editorFill = food; Sheet.back(); toast('Filled from the barcode'); vibrate(15);
    } }));
    pane.querySelector('#es').onclick = () => {
      const name = pane.querySelector('#en').value.trim();
      if (!name) return toast('Give it a name');
      const v = s => parseFloat(pane.querySelector(s).value) || 0;
      const data = { name, e: pane.querySelector('#ee').value.trim() || guessEmoji(name), unit,
        label: unit === 'serving' ? (pane.querySelector('#el').value.trim() || '1 serving') : undefined,
        kcal: v('#ek'), p: v('#ep'), c: v('#ec'), f: v('#ef'), barcode: pane.querySelector('#eb').value.replace(/\D/g, '') || undefined };
      if (!data.kcal) data.kcal = data.p * 4 + data.c * 4 + data.f * 9;
      let saved;
      if (id) { saved = state.foods.find(x => x.id === id); Object.assign(saved, data); } else { saved = { id: uid(), ...data, lastUsed: Date.now() }; state.foods.push(saved); }
      save(); renderFoods(); toast('Saved');
      if (opts.afterSave) opts.afterSave(saved); else Sheet.close();
    };
    if (id) pane.querySelector('#ed').onclick = () => {
      if (!confirmDelete()) return;
      state.foods = state.foods.filter(x => x.id !== id);
      save(); renderFoods(); Sheet.close(); toast('Deleted');
    };
    return null;
  }
  let delArmed = 0;
  function confirmDelete() {
    if (Date.now() - delArmed < 3000) { delArmed = 0; return true; }
    delArmed = Date.now(); toast('Tap again to confirm'); vibrate(10); return false;
  }

  // =====================================================================
  //  Recipe (meal) editor — also the review screen for imports
  // =====================================================================
  function donut(m, size = 92) {
    const parts = [[m.p * 4, '#5aa9ff'], [m.c * 4, '#ffb547'], [m.f * 9, '#ff6b8a']];
    const tot = parts.reduce((s, p) => s + p[0], 0) || 1;
    const r = size / 2 - 8, C = 2 * Math.PI * r;
    let off = 0;
    const segs = parts.map(([v, col]) => {
      const len = (v / tot) * C;
      const s = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-dasharray="${Math.max(len - 2, 0)} ${C}" stroke-dashoffset="${-off}"/>`;
      off += len; return s;
    }).join('');
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg);flex:none">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#1d232d" stroke-width="12"/>${segs}</svg>`;
  }

  function openRecipeEditor(recipeId, draftIn, ctx = {}) {
    const existing = recipeId ? state.recipes.find(r => r.id === recipeId) : null;
    const draft = draftIn || (existing ? JSON.parse(JSON.stringify(existing)) : { id: null, name: '', e: '🍲', servings: 1, items: [], notes: '', source: '' });
    const title = ctx.imported ? 'Review import' : existing ? 'Edit meal' : 'New meal';
    const render = pane => renderRecipeEditor(pane, draft, ctx, existing);
    if (ctx.push) Sheet.push(title, render); else Sheet.open(title, render);
  }

  function renderRecipeEditor(pane, draft, ctx, existing) {
    const unmatched = draft.items.filter(i => i.unmatched).length;
    const guessed = draft.items.filter(i => i.guess && !i.unmatched).length;
    pane.innerHTML = `
      <div style="display:flex;gap:14px;align-items:center">
        ${tile(draft.name ? draft : { name: 'x', e: draft.e, img: draft.img }, 'lg')}
        <div style="flex:1"><label class="f" style="margin-top:0">Meal name</label><input id="rn" value="${esc(draft.name)}" placeholder="e.g. Burrito bowl"></div>
      </div>
      <div class="emojis" style="margin-top:12px">${RECIPE_EMOJIS.map(e => `<button data-emo="${e}" class="${e === draft.e ? 'on' : ''}">${e}</button>`).join('')}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
        <div><b>Servings</b><div class="hint" style="margin:2px 0 0">How many portions the whole recipe makes</div></div>
        <div class="stepper"><button id="sMinus" aria-label="Fewer">${ic('minus')}</button><b id="sv">${draft.servings}</b><button id="sPlus" aria-label="More">${ic('plus')}</button></div>
      </div>
      <label class="f">Finished dish weight (optional)</label>
      <div style="display:flex;gap:10px;align-items:center"><input id="rcg" type="number" inputmode="decimal" placeholder="e.g. 1450" value="${draft.cookedG || ''}"><b style="color:var(--muted)">g</b></div>
      <p class="hint" style="margin-top:6px">Weigh the whole pot, tray or cake after cooking. Then you can log exactly how many grams you ate.</p>
      <div class="card" style="margin-top:14px" id="totCard"></div>
      ${unmatched ? `<div class="hint" style="color:var(--c)">${ic('triangle-alert', 'sm')} ${unmatched} line${unmatched > 1 ? 's' : ''} couldn't be matched. Tap <b>Find</b> to pick the right food, or remove ${unmatched > 1 ? 'them' : 'it'}.</div>` : ''}
      ${guessed ? `<div class="hint">${ic('info', 'sm')} Amounts marked "guess" were estimated (like "1 cup salsa"). Check them.</div>` : ''}
      <div class="section-label">Ingredients</div>
      <div id="ings"></div>
      <button class="ghost" id="addIng">${ic('circle-plus')}Add ingredient</button>
      <button class="ghost" id="typeList">${ic('list-plus')}Type a list of ingredients</button>
      <label class="f">Notes / steps</label><textarea id="rnotes" placeholder="How to make it" style="min-height:80px">${esc(draft.notes || '')}</textarea>
      ${draft.source ? `<p class="hint">Source: <a href="${esc(draft.source)}" target="_blank" rel="noopener" style="color:var(--accent2)">${esc(draft.source.replace(/^https?:\/\//, '').slice(0, 40))}…</a></p>` : ''}
      <button class="primary" id="rsave">${existing ? 'Save changes' : 'Save meal'}</button>
      ${existing ? `<button class="ghost" id="rlog">${ic('utensils')}Log this meal</button><button class="ghost" id="rdup">${ic('copy')}Duplicate</button><button class="ghost danger" id="rdel">${ic('trash-2')}Delete meal</button>` : ''}`;

    const drawTotals = () => {
      const t = recipeTotals(draft), ps = perServing(draft);
      let cmp = '';
      if (ctx.caption && (ctx.caption.kcal || ctx.caption.p)) {
        const cm = ctx.caption;
        cmp = `<div class="compare"><div><b>Your ingredients</b><div class="v">${r0(ps.kcal)} kcal</div><div class="sub" style="color:var(--p);font-weight:700">${r0(ps.p)} g protein</div><div class="hint" style="margin:4px 0 0">per serving</div></div>
          <div><b>Caption says</b><div class="v">${cm.kcal ? r0(cm.kcal) + ' kcal' : '—'}</div><div class="sub" style="color:var(--p);font-weight:700">${cm.p != null ? r0(cm.p) + ' g protein' : '—'}</div><div class="hint" style="margin:4px 0 0">${draft.servings > 1 ? 'likely per serving' : 'as written'}</div></div></div>`;
      }
      pane.querySelector('#totCard').innerHTML = `
        <div class="donutwrap">${donut(ps)}
          <div style="flex:1;min-width:0"><div class="hint" style="margin:0">Per serving</div><div style="font-size:26px;font-weight:800">${r0(ps.kcal)} <span style="font-size:14px;color:var(--muted)">kcal</span></div>
            ${pills(ps)}<div class="hint" style="margin-top:6px">Whole recipe: ${r0(t.kcal)} kcal · ${r0(t.p)} g protein${draft.cookedG > 0
              ? `<br>Per 100 g cooked: ${r0(t.kcal / draft.cookedG * 100)} kcal · ${r1(t.p / draft.cookedG * 100)} g protein · 1 serving ≈ ${r0(draft.cookedG / draft.servings)} g` : ''}</div></div></div>${cmp}`;
    };
    const drawItems = () => {
      pane.querySelector('#ings').innerHTML = draft.items.length ? draft.items.map((it, i) => {
        if (it.unmatched) return `<div class="ing unmatched">${tile(it)}<div class="mid"><div class="name">${esc(it.raw || it.name)}</div><div class="sub">Not recognised</div></div>
          <button class="findbtn" data-find="${i}">Find</button><button class="del" data-rm="${i}">${ic('x')}</button></div>`;
        const m = itemMacros(it);
        return `<div class="ing ${it.guess ? 'warn' : ''}">${tile(it)}<div class="mid"><div class="name">${esc(it.name)}</div>
          <div class="sub" data-sub="${i}">${r0(m.kcal)} kcal · ${r1(m.p)}P${it.guess ? ' · guess' : ''}</div></div>
          <input type="number" inputmode="decimal" data-amt="${i}" value="${r1(it.amt)}"><span class="unit">${it.mode === 'g' ? 'g' : '×'}</span>
          <button class="del" data-scan="${i}" aria-label="Scan your brand" title="Scan your brand" style="color:var(--blue)">${ic('scan-barcode')}</button><button class="del" data-rm="${i}">${ic('x')}</button></div>`;
      }).join('') : `<div class="empty">No ingredients yet.</div>`;
    };
    drawTotals(); drawItems();

    const syncFields = () => { draft.name = pane.querySelector('#rn').value; draft.notes = pane.querySelector('#rnotes').value; draft.cookedG = parseFloat(pane.querySelector('#rcg').value) || 0; };
    pane.querySelector('#rcg').oninput = () => { syncFields(); drawTotals(); };
    pane.querySelector('#rn').oninput = syncFields;
    pane.querySelector('#rnotes').oninput = syncFields;
    pane.querySelectorAll('[data-emo]').forEach(b => b.onclick = () => {
      draft.e = b.dataset.emo;
      pane.querySelectorAll('[data-emo]').forEach(x => x.classList.toggle('on', x === b));
      const t = pane.querySelector('.tile.lg'); if (t && !draft.img) t.firstChild.textContent = draft.e;
    });
    const setServ = d => { draft.servings = Math.max(1, Math.min(40, draft.servings + d)); pane.querySelector('#sv').textContent = draft.servings; drawTotals(); };
    pane.querySelector('#sMinus').onclick = () => setServ(-1);
    pane.querySelector('#sPlus').onclick = () => setServ(1);

    const ings = pane.querySelector('#ings');
    ings.oninput = e => {
      const i = e.target.dataset.amt; if (i == null) return;
      const it = draft.items[i]; it.amt = parseFloat(e.target.value) || 0; it.guess = false;
      const m = itemMacros(it);
      ings.querySelector(`[data-sub="${i}"]`).textContent = `${r0(m.kcal)} kcal · ${r1(m.p)}P`;
      e.target.closest('.ing').classList.remove('warn');
      drawTotals();
    };
    const pickInto = idx => {
      syncFields();
      const opts = { tabs: ['search', 'scan'], tab: 'search' };
      opts.onPick = food => {
        const ao = {
          cta: idx == null ? 'Add to meal' : 'Use this',
          onDone: (res, f) => {
            const item = itemFromPick(f, res);
            if (idx == null) draft.items.push(item); else draft.items[idx] = item;
            if (f.src === 'off') { upsertFood(f); save(); }
            Sheet.back(2);
          },
        };
        Sheet.push(food.name, p2 => renderAmount(p2, food, ao));
      };
      Sheet.push(idx == null ? 'Add ingredient' : 'Find ingredient', p => renderPicker(p, opts));
    };
    ings.onclick = e => {
      const rm = e.target.closest('[data-rm]');
      if (rm) { draft.items.splice(+rm.dataset.rm, 1); drawItems(); drawTotals(); return; }
      const fd = e.target.closest('[data-find]');
      if (fd) return pickInto(+fd.dataset.find);
      const sc = e.target.closest('[data-scan]');
      if (sc) {
        const i = +sc.dataset.scan;
        syncFields();
        Sheet.push('Scan your brand', p => renderScanner(p, { onFood: f2 => {
          const it = draft.items[i];
          const grams = it.mode === 'g' ? it.amt : (f2.servingG || 100) * (it.amt || 1);
          if (f2.unit === '100g') Object.assign(it, { name: f2.name, e: f2.e, img: f2.img, mode: 'g', amt: r0(grams), base: { k: f2.kcal, p: f2.p, c: f2.c, f: f2.f } });
          else Object.assign(it, { name: f2.name, e: f2.e, img: f2.img, mode: 'x', amt: it.mode === 'x' ? it.amt : 1, label: f2.label, base: { k: f2.kcal, p: f2.p, c: f2.c, f: f2.f } });
          delete it.guess;
          if (f2.src === 'off') upsertFood(f2);
          save(); Sheet.back(); toast(`Matched: ${f2.name}`); vibrate(15);
        } }));
      }
    };
    pane.querySelector('#addIng').onclick = () => pickInto(null);
    pane.querySelector('#typeList').onclick = () => {
      syncFields();
      Sheet.push('Type ingredients', p => {
        p.innerHTML = `<p class="hint" style="margin-top:0">One per line or separated by commas. Use grams, cups, tbsp, tsp or pieces.</p>
          <textarea id="tl" placeholder="250g flour&#10;100g butter&#10;2 eggs&#10;1 cup buttermilk&#10;3 tbsp sugar&#10;1 tsp baking powder" style="min-height:220px"></textarea>
          <button class="primary" id="tlAdd">Add these</button>`;
        p.querySelector('#tlAdd').onclick = () => {
          const res = window.RecipeParser.parse('-\n' + p.querySelector('#tl').value, state.foods);
          if (!res.items.length) return toast('Write amounts like "250g flour" or "2 eggs"');
          res.items.forEach(pi => draft.items.push(itemFromParsed(pi)));
          const miss = res.items.filter(pi => !pi.matched).length;
          toast(`Added ${res.items.length - miss} ingredient${res.items.length - miss === 1 ? '' : 's'}${miss ? ` · ${miss} to check` : ''}`);
          Sheet.back();
        };
        setTimeout(() => p.querySelector('#tl').focus(), 350);
        return null;
      });
    };

    pane.querySelector('#rsave').onclick = () => {
      syncFields();
      if (!draft.name.trim()) return toast('Give the meal a name');
      draft.items = draft.items.filter(i => !i.unmatched);
      if (!draft.items.length) return toast('Add at least one ingredient');
      draft.items.forEach(i => delete i.guess);
      if (existing) Object.assign(existing, draft);
      else state.recipes.push({ ...draft, id: uid(), lastUsed: Date.now() });
      save(); renderFoods(); Sheet.close(); toast(existing ? 'Meal updated' : `Saved "${draft.name}"`); vibrate(15);
      if (!existing) { segment = 'meals'; renderFoods(); }
    };
    if (existing) {
      pane.querySelector('#rlog').onclick = () => {
        syncFields();
        const meal = defaultMeal();
        const ao = { cta: `Add to ${meal}`, onDone: (res, f) => logEntry(meal, f, res) };
        Sheet.push(existing.name, p => renderAmount(p, recipeAsFood(existing), ao));
      };
      pane.querySelector('#rdup').onclick = () => {
        syncFields();
        const copy = { ...JSON.parse(JSON.stringify(draft)), id: uid(), name: `${draft.name} (copy)`, lastUsed: Date.now() };
        copy.items = copy.items.filter(i => !i.unmatched);
        state.recipes.push(copy); save(); renderFoods(); toast('Duplicated');
        openRecipeEditor(copy.id);
      };
      pane.querySelector('#rdel').onclick = () => {
        if (!confirmDelete()) return;
        state.recipes = state.recipes.filter(r => r.id !== existing.id);
        save(); renderFoods(); Sheet.close(); toast('Meal deleted');
      };
    }
    return null;
  }
  function defaultMeal() { const h = new Date().getHours(); return h < 11 ? 'Breakfast' : h < 16 ? 'Lunch' : h < 21 ? 'Dinner' : 'Snacks'; }

  // =====================================================================
  //  Import from TikTok / Instagram / caption
  // =====================================================================
  async function fetchTikTok(url) {
    const r = await fetch('https://www.tiktok.com/oembed?url=' + encodeURIComponent(url));
    if (!r.ok) throw new Error('tiktok');
    const j = await r.json();
    return { caption: j.title || '', thumb: j.thumbnail_url || null, author: j.author_name || '' };
  }

  function openImport(prefill = {}) {
    let thumb = null;
    Sheet.open('Import from video', pane => {
      pane.innerHTML = `
        <div class="card">
          <b>How it works</b>
          <p class="hint" style="margin-top:6px"><b>TikTok:</b> tap Share → Copy link, then paste it below and tap <i>Get caption</i>. On Android, you can also share the video straight to this app.<br>
          <b>Instagram:</b> Instagram doesn't let apps read captions. Copy the caption text and paste it in the box below.<br>
          The app finds ingredients with amounts (like "200g chicken" or "2 cups rice") and adds up the macros.</p>
        </div>
        <label class="f">Video link</label>
        <div style="display:flex;gap:10px"><input id="iu" inputmode="url" placeholder="https://www.tiktok.com/@…/video/…" value="${esc(prefill.url || '')}">
          <button class="add" id="ig" style="padding:0 14px;white-space:nowrap">Get caption</button></div>
        <div id="ithumb"></div>
        <label class="f">Caption / recipe text</label>
        <textarea id="it" placeholder="Paste the caption here, e.g.&#10;200g chicken breast&#10;1 cup rice&#10;1 tbsp olive oil&#10;Serves 2">${esc(prefill.text || '')}</textarea>
        <button class="primary" id="ip">${ic('sparkles')}Read ingredients</button>`;
      const iu = pane.querySelector('#iu'), it = pane.querySelector('#it'), ig = pane.querySelector('#ig');
      const getCaption = async () => {
        const url = iu.value.trim();
        if (!url) return toast('Paste a link first');
        if (/instagram\.com/i.test(url)) return toast("Instagram doesn't share captions with apps. Copy the caption and paste it below.");
        if (!/tiktok\.com/i.test(url)) return toast('Paste a TikTok link, or paste the caption text below');
        ig.disabled = true; ig.textContent = '…';
        try {
          const res = await fetchTikTok(url);
          if (!pane.isConnected) return;
          if (res.caption) it.value = res.caption + (it.value ? '\n' + it.value : '');
          thumb = res.thumb;
          pane.querySelector('#ithumb').innerHTML = res.thumb ? `<div style="display:flex;gap:12px;align-items:center;margin-top:12px">
            <img src="${esc(res.thumb)}" alt="" style="width:64px;height:84px;object-fit:cover;border-radius:12px" onerror="this.remove()">
            <div class="hint" style="margin:0">Got the caption${res.author ? ' from <b>' + esc(res.author) + '</b>' : ''}. If the ingredients are only in the video or the comments, add them to the box below.</div></div>` : '';
          toast(res.caption ? 'Caption loaded' : 'This video has no caption text');
        } catch (e) {
          toast("Couldn't load that video. Paste the caption instead.");
        } finally { if (ig.isConnected) { ig.disabled = false; ig.textContent = 'Get caption'; } }
      };
      ig.onclick = getCaption;
      pane.querySelector('#ip').onclick = () => {
        const text = it.value.trim();
        if (!text) return toast('Paste the caption first');
        const res = window.RecipeParser.parse(text, state.foods);
        if (!res.items.length) return toast("Couldn't find ingredients with amounts in that text");
        const items = res.items.map(itemFromParsed);
        const firstEmoji = (items.find(i => !i.unmatched && i.mode === 'g' && i.amt >= 80) || items.find(i => !i.unmatched) || {}).e;
        const draft = { id: null, name: res.title === 'Imported meal' ? '' : res.title, e: RECIPE_EMOJIS.includes(firstEmoji) ? firstEmoji : '🍲',
          img: thumb || undefined, servings: res.servings || 1, items, notes: '', source: iu.value.trim() };
        openRecipeEditor(null, draft, { imported: true, caption: res.captionMacros, push: true });
      };
      if (prefill.autoFetch && prefill.url && /tiktok\.com/i.test(prefill.url)) setTimeout(getCaption, 300);
      return null;
    });
  }

  // =====================================================================
  //  FOOD tab
  // =====================================================================
  let segment = 'meals', allCat = null, allFlt = null;
  function renderFoods() {
    $('#foodSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.seg === segment));
    const q = ($('#foodSearch2').value || '').trim().toLowerCase();
    if (segment === 'all') {
      const chipsRow = filterChips(allFlt);
      if (allFlt && !allCat) {
        const F = FILTER[allFlt];
        const list = DB.map((d, i) => [fromDb(d), i]).filter(([f, i]) => passes(f, allFlt) && (!q || dbMatch(DB[i], q)))
          .sort((a, b) => F.score(b[0]) - F.score(a[0])).slice(0, 80);
        $('#foodList').innerHTML = chipsRow + `<div class="section-label">${esc(F.label)} · best first</div><div class="list-card">` + list.map(([f, i]) => `
          <button class="foodrow" data-db="${i}"><div class="left">${tile(f)}<div style="min-width:0"><div class="name">${esc(f.name)}</div><div class="sub">${foodSub(f)}</div>${macroBar(f)}</div></div>${CHEV}</button>`).join('') + '</div>';
        return;
      }
      if (!q && !allCat) {
        $('#foodList').innerHTML = chipsRow + `<p class="hint" style="margin-top:10px">${DB.length} foods built in. Tap a category or a filter, or search above.</p><div class="catgrid stagger">` +
          CATS.map(c => `<button class="catbtn" data-cat="${esc(c)}">${catIcon(c, 'lg')}<b>${esc(c)}</b><span>${DB.filter(d => d.cat === c).length} foods</span></button>`).join('') + '</div>';
        return;
      }
      const list = DB.map((d, i) => [d, i]).filter(([d]) => (!allCat || d.cat === allCat) && (!q || dbMatch(d, q)) && passes(fromDb(d), allFlt)).sort((a, b) => a[0].n.localeCompare(b[0].n));
      $('#foodList').innerHTML = chipsRow + (allCat ? `<button class="chip" data-allback style="margin:10px 0">${ic('chevron-left')}${esc(allCat)}</button>` : '') +
        `<div class="list-card">` + (list.length ? list.slice(0, 200).map(([d, i]) => `
        <button class="foodrow" data-db="${i}"><div class="left">${tile({ name: d.n, e: d.e })}<div style="min-width:0"><div class="name">${esc(d.n)}</div><div class="sub">${foodSub(fromDb(d))}</div>${macroBar(fromDb(d))}</div></div>${CHEV}</button>`).join('')
        : `<div class="empty" style="padding:14px 4px">No built-in food matches. Try the online search when adding food.</div>`) + `</div>`;
      return;
    }
    if (segment === 'meals') {
      const list = [...state.recipes].filter(r => r.name.toLowerCase().includes(q)).sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0) || a.name.localeCompare(b.name));
      $('#foodList').innerHTML = `<div class="stagger">` + (list.length ? list.map(r => `
        <button class="mealcard" data-recipe="${r.id}">${tile(r, 'lg')}<div style="min-width:0;flex:1"><div class="name">${esc(r.name)}</div>
          <div class="sub">${r.items.length} ingredients · makes ${r.servings} serving${r.servings > 1 ? 's' : ''}</div>${pills(perServing(r))}</div>${CHEV}</button>`).join('')
        : `<div class="empty" style="padding:14px 4px">No meals yet. Tap + New, or import one from a video.</div>`) + `</div>`;
    } else {
      const list = [...state.foods].sort((a, b) => a.name.localeCompare(b.name)).filter(f => f.name.toLowerCase().includes(q));
      $('#foodList').innerHTML = `<div class="list-card">` + (list.length ? list.map(f => `
        <button class="foodrow" data-edit="${f.id}"><div class="left">${tile(f)}<div style="min-width:0"><div class="name">${esc(f.name)}</div><div class="sub">${foodSub(f)}${f.barcode ? ' · barcode saved' : ''}</div></div></div>${CHEV}</button>`).join('')
        : `<div class="empty" style="padding:14px 4px">No foods yet.</div>`) + `</div>`;
    }
  }
  $('#foodSeg').onclick = e => { const b = e.target.closest('[data-seg]'); if (b) { segment = b.dataset.seg; renderFoods(); } };
  $('#foodSearch2').oninput = renderFoods;
  $('#foodList').onclick = e => {
    const fb = e.target.closest('[data-flt]'); if (fb) { allFlt = allFlt === fb.dataset.flt ? null : fb.dataset.flt; renderFoods(); vibrate(8); return; }
    const c = e.target.closest('[data-cat]'); if (c) { allCat = c.dataset.cat; renderFoods(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.target.closest('[data-allback]')) { allCat = null; renderFoods(); return; }
    const dbb = e.target.closest('[data-db]'); if (dbb) return openDbFood(DB[+dbb.dataset.db]);
    const r = e.target.closest('[data-recipe]'); if (r) return openRecipeEditor(r.dataset.recipe);
    const f = e.target.closest('[data-edit]'); if (f) Sheet.open('Edit food', p => renderFoodEditor(p, f.dataset.edit));
  };
  $('#newBtn').onclick = () => segment === 'meals' ? openRecipeEditor(null) : Sheet.open('New food', p => renderFoodEditor(p, null));
  function openDbFood(d) {
    const food = fromDb(d), meal = defaultMeal();
    const ao = { cta: `Add to ${meal}`, onDone: (res, f) => logEntry(meal, f, res) };
    Sheet.open(d.cat, pane => {
      renderAmount(pane, food, ao);
      const cur = ao.swap || food;
      const saved = state.foods.some(f => f.name.toLowerCase() === cur.name.toLowerCase());
      pane.insertAdjacentHTML('beforeend', `<button class="ghost" id="savemine" ${saved ? 'disabled' : ''}>${ic('star')}${saved ? 'Already in My foods' : 'Save to My foods'}</button>`);
      pane.querySelector('#savemine').onclick = e => { upsertFood(ao.swap || food); save(); renderFoods(); const b = e.currentTarget; b.innerHTML = `${ic('star')}Saved to My foods`; b.disabled = true; toast('Saved to My foods'); };
      return null;
    });
  }
  $('#importHero').onclick = () => openImport();
  $('#scanTab').onclick = () => openAdd(defaultMeal(), 'scan');

  // =====================================================================
  //  WEIGHT
  // =====================================================================
  function weightSeries() {
    return Object.entries(state.weights).map(([k, v]) => ({ k, v, t: parseKey(k).getTime() })).sort((a, b) => a.t - b.t);
  }
  function avgBetween(series, endKey, days) {
    const end = parseKey(endKey).getTime(), start = end - (days - 1) * 864e5;
    const pts = series.filter(p => p.t >= start && p.t <= end);
    return pts.length ? pts.reduce((s, p) => s + p.v, 0) / pts.length : null;
  }
  function renderWeight() {
    const s = weightSeries(), tk = todayKey();
    if (state.weights[tk]) $('#weightInput').value = state.weights[tk];
    const now = avgBetween(s, tk, 7), prev = avgBetween(s, addDays(tk, -7), 7);
    $('#avgNow').textContent = now ? r1(now) : '–';
    if (now && prev) {
      const d = now - prev, pct = (d / prev) * 100;
      $('#avgChange').textContent = (d > 0 ? '+' : '') + r1(d);
      $('#avgPct').textContent = (pct > 0 ? '+' : '') + r1(pct) + '%';
      $('#rateHint').textContent = pct > 0 ? 'Average went up this week. If that keeps happening for 2 weeks, eat about 100–200 kcal less.'
        : pct > -0.25 ? 'Losing slowly. If this holds for 2 weeks, eat about 100–200 kcal less.'
        : pct >= -0.75 ? 'Right on track: about 0.25–0.75% a week is a good pace.'
        : 'Losing fast. Eat a bit more (around 100–200 kcal) to protect your muscle and energy.';
    } else {
      $('#avgChange').textContent = '–'; $('#avgPct').textContent = '–';
      $('#rateHint').textContent = 'Log your weight for about 2 weeks to see your weekly rate.';
    }
    const svg = $('#weightChart');
    const recent = s.filter(p => p.t >= Date.now() - 30 * 864e5);
    if (recent.length < 2) svg.innerHTML = `<text x="160" y="90" fill="#8d97a7" font-size="12" text-anchor="middle">Add a few weigh-ins to see a chart</text>`;
    else {
      const W = 320, H = 170, pad = 22;
      const vs = recent.map(p => p.v), lo = Math.min(...vs) - 0.4, hi = Math.max(...vs) + 0.4;
      const t0 = recent[0].t, t1 = recent[recent.length - 1].t;
      const x = t => pad + ((t - t0) / Math.max(t1 - t0, 1)) * (W - pad * 2);
      const y = v => H - pad - ((v - lo) / (hi - lo)) * (H - pad * 2);
      const avg = recent.map(p => ({ t: p.t, v: avgBetween(s, p.k, 7) }));
      const line = avg.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
      const area = `${line} L${x(t1).toFixed(1)},${H - pad} L${x(t0).toFixed(1)},${H - pad} Z`;
      svg.innerHTML = `<defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ddc97" stop-opacity=".35"/><stop offset="1" stop-color="#3ddc97" stop-opacity="0"/></linearGradient></defs>
        <text x="${pad}" y="14" fill="#8d97a7" font-size="10">${r1(hi - 0.4)} kg</text>
        <text x="${pad}" y="${H - 6}" fill="#8d97a7" font-size="10">${r1(lo + 0.4)} kg</text>
        <path d="${area}" fill="url(#wg)"/>
        ${recent.map(p => `<circle cx="${x(p.t).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="3" fill="#5aa9ff" opacity=".5"/>`).join('')}
        <path class="line" d="${line}" fill="none" stroke="#3ddc97" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    $('#weightList').innerHTML = s.length ? [...s].reverse().slice(0, 30).map(p => `
      <div class="entry"><div class="left">${itile('scale', 'var(--teal)')}<div><div class="name">${r1(p.v)} kg</div><div class="sub">${dayLabel(p.k)}</div></div></div>
        <button class="del" data-wdel="${p.k}" aria-label="Remove">${ic('x')}</button></div>`).join('')
      : `<div class="empty" style="padding:14px 4px">No weigh-ins yet.</div>`;
  }
  $('#saveWeight').onclick = () => {
    const v = parseFloat($('#weightInput').value);
    if (!(v > 20 && v < 400)) return toast('Enter your weight in kg');
    state.weights[todayKey()] = v; save(); renderWeight(); toast('Weight saved'); vibrate(15);
  };
  $('#weightList').onclick = e => {
    const b = e.target.closest('[data-wdel]');
    if (b) { delete state.weights[b.dataset.wdel]; save(); renderWeight(); }
  };

  // =====================================================================
  //  GOALS & BACKUP
  // =====================================================================
  function renderGoals() {
    const g = state.goals;
    $('#gK').value = g.kcal; $('#gP').value = g.p; $('#gC').value = g.c; $('#gF').value = g.f; $('#gW').value = g.w || 8;
    calcGoal();
    const c = state.calc || {};
    const lastW = weightSeries().slice(-1)[0];
    $('#cW').value = c.w || (lastW ? lastW.v : '');
    $('#cH').value = c.h || ''; $('#cA').value = c.a || ''; $('#cS').value = c.s || 'm';
    if (c.act) $('#cAct').value = c.act;
    if (c.goal != null) $('#cGoal').value = c.goal;
    runCalc();
  }
  function calcGoal() {
    const v = s => parseFloat($(s).value) || 0;
    const fromMacros = r0(v('#gP') * 4 + v('#gC') * 4 + v('#gF') * 9);
    const diff = fromMacros - v('#gK');
    $('#gCalc').innerHTML = `<b>${fromMacros} kcal</b><span>from your macros${Math.abs(diff) > 60 ? ` · ${diff > 0 ? '+' : ''}${diff} vs calorie goal` : ' · matches your calorie goal ✓'}</span>`;
  }
  ['#gK', '#gP', '#gC', '#gF'].forEach(s => $(s).addEventListener('input', calcGoal));
  $('#saveGoals').onclick = () => {
    const v = s => Math.max(0, parseFloat($(s).value) || 0);
    state.goals = { kcal: v('#gK'), p: v('#gP'), c: v('#gC'), f: v('#gF'), w: Math.min(16, Math.max(1, v('#gW') || 8)) };
    save(); renderToday(); toast('Goals saved'); vibrate(15);
  };

  let calcResult = null;
  function runCalc() {
    const w = num($('#cW').value), h = num($('#cH').value), a = num($('#cA').value), sx = $('#cS').value;
    const act = num($('#cAct').value), rate = num($('#cGoal').value);
    state.calc = { w: $('#cW').value, h: $('#cH').value, a: $('#cA').value, s: sx, act: $('#cAct').value, goal: $('#cGoal').value };
    if (!(w > 30 && h > 120 && a > 10)) { $('#calcOut').innerHTML = '<p class="hint">Fill in weight, height and age to get your numbers.</p>'; calcResult = null; return; }
    const bmr = 10 * w + 6.25 * h - 5 * a + (sx === 'm' ? 5 : -161);
    const tdee = bmr * act;
    const kcal = Math.round((tdee + (rate * w * 7700) / 7) / 10) * 10;
    const p = Math.round(w * 2), f = Math.round(w * 0.8);
    const c = Math.max(0, Math.round((kcal - p * 4 - f * 9) / 4));
    calcResult = { kcal, p, c, f };
    $('#calcOut').innerHTML = `
      <div class="compare"><div><b>Maintenance</b><div class="v">${Math.round(tdee / 10) * 10}</div><div class="hint" style="margin:2px 0 0">kcal / day</div></div>
        <div><b>Your target</b><div class="v" style="color:var(--accent)">${kcal}</div><div class="hint" style="margin:2px 0 0">kcal / day</div></div></div>
      ${pills({ kcal, p, c, f })}
      ${a < 18 ? '<p class="hint" style="color:var(--c)">Under 18: keep the cut slow (0.5% a week or less) and don\'t go below this. Your body is still developing.</p>' : ''}`;
  }
  ['#cW', '#cH', '#cA', '#cS', '#cAct', '#cGoal'].forEach(id => $(id).addEventListener('input', () => { runCalc(); save(); }));
  $('#applyCalc').onclick = () => {
    if (!calcResult) return toast('Fill in the calculator first');
    $('#gK').value = calcResult.kcal; $('#gP').value = calcResult.p; $('#gC').value = calcResult.c; $('#gF').value = calcResult.f;
    calcGoal(); $('#saveGoals').click();
  };

  // ---- Me tab sections ----
  let meSection = 'weight';
  function renderMe() {
    $('#meSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.me === meSection));
    ['weight', 'goals', 'data'].forEach(k => { $('#me-' + k).hidden = k !== meSection; });
    if (meSection === 'weight') { renderWeight(); renderWeekAvg(); }
    if (meSection === 'goals') renderGoals();
    if (meSection === 'data') renderStorage();
  }
  function applyTheme() {
    const t = state.theme || 'system';
    if (t === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    $('#themeSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.theme === t));
  }
  $('#themeSeg').onclick = e => { const b = e.target.closest('[data-theme]'); if (b) { state.theme = b.dataset.theme; save(); applyTheme(); vibrate(8); } };
  applyTheme();
  $('#meSeg').onclick = e => { const b = e.target.closest('[data-me]'); if (b) { meSection = b.dataset.me; renderMe(); } };
  function renderWeekAvg() {
    const days = Array.from({ length: 7 }, (_, i) => addDays(todayKey(), -i)).map(k => state.days[k]).filter(d => d && d.entries.length);
    const n = days.length || 1;
    const t = days.reduce((a, d) => { const x = totals(d.entries); return { kcal: a.kcal + x.kcal, p: a.p + x.p, w: a.w + (d.water || 0) }; }, { kcal: 0, p: 0, w: 0 });
    $('#weekAvg').innerHTML = `<div class="stat"><b>${r0(t.kcal / n)}</b><span>kcal / day</span></div><div class="stat"><b>${r0(t.p / n)} g</b><span>protein / day</span></div>
      <div class="stat"><b>${days.length}/7</b><span>days logged</span></div>`;
  }
  async function renderStorage() {
    let msg = 'Everything is saved only on this phone, inside the app. Nothing is uploaded anywhere.';
    try {
      if (navigator.storage && navigator.storage.persisted) {
        const ok = await navigator.storage.persisted();
        msg += ok ? ' Your phone has marked it as protected storage.' : ' Keep the app on your home screen and export a backup every few weeks.';
      }
    } catch (e) { /* not supported */ }
    const kb = Math.round((localStorage.getItem(KEY) || '').length / 1024);
    $('#storageInfo').textContent = `${msg} (${kb} KB used.) Deleting the app or clearing browser data deletes it, so keep a backup.`;
  }

  $('#exportBtn').onclick = async () => {
    const json = JSON.stringify(state, null, 2), name = `macros-backup-${todayKey()}.json`;
    try {
      const file = new File([json], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Macros backup' }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#importBtn').onclick = () => $('#importFile').click();
  $('#importFile').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const s = JSON.parse(await file.text());
      if (!s || typeof s !== 'object' || !s.goals) throw new Error('bad');
      state = migrate(s); save(); renderAll(); toast('Backup restored');
    } catch (err) { toast('That file is not a valid backup'); }
    e.target.value = '';
  };
  $('#resetBtn').onclick = () => {
    if (!confirmDelete()) return;
    state = freshState(); save(); current = todayKey(); renderAll(); toast('Everything reset');
  };

  // =====================================================================
  //  NOTES
  // =====================================================================
  function renderNotes() {
    const q = ($('#noteSearch').value || '').toLowerCase();
    const notes = state.notes.filter(n => (n.title + ' ' + n.body).toLowerCase().includes(q))
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updated - a.updated);
    const dayNotes = Object.entries(state.days).filter(([k, d]) => d.note && d.note.trim() && d.note.toLowerCase().includes(q))
      .sort((a, b) => b[0].localeCompare(a[0])).slice(0, 30);
    let html = notes.map(n => `<button class="note" data-note="${n.id}"><div class="t">${n.pinned ? ic('pin') : ''}${esc(n.title || 'Untitled')}</div>
      ${n.body ? `<div class="b">${esc(n.body)}</div>` : ''}<div class="d">${new Date(n.updated).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</div></button>`).join('');
    if (dayNotes.length) html += `<div class="section-label">Daily notes</div>` + dayNotes.map(([k, d]) => `<button class="note daynote" data-daynote="${k}">
      <div class="t">${ic('calendar-days')}${dayLabel(k)}</div><div class="b">${esc(d.note)}</div></button>`).join('');
    $('#noteList').innerHTML = `<div class="stagger">${html || '<div class="empty" style="padding:14px 4px">No notes yet. Use them for ideas, PRs, recipes to try, how your cut is going…</div>'}</div>`;
  }
  function openNote(id) {
    let n = id ? state.notes.find(x => x.id === id) : null;
    Sheet.open(n ? 'Note' : 'New note', pane => {
      pane.innerHTML = `<input class="note-title" id="nt" placeholder="Title" value="${esc(n ? n.title : '')}">
        <div class="chips" style="margin:4px 0 8px"><button class="chip ${n && n.pinned ? 'on' : ''}" id="npin">${ic('pin')}Pin</button>
          ${n ? `<button class="chip" id="ndel" style="color:var(--danger)">${ic('trash-2')}Delete</button>` : ''}</div>
        <textarea class="note-body" id="nb" placeholder="Write anything…">${esc(n ? n.body : '')}</textarea>`;
      const commit = () => {
        const title = pane.querySelector('#nt').value, body = pane.querySelector('#nb').value;
        if (!n && !title.trim() && !body.trim()) return;
        if (!n) { n = { id: uid(), title: '', body: '', pinned: false, created: Date.now() }; state.notes.push(n); }
        Object.assign(n, { title, body, updated: Date.now() });
        save(); renderNotes();
      };
      let t;
      pane.querySelector('#nt').oninput = pane.querySelector('#nb').oninput = () => { clearTimeout(t); t = setTimeout(commit, 250); };
      pane.querySelector('#npin').onclick = e => { commit(); if (!n) return toast('Write something first'); n.pinned = !n.pinned; e.currentTarget.classList.toggle('on', n.pinned); save(); renderNotes(); };
      const del = pane.querySelector('#ndel');
      if (del) del.onclick = () => { if (!confirmDelete()) return; state.notes = state.notes.filter(x => x !== n); save(); renderNotes(); Sheet.close(); toast('Note deleted'); };
      if (!n) setTimeout(() => pane.querySelector('#nt').focus(), 400);
      return () => { clearTimeout(t); commit(); };
    });
  }
  $('#newNote').onclick = () => openNote(null);
  $('#noteSearch').oninput = renderNotes;
  $('#noteList').onclick = e => {
    const b = e.target.closest('[data-note]'); if (b) return openNote(b.dataset.note);
    const d = e.target.closest('[data-daynote]'); if (d) { current = d.dataset.daynote; showView('today'); setTimeout(() => $('#dayNote').scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); }
  };

  // =====================================================================
  //  Swipe down to close the sheet
  // =====================================================================
  (function sheetDrag() {
    const sheet = $('#sheet'), body = $('#sheetBody');
    let y0 = null, dy = 0, t0 = 0, active = false;
    sheet.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      const fromHandle = e.target.closest('.grab-zone, .sh-head');
      const atTop = body.scrollTop <= 0 && !e.target.closest('input, textarea, select, .scanbox');
      if (!fromHandle && !atTop) return;
      y0 = e.touches[0].clientY; dy = 0; t0 = Date.now(); active = false;
    }, { passive: true });
    sheet.addEventListener('touchmove', e => {
      if (y0 == null) return;
      dy = e.touches[0].clientY - y0;
      if (!active && dy > 8) { active = true; sheet.classList.add('dragging'); }
      if (!active) { if (dy < -4) y0 = null; return; }
      e.preventDefault();
      const d = Math.max(0, dy);
      sheet.style.transform = `translateY(${d}px)`;
      $('#backdrop').style.opacity = String(Math.max(0.15, 1 - d / 500));
    }, { passive: false });
    const end = () => {
      if (y0 == null) return;
      const v = dy / Math.max(Date.now() - t0, 1);
      sheet.classList.remove('dragging'); $('#backdrop').style.opacity = '';
      if (active && (dy > 130 || (dy > 50 && v > 0.6))) {
        sheet.style.transform = ''; Sheet.close(); vibrate(8);
      } else sheet.style.transform = '';
      y0 = null; active = false;
    };
    sheet.addEventListener('touchend', end);
    sheet.addEventListener('touchcancel', end);
  })();

  // =====================================================================
  //  Tabs, startup, share target
  // =====================================================================
  function showView(view) {
    document.querySelectorAll('.tab[data-view]').forEach(x => x.classList.toggle('active', x.dataset.view === view));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    if (view === 'me') renderMe();
    if (view === 'notes') renderNotes();
    if (view === 'today') { lastRendered.day = null; renderToday(); }
    if (view === 'foods') renderFoods();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tab[data-view]').forEach(t => t.onclick = () => showView(t.dataset.view));

  function renderAll() { renderToday(); renderFoods(); renderNotes(); renderMe(); }
  // ask the phone to protect this app's storage from automatic cleanup
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* not supported */ }
  renderAll();

  // A TikTok / Instagram share opens the app as ./?title=..&text=..&url=..
  (function handleShare() {
    const qs = new URLSearchParams(location.search);
    if (!qs.has('text') && !qs.has('url') && !qs.has('title')) return;
    const blob = [qs.get('title'), qs.get('text'), qs.get('url')].filter(Boolean).join('\n');
    const link = (blob.match(/https?:\/\/\S+/) || [])[0] || '';
    const text = blob.replace(/https?:\/\/\S+/g, '').trim();
    history.replaceState(null, '', location.pathname);
    showView('foods');
    setTimeout(() => openImport({ url: link, text, autoFetch: true }), 250);
  })();

  let lastToday = todayKey();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && todayKey() !== lastToday) { lastToday = todayKey(); current = lastToday; renderAll(); }
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.register('sw.js').then(reg => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
    // a new version took over: reload once (but never in the middle of adding something)
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloading) return;
      const go = () => { reloading = true; location.reload(); };
      if (!Sheet.isOpen()) go();
      else toast('App updated', { label: 'Reload', fn: go });
    });
  }

  // exposed for testing
  window.__macros = { get state() { return state; }, openImport, openAdd, Sheet };
})();
