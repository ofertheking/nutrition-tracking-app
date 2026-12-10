// Reads a recipe caption (TikTok / Instagram / anything pasted) and pulls out
// ingredients with amounts, the servings count and any macros the caption states.
(function () {
  'use strict';

  const FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };

  // unit words -> canonical unit
  const UNIT_WORDS = [
    ['kg', ['kg', 'kgs', 'kilo', 'kilos', 'kilogram', 'kilograms', 'קילו']],
    ['g', ['g', 'gr', 'grs', 'gm', 'gms', 'gram', 'grams', 'grammes', 'גרם', "ג'", 'ג']],
    ['l', ['l', 'liter', 'liters', 'litre', 'litres', 'ליטר']],
    ['ml', ['ml', 'mls', 'milliliter', 'milliliters', 'millilitre', 'מל', 'מ"ל']],
    ['lb', ['lb', 'lbs', 'pound', 'pounds']],
    ['oz', ['oz', 'ozs', 'ounce', 'ounces']],
    ['cup', ['cup', 'cups', 'c', 'כוס', 'כוסות']],
    ['tbsp', ['tbsp', 'tbsps', 'tbs', 'tbl', 'tablespoon', 'tablespoons', 'T', 'כף', 'כפות']],
    ['tsp', ['tsp', 'tsps', 'teaspoon', 'teaspoons', 't', 'כפית', 'כפיות']],
    ['scoop', ['scoop', 'scoops', 'סקופ', 'סקופים']],
    ['can', ['can', 'cans', 'tin', 'tins', 'קופסה', 'קופסת']],
    ['pc', ['piece', 'pieces', 'pc', 'pcs', 'slice', 'slices', 'clove', 'cloves', 'large', 'medium', 'small', 'whole', 'x', 'יח', "יח'"]],
  ];
  const UNIT_MAP = new Map();
  UNIT_WORDS.forEach(([u, words]) => words.forEach(w => UNIT_MAP.set(w, u)));
  const unitAlt = [...UNIT_MAP.keys()].sort((a, b) => b.length - a.length)
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');

  const NUM = '(\\d+\\s+\\d+\\s*\\/\\s*\\d+|\\d+\\s*\\/\\s*\\d+|\\d+[½¼¾⅓⅔⅛]|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔⅛])';
  // number, optional "-" range, optional unit; the unit must end at a non-letter
  const QTY_RE = new RegExp(NUM + '(?:\\s*(?:-|–|to)\\s*' + NUM + ')?\\s*(' + unitAlt + ')?(?![\\p{L}])', 'iu');

  function toNumber(s) {
    if (!s) return NaN;
    s = s.trim();
    if (FRACTIONS[s] !== undefined) return FRACTIONS[s];
    let m = s.match(/^(\d+)([½¼¾⅓⅔⅛])$/);
    if (m) return +m[1] + FRACTIONS[m[2]];
    m = s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) return +m[1] + m[2] / m[3];
    m = s.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (m) return m[1] / m[2];
    return parseFloat(s.replace(',', '.'));
  }

  // alias index, longest first so "cream cheese" beats "cream"
  let INDEX = null;
  function buildIndex(extraFoods) {
    const list = [];
    (window.FOOD_DB || []).forEach(item => item.a.concat([item.n.toLowerCase()]).forEach(a => list.push({ a: a.toLowerCase(), item, src: 'db' })));
    (extraFoods || []).forEach(food => list.push({ a: food.name.toLowerCase(), item: food, src: 'mine' }));
    list.sort((x, y) => y.a.length - x.a.length);
    return list.map(e => ({ ...e, re: new RegExp('(?:^|[^\\p{L}\\p{N}])' + e.a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}])', 'iu') }));
  }

  function matchFood(text) {
    for (const e of INDEX) if (e.re.test(text)) return e;
    return null;
  }

  function gramsFor(item, qty, unit) {
    switch (unit) {
      case 'g': case 'ml': return { g: qty };
      case 'kg': case 'l': return { g: qty * 1000 };
      case 'oz': return { g: qty * 28.35 };
      case 'lb': return { g: qty * 453.6 };
      case 'cup': return { g: qty * (item.cup || 240), guess: !item.cup };
      case 'tbsp': return { g: qty * (item.tbsp || 15), guess: !item.tbsp };
      case 'tsp': return { g: qty * (item.tsp || (item.tbsp ? item.tbsp / 3 : 5)), guess: !item.tsp && !item.tbsp };
      case 'scoop': return { g: qty * (item.scoop || 30), guess: !item.scoop };
      case 'can': return { g: qty * (item.can || item.pc || 240), guess: !item.can && !item.pc };
      default:
        if (item.pc) return { g: qty * item.pc };
        if (qty >= 10) return { g: qty, guess: true }; // "200 chicken" probably means grams
        return { g: qty * 100, guess: true };
    }
  }

  function cleanText(raw) {
    return raw
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/[#@][\p{L}\p{N}_]+/gu, ' ')
      .replace(/\r/g, '');
  }

  function splitLines(text) {
    return text
      .split(/\n|•|·|▪️?|◾|◽|✅|✔️?|☑️?|➡️?|→|;|\s\|\s|,\s+(?=[\d½¼¾⅓⅔⅛])|\s-\s(?=[\d½¼¾⅓⅔⅛])|\s(?:and|with|plus|\+|&)\s(?=[\d½¼¾⅓⅔⅛])/iu)
      .map(s => s.replace(/^[\s\-–*+>\d.)]*?(?=[\d½¼¾⅓⅔⅛]|\p{L})/u, m => m.replace(/^\s*(?:\d+[.)]\s+|[-–*+>]\s*)/, ''))
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  }

  const NOT_POWDER = '(?!\\s*(?:powder|shake|bar|isolate|whey|pudding|yog))';
  const MACRO_LINE = new RegExp('(calories|kcal|\\bcals?\\b|macros|\\bprotein\\s*[:\\-=]?\\s*\\d|\\d+\\s*g?\\s*(of\\s+)?(protein' + NOT_POWDER + '|carbs?|fats?|fiber)\\b|\\bcarbs?\\s*[:\\-=]?\\s*\\d|\\bfats?\\s*[:\\-=]\\s*\\d|\\d+\\s*[pcf]\\b.*\\d+\\s*[pcf]\\b)', 'i');
  const INSTRUCTION = /^(preheat|bake|cook|mix|stir|add|combine|blend|pour|heat|serve|place|let|top|season|whisk|fold|grill|air ?fry|boil|simmer|chop|slice|cut|enjoy|step|instructions|method|directions|ingredients|recipe|full recipe|save|follow|comment|link)\b/i;

  function findNumber(text, patterns) {
    for (const re of patterns) { const m = text.match(re); if (m) return parseFloat(m[1]); }
    return null;
  }

  function captionMacros(text) {
    const kcal = findNumber(text, [/(\d{2,4})\s*(?:kcal|cals?\b|calories)/i, /(?:calories|kcal|cals)\s*[:\-=]?\s*(\d{2,4})/i]);
    const p = findNumber(text, [new RegExp('(\\d{1,3}(?:\\.\\d)?)\\s*g?\\s*(?:of\\s+)?protein' + NOT_POWDER, 'i'), /protein\s*[:\-=]?\s*(\d{1,3}(?:\.\d)?)/i, /(\d{1,3})\s*p\b/i]);
    const c = findNumber(text, [/(\d{1,3}(?:\.\d)?)\s*g?\s*carbs?/i, /carbs?\s*[:\-=]?\s*(\d{1,3}(?:\.\d)?)/i, /(\d{1,3})\s*c\b/i]);
    const f = findNumber(text, [/(\d{1,3}(?:\.\d)?)\s*g?\s*fats?\b/i, /fats?\s*[:\-=]?\s*(\d{1,3}(?:\.\d)?)/i, /(\d{1,3})\s*f\b/i]);
    if (kcal == null && p == null) return null;
    return { kcal, p, c, f };
  }

  function servingsIn(text) {
    const n = findNumber(text, [
      /(?:serves|servings?|makes|portions?|yields?)\s*[:\-=]?\s*(\d{1,2})\b/i,
      /(\d{1,2})\s*(?:servings|portions|meals|bowls|wraps|bars|muffins|pieces)\b/i,
      /(?:מנות|מנה)\s*[:\-=]?\s*(\d{1,2})/,
    ]);
    return n && n > 0 && n < 50 ? n : null;
  }

  function guessTitle(raw) {
    const first = raw.split('\n').map(s => s.replace(/[#@]\S+/g, '').replace(/https?:\/\/\S+/g, '').trim()).find(s => s.length > 2);
    if (!first) return 'Imported meal';
    let t = first.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
    // cut off "only 520 cals & 48g protein!" style tails
    t = t.split(/\s*(?:[|:!(,]|\s-\s|\b(?:only|just|under|with only)\b|\d+\s*(?:cals?|kcal|calories|g\s*protein))/i)[0].trim();
    t = t.split(/\s(?=[\d½¼¾⅓⅔⅛])/)[0].trim();   // "Protein oats 2 scoops whey" -> "Protein oats"
    if (!t || /^[\d½¼¾⅓⅔⅛]/.test(t)) return 'Imported meal';
    return t.length > 48 ? t.slice(0, 45).trim() + '…' : (t || 'Imported meal');
  }

  function parse(raw, myFoods) {
    INDEX = buildIndex(myFoods);
    const text = cleanText(raw || '');
    const items = [];
    const lines = splitLines(text);
    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      if (line.length > 160) continue;               // a paragraph, not an ingredient
      if (MACRO_LINE.test(line)) continue;           // "45g protein", "Calories: 500"
      const lower = line.toLowerCase();
      const q = lower.match(QTY_RE);
      const hit = matchFood(lower);
      if (INSTRUCTION.test(lower) && !(q && q.index < 4)) continue;
      if (!q) {
        // no amount: keep free stuff (salt, spices) and very short ingredient-looking lines
        // (the first line is usually the title, e.g. "Anabolic brownies", so it never counts without an amount)
        if (hit && (hit.item.free || (li > 0 && lower.split(' ').length <= 3))) {
          items.push(makeItem(line, hit, hit.item.free ? 0 : 1, 'pc', !hit.item.free));
        }
        continue;
      }
      const qty = toNumber(q[1]);
      const qty2 = q[2] ? toNumber(q[2]) : null;
      const amount = qty2 ? (qty + qty2) / 2 : qty;   // "2-3 eggs" -> 2.5
      if (!(amount > 0)) continue;
      const unit = q[3] ? (UNIT_MAP.get(q[3]) || UNIT_MAP.get(q[3].toLowerCase()) || 'pc') : 'pc';
      if (hit) items.push(makeItem(line, hit, amount, unit, false));
      else items.push({ raw: line, matched: false, qty: amount, unit, name: line.replace(QTY_RE, '').trim() || line });
    }
    return {
      title: guessTitle(raw || ''),
      items,
      servings: servingsIn(text),
      captionMacros: captionMacros(text),
    };
  }

  function makeItem(line, hit, qty, unit, guess) {
    const it = hit.item;
    if (hit.src === 'mine') {
      // one of the user's saved foods
      const per100 = it.unit === '100g';
      let g = null, factor;
      if (per100) { const r = gramsFor({}, qty, unit); g = r.g; factor = g / 100; guess = guess || r.guess; }
      else factor = unit === 'pc' || unit === 'scoop' ? qty : qty; // servings
      return { raw: line, matched: true, src: 'mine', name: it.name, e: it.e || '🍽️', grams: g, qty, unit,
        kcal: it.kcal * factor, p: it.p * factor, c: it.c * factor, f: it.f * factor, guess };
    }
    const r = it.free ? { g: 0 } : gramsFor(it, qty, unit);
    const k = r.g / 100;
    return { raw: line, matched: true, src: 'db', name: it.n, e: it.e, grams: r.g, qty, unit, free: !!it.free,
      kcal: it.k * k, p: it.p * k, c: it.c * k, f: it.f * k, guess: guess || !!r.guess, per100: { k: it.k, p: it.p, c: it.c, f: it.f } };
  }

  window.RecipeParser = { parse, toNumber };
})();
