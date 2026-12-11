// Even more foods: Israeli supermarket staples, restaurant dishes, cereals, snacks and more.
// Brand items are typical values; scan the barcode for the exact product.
(function () {
  const add = (cat, list) => list.forEach(i => window.FOOD_DB.push({ cat, ...i }));

  add('Dairy & eggs', [
    { n: 'Cottage cheese 3%', a: ['cottage 3%', 'light cottage', "קוטג' 3%"], e: '🧀', k: 75, p: 11, c: 2, f: 3, cup: 225, pc: 250 },
    { n: 'Cottage cheese 9%', a: ['cottage 9%', "קוטג' 9%"], e: '🧀', k: 125, p: 10.5, c: 1.5, f: 9, cup: 225, pc: 250 },
    { n: 'White cheese 3%', a: ['white cheese 3%', 'גבינה לבנה 3%'], e: '🧀', k: 75, p: 9, c: 3.5, f: 3, tbsp: 20, pc: 250 },
    { n: 'White cheese 9%', a: ['white cheese 9%', 'גבינה לבנה 9%'], e: '🧀', k: 130, p: 8, c: 3, f: 9, tbsp: 20, pc: 250 },
    { n: 'Feta / Bulgarian 5%', a: ['bulgarian 5%', 'feta 5%', 'light feta', 'בולגרית 5%'], e: '🧀', k: 130, p: 17, c: 2, f: 5 },
    { n: 'Feta / Bulgarian 16%', a: ['bulgarian cheese', 'bulgarian 16%', 'בולגרית 16%'], e: '🧀', k: 225, p: 15, c: 2, f: 16 },
    { n: 'Yellow cheese 28% (Emek)', a: ['emek 28%', 'yellow cheese 28%', 'גבינה צהובה 28%'], e: '🧀', k: 350, p: 27, c: 0.5, f: 27, pc: 20 },
    { n: 'Gil yogurt', a: ['gil', 'gil yogurt', 'גיל'], e: '🥛', k: 75, p: 4, c: 5, f: 4.5, pc: 200 },
    { n: 'Yoplait / creamy yogurt', a: ['yoplait', 'creamy yogurt', 'יופלה'], e: '🥛', k: 110, p: 3.5, c: 15, f: 4, pc: 150 },
    { n: 'Danone Pro drink', a: ['protein milk drink', 'pro drink', 'משקה פרו'], e: '🥤', k: 60, p: 8, c: 5, f: 0.8, pc: 300 },
    { n: 'Yotvata protein drink', a: ['yotvata protein', 'משקה חלבון יטבתה'], e: '🥤', k: 62, p: 8, c: 5, f: 1, pc: 340 },
    { n: 'Muller protein yogurt', a: ['muller protein', 'מולר חלבון'], e: '🥛', k: 62, p: 10, c: 4.5, f: 0.3, pc: 200 },
    { n: 'Daniela / chocolate pudding', a: ['daniela', 'chocolate pudding', 'דניאלה'], e: '🍮', k: 130, p: 3, c: 20, f: 4, pc: 115 },
    { n: 'Malabi', a: ['malabi only', 'מלבי בלבד'], e: '🍮', k: 140, p: 2.5, c: 22, f: 4.5, pc: 150 },
    { n: 'Vanilla milkshake (bottled)', a: ['bottled milkshake'], e: '🥛', k: 85, p: 3.3, c: 13, f: 2, pc: 250 },
    { n: 'Goat milk', a: ['goat milk', 'חלב עיזים'], e: '🥛', k: 69, p: 3.6, c: 4.5, f: 4.1, cup: 244 },
    { n: 'Sheep yogurt', a: ['sheep yogurt', 'יוגורט כבשים'], e: '🥛', k: 95, p: 5.5, c: 4.5, f: 6, pc: 200 },
    { n: 'Parmesan (grated)', a: ['grated parmesan', 'פרמזן מגורר'], e: '🧀', k: 431, p: 38, c: 4, f: 29, tbsp: 5 },
  ]);

  add('Meat & fish', [
    { n: 'Veal (raw)', a: ['veal', 'עגל'], e: '🥩', k: 144, p: 20, c: 0, f: 6.8 },
    { n: 'Duck breast (raw, skin)', a: ['duck', 'duck breast', 'ברווז'], e: '🦆', k: 201, p: 18, c: 0, f: 14, pc: 200 },
    { n: 'Goose breast (smoked)', a: ['goose', 'goose breast', 'אווז'], e: '🦢', k: 160, p: 22, c: 1, f: 7, pc: 15 },
    { n: 'Chicken breast slices (deli)', a: ['chicken breast deli', 'sliced chicken', 'חזה עוף פרוס'], e: '🍗', k: 95, p: 18, c: 2, f: 1.5, pc: 15 },
    { n: 'Chicken kebab', a: ['chicken kebab', 'קבב עוף'], e: '🍢', k: 210, p: 17, c: 4, f: 14, pc: 60 },
    { n: 'Jerusalem mixed grill', a: ['meorav', 'jerusalem grill', 'מעורב ירושלמי'], e: '🍳', k: 230, p: 22, c: 2, f: 15 },
    { n: 'Chicken skewers (shishlik)', a: ['shishlik', 'skewers', 'שישליק', 'שיפודים'], e: '🍢', k: 180, p: 25, c: 2, f: 8, pc: 100 },
    { n: 'Mussels', a: ['mussels', 'מולים'], e: '🦪', k: 86, p: 12, c: 3.7, f: 2.2 },
    { n: 'Octopus', a: ['octopus', 'תמנון'], e: '🐙', k: 82, p: 15, c: 2.2, f: 1 },
    { n: 'Crab', a: ['crab', 'סרטן'], e: '🦀', k: 97, p: 19, c: 0, f: 1.5 },
    { n: 'Lobster', a: ['lobster', 'לובסטר'], e: '🦞', k: 89, p: 19, c: 0, f: 0.9 },
    { n: 'Herring (pickled)', a: ['herring', 'pickled herring', 'הרינג', 'מטיאס'], e: '🐟', k: 262, p: 14, c: 10, f: 18 },
    { n: 'Anchovies', a: ['anchovies', 'anchovy', 'אנשובי'], e: '🐟', k: 210, p: 29, c: 0, f: 10, pc: 4 },
    { n: 'Frozen chicken schnitzel (store)', a: ['frozen schnitzel', 'שניצל קפוא'], e: '🍗', k: 230, p: 15, c: 15, f: 12, pc: 100 },
    { n: 'Plant-based burger', a: ['beyond burger', 'plant burger', 'vegan burger', 'המבורגר טבעוני'], e: '🌱', k: 250, p: 18, c: 5, f: 18, pc: 113 },
    { n: 'Vegan schnitzel', a: ['vegan schnitzel', 'soy schnitzel', 'שניצל תירס', 'שניצל טבעוני'], e: '🌱', k: 220, p: 14, c: 18, f: 10, pc: 85 },
  ]);

  add('Prepared meals', [
    { n: 'Arayes', a: ['arayes', 'araies', 'עראיס'], e: '🫓', k: 280, p: 14, c: 18, f: 17, pc: 200 },
    { n: 'Yemenite soup', a: ['yemenite soup', 'מרק תימני'], e: '🍲', k: 70, p: 6, c: 4, f: 3.5, cup: 300 },
    { n: 'Kreplach / dumplings', a: ['dumplings', 'kreplach', 'gyoza', 'כיסונים'], e: '🥟', k: 220, p: 9, c: 28, f: 8, pc: 25 },
    { n: 'Ptitim with chicken', a: ['ptitim and chicken'], e: '🍚', k: 165, p: 10, c: 20, f: 5, cup: 250 },
    { n: 'Rice with chicken (Ofshi)', a: ['rice and chicken', 'chicken and rice', 'אורז ועוף'], e: '🍚', k: 160, p: 11, c: 20, f: 4, cup: 300 },
    { n: 'Pad thai', a: ['pad thai', 'פאד תאי'], e: '🍜', k: 175, p: 8, c: 22, f: 6.5, cup: 300 },
    { n: 'Ramen bowl', a: ['ramen bowl', 'ראמן'], e: '🍜', k: 95, p: 5, c: 11, f: 3.5, cup: 500 },
    { n: 'Poke bowl', a: ['poke', 'poke bowl', 'פוקי'], e: '🍣', k: 145, p: 9, c: 18, f: 4, pc: 450 },
    { n: 'Sushi nigiri', a: ['nigiri'], e: '🍣', k: 150, p: 7, c: 25, f: 1.5, pc: 35 },
    { n: 'Fish & chips', a: ['fish and chips', 'fish & chips'], e: '🐟', k: 230, p: 12, c: 22, f: 11, pc: 400 },
    { n: 'Steak with fries', a: ['steak and fries', 'סטייק וצ׳יפס'], e: '🥩', k: 240, p: 15, c: 15, f: 14, pc: 450 },
    { n: 'Restaurant burger with bun', a: ['restaurant burger', 'burger with bun', 'המבורגר במסעדה'], e: '🍔', k: 260, p: 14, c: 18, f: 15, pc: 350 },
    { n: 'Chicken wrap', a: ['chicken wrap', 'wrap with chicken', 'טורטייה עוף'], e: '🌯', k: 200, p: 12, c: 20, f: 8, pc: 300 },
    { n: 'Greek salad', a: ['greek salad', 'סלט יווני'], e: '🥗', k: 105, p: 3.5, c: 4, f: 8.5, cup: 250 },
    { n: 'Tabbouleh', a: ['tabbouleh', 'tabouli', 'טבולה'], e: '🥗', k: 120, p: 2.5, c: 14, f: 6.5, cup: 160 },
    { n: 'Moussaka', a: ['moussaka', 'מוסקה'], e: '🍆', k: 140, p: 7, c: 8, f: 9, cup: 250 },
    { n: 'Chicken soup with kneidlach', a: ['matzo ball soup', 'kneidlach', 'קניידלך'], e: '🍲', k: 60, p: 4, c: 6, f: 2, cup: 300 },
    { n: 'Shakshuka with bread', a: ['shakshuka plate'], e: '🍳', k: 160, p: 7, c: 16, f: 7.5, pc: 450 },
    { n: 'Pasta pesto', a: ['pesto pasta', 'פסטה פסטו'], e: '🍝', k: 210, p: 6, c: 25, f: 9.5, cup: 250 },
    { n: 'Chicken salad (with dressing)', a: ['chicken salad', 'סלט עוף'], e: '🥗', k: 140, p: 13, c: 5, f: 7.5, pc: 350 },
    { n: 'Toast with egg (Israeli breakfast)', a: ['israeli breakfast', 'ארוחת בוקר ישראלית'], e: '🍳', k: 170, p: 8, c: 12, f: 10, pc: 600 },
    { n: 'Frozen pizza (whole)', a: ['frozen pizza', 'פיצה קפואה'], e: '🍕', k: 250, p: 10, c: 30, f: 10, pc: 400 },
    { n: 'Lahmajun', a: ['lahmajun', 'לחמג׳ון'], e: '🫓', k: 220, p: 10, c: 28, f: 7, pc: 150 },
    { n: 'Kebab plate (with rice)', a: ['kebab plate', 'מנת קבב'], e: '🍢', k: 200, p: 11, c: 16, f: 10, pc: 450 },
  ]);

  add('Bread, grains & pasta', [
    { n: 'Kariot cereal (filled pillows)', a: ['kariot', 'כריות'], e: '🥣', k: 450, p: 7, c: 70, f: 15, cup: 35 },
    { n: 'Cheerios', a: ['cheerios', "צ'יריוס"], e: '🥣', k: 375, p: 10, c: 74, f: 6.5, cup: 28 },
    { n: 'Chocolate cereal (Nesquik style)', a: ['nesquik cereal', 'chocolate cereal', 'coco pops', 'דגני שוקו'], e: '🥣', k: 390, p: 8, c: 78, f: 4.5, cup: 30 },
    { n: 'Fitness / Special K cereal', a: ['fitness cereal', 'special k', 'פיטנס'], e: '🥣', k: 375, p: 9, c: 76, f: 2.5, cup: 30 },
    { n: 'Bran flakes', a: ['bran flakes', 'all bran', 'סובין'], e: '🥣', k: 330, p: 11, c: 66, f: 2.5, cup: 36 },
    { n: 'Pita (small)', a: ['small pita', 'mini pita', 'פיתה קטנה'], e: '🫓', k: 275, p: 9, c: 55, f: 1.2, pc: 55 },
    { n: 'Lahuch / Yemenite flatbread', a: ['lahoh', 'lachuch', 'לחוח'], e: '🫓', k: 200, p: 6, c: 40, f: 1.5, pc: 90 },
    { n: 'Kubaneh', a: ['kubaneh', 'kubane', 'כובאנה'], e: '🍞', k: 360, p: 8, c: 45, f: 16, pc: 100 },
    { n: 'Salty crackers (Mama Of style)', a: ['salt crackers', 'saltines', 'קרקר מלוח'], e: '🍘', k: 430, p: 9, c: 70, f: 12, pc: 4 },
    { n: 'Rice cakes with chocolate', a: ['chocolate rice cakes', 'פריכיות שוקולד'], e: '🍘', k: 480, p: 7, c: 65, f: 21, pc: 16 },
    { n: 'Whole wheat crackers', a: ['whole wheat crackers', 'קרקר מלא'], e: '🍘', k: 420, p: 11, c: 64, f: 13, pc: 6 },
    { n: 'Croutons', a: ['croutons', 'קרוטונים'], e: '🍞', k: 465, p: 11, c: 64, f: 18, cup: 30 },
    { n: 'Soup almonds (shkedei marak)', a: ['soup almonds', 'shkedei marak', 'שקדי מרק'], e: '🟡', k: 540, p: 7, c: 60, f: 30, cup: 30 },
  ]);

  add('Snacks & sweets', [
    { n: 'Apropo / corn snack', a: ['apropo', 'אפרופו'], e: '🌽', k: 520, p: 6, c: 60, f: 28, pc: 50 },
    { n: 'Tapuchips (potato chips)', a: ['tapuchips', 'תפוצ׳יפס'], e: '🥔', k: 540, p: 6, c: 52, f: 34, pc: 50 },
    { n: 'Kif Kef', a: ['kif kef', 'קיף קף'], e: '🍫', k: 520, p: 6, c: 61, f: 27, pc: 25 },
    { n: 'Milka chocolate', a: ['milka', 'מילקה'], e: '🍫', k: 530, p: 6.3, c: 59, f: 29, pc: 5 },
    { n: 'Kinder chocolate', a: ['kinder', 'kinder bueno', 'קינדר'], e: '🍫', k: 566, p: 8.7, c: 53, f: 35, pc: 12.5 },
    { n: 'M&Ms', a: ['m&m', 'm&ms', 'mms'], e: '🍬', k: 492, p: 4.3, c: 71, f: 21, pc: 1 },
    { n: 'Oreo', a: ['oreo', 'oreos', 'אוראו'], e: '🍪', k: 480, p: 5, c: 69, f: 20, pc: 11 },
    { n: 'Lotus biscoff', a: ['lotus', 'biscoff', 'לוטוס'], e: '🍪', k: 484, p: 4.9, c: 72, f: 19, pc: 6.25 },
    { n: 'Petit beurre', a: ['petit beurre', 'tea biscuits', 'פתי בר'], e: '🍪', k: 440, p: 7.5, c: 73, f: 12, pc: 6 },
    { n: 'Lotus spread', a: ['lotus spread', 'biscoff spread', 'ממרח לוטוס'], e: '🍪', k: 584, p: 2.5, c: 57, f: 38, tbsp: 15 },
    { n: 'Chocolate spread (HaShachar)', a: ['hashachar', 'השחר', 'השחר העולה'], e: '🍫', k: 545, p: 5, c: 58, f: 32, tbsp: 19 },
    { n: 'Chocolate-covered wafer bar', a: ['wafer bar', 'chocolate wafer', 'טורטית'], e: '🍫', k: 520, p: 6, c: 60, f: 28, pc: 25 },
    { n: 'Energy balls (dates & nuts)', a: ['energy balls', 'bliss balls', 'כדורי אנרגיה'], e: '🟤', k: 420, p: 9, c: 50, f: 20, pc: 25 },
    { n: 'Protein bar (Israeli, e.g. Tnuva/Prozis)', a: ['israeli protein bar'], e: '🍫', k: 370, p: 32, c: 33, f: 13, pc: 55 },
    { n: 'Sorbet', a: ['sorbet', 'סורבה'], e: '🍧', k: 130, p: 0.5, c: 32, f: 0.1, cup: 190 },
    { n: 'Churros', a: ['churros', 'צ׳ורוס'], e: '🥖', k: 400, p: 5, c: 45, f: 22, pc: 30 },
    { n: 'Pancake with syrup', a: ['pancakes with syrup'], e: '🥞', k: 260, p: 5, c: 42, f: 8, pc: 120 },
    { n: 'Waffle (Belgian)', a: ['waffle', 'belgian waffle', 'וופל בלגי'], e: '🧇', k: 291, p: 7.9, c: 33, f: 14, pc: 75 },
    { n: 'Crepe (sweet)', a: ['crepe', 'crepes', 'קרפ'], e: '🥞', k: 230, p: 6, c: 30, f: 9.5, pc: 150 },
  ]);

  add('Drinks', [
    { n: 'Tropit / fruit drink', a: ['tropit', 'fruit drink', 'טרופית'], e: '🧃', k: 45, p: 0, c: 11, f: 0, pc: 200 },
    { n: 'Prigat juice', a: ['prigat', 'פריגת'], e: '🧃', k: 47, p: 0.3, c: 11, f: 0, cup: 250 },
    { n: 'Flavored water (Neviot style)', a: ['flavored water', 'mei eden', 'נביעות', 'מים בטעמים'], e: '💧', k: 20, p: 0, c: 5, f: 0, pc: 500 },
    { n: 'Zero-sugar flavored water', a: ['zero flavored water', 'מים בטעמים זירו'], e: '💧', k: 0, p: 0, c: 0, f: 0, free: true },
    { n: 'Instant coffee with milk', a: ['nescafe', 'נס קפה'], e: '☕', k: 30, p: 1.6, c: 2.7, f: 1.2, cup: 240 },
    { n: 'Hot chocolate', a: ['hot chocolate', 'cocoa drink', 'שוקו חם'], e: '☕', k: 77, p: 3.5, c: 11, f: 2.3, cup: 250 },
    { n: 'Chai latte', a: ['chai', 'chai latte', "צ'אי"], e: '🍵', k: 60, p: 2, c: 10, f: 1.5, cup: 240 },
    { n: 'Bubble tea', a: ['bubble tea', 'boba'], e: '🧋', k: 80, p: 0.5, c: 17, f: 1.5, pc: 500 },
    { n: 'Iced tea (sweetened)', a: ['iced tea', 'ice tea', 'נסטי'], e: '🧊', k: 33, p: 0, c: 8, f: 0, pc: 500 },
    { n: 'Malt beer (Nesher)', a: ['malt beer', 'nesher malt', 'בירה שחורה', 'נשר'], e: '🍺', k: 45, p: 0.3, c: 11, f: 0, pc: 330 },
  ]);

  add('Sauces & oils', [
    { n: 'Schug', a: ['schug', 'zhug', 'סחוג'], e: '🌶️', k: 60, p: 2, c: 5, f: 4, tsp: 5, tbsp: 15 },
    { n: 'Harissa paste', a: ['harissa paste'], e: '🌶️', k: 90, p: 3, c: 10, f: 5, tsp: 5, tbsp: 15 },
    { n: 'Pickled lemon', a: ['preserved lemon', 'pickled lemon', 'לימון כבוש'], e: '🍋', k: 30, p: 0.5, c: 6, f: 0.5, tsp: 5 },
    { n: 'Sweet & sour sauce', a: ['sweet and sour', 'sweet & sour', 'חמוץ מתוק'], e: '🥢', k: 160, p: 0.3, c: 40, f: 0.1, tbsp: 18 },
    { n: 'Peanut sauce / satay', a: ['peanut sauce', 'satay sauce', 'רוטב בוטנים'], e: '🥜', k: 300, p: 8, c: 20, f: 22, tbsp: 16 },
    { n: 'Spicy mayo', a: ['spicy mayo', 'sriracha mayo', 'מיונז חריף'], e: '🌶️', k: 600, p: 1, c: 5, f: 64, tbsp: 14 },
    { n: 'Hollandaise', a: ['hollandaise', 'הולנדייז'], e: '🍳', k: 500, p: 4, c: 2, f: 53, tbsp: 15 },
    { n: 'Gravy', a: ['gravy', 'רוטב בשר'], e: '🍖', k: 50, p: 2, c: 5, f: 2.5, cup: 240 },
    { n: 'Pizza sauce', a: ['pizza sauce', 'רוטב פיצה'], e: '🍕', k: 55, p: 1.8, c: 9, f: 1.5, tbsp: 16 },
    { n: 'Olive oil spray (per spray)', a: ['olive oil spray', 'ספריי שמן זית'], e: '🫒', k: 800, p: 0, c: 0, f: 90, pc: 0.5 },
  ]);

  add('Vegetables', [
    { n: 'Cherry tomatoes', a: ['cherry tomato', 'עגבניות שרי', 'שרי'], e: '🍅', k: 18, p: 0.9, c: 3.9, f: 0.2, pc: 15, cup: 150 },
    { n: 'Corn on the cob', a: ['corn on the cob', 'corn cob', 'קלח תירס'], e: '🌽', k: 96, p: 3.4, c: 21, f: 1.5, pc: 150 },
    { n: 'Baby carrots', a: ['baby carrots', 'גזר גמדי'], e: '🥕', k: 35, p: 0.6, c: 8, f: 0.1, pc: 10 },
    { n: 'Red pepper (roasted)', a: ['roasted pepper', 'roasted red pepper', 'פלפל קלוי'], e: '🫑', k: 40, p: 1, c: 7, f: 1 },
    { n: 'Grilled eggplant (no oil)', a: ['grilled eggplant', 'burnt eggplant', 'חציל על האש', 'חציל קלוי'], e: '🍆', k: 35, p: 1, c: 8, f: 0.2 },
    { n: 'Eggplant salad with mayo', a: ['eggplant mayo', 'סלט חצילים במיונז'], e: '🍆', k: 210, p: 1.5, c: 6, f: 20, tbsp: 20 },
    { n: 'Pickled cucumbers (Israeli)', a: ['israeli pickles', 'מלפפונים חמוצים'], e: '🥒', k: 15, p: 0.5, c: 3, f: 0.1, pc: 40 },
    { n: 'Sauerkraut', a: ['sauerkraut', 'כרוב כבוש'], e: '🥬', k: 19, p: 0.9, c: 4.3, f: 0.1, cup: 140 },
    { n: 'Seaweed (nori)', a: ['nori', 'seaweed', 'אצות'], e: '🌿', k: 35, p: 6, c: 5, f: 0.3, pc: 3 },
    { n: 'Frozen peas & carrots', a: ['peas and carrots', 'אפונה וגזר'], e: '🫛', k: 53, p: 3.4, c: 10, f: 0.4, cup: 160 },
  ]);

  add('Fruit', [
    { n: 'Pomelo', a: ['pomelo', 'פומלה'], e: '🍊', k: 38, p: 0.8, c: 9.6, f: 0, pc: 600 },
    { n: 'Blood orange', a: ['blood orange', 'תפוז דם'], e: '🍊', k: 50, p: 0.9, c: 12, f: 0.2, pc: 130 },
    { n: 'Pitaya / dragon fruit', a: ['dragon fruit', 'pitaya', 'פיטאיה'], e: '🐉', k: 57, p: 0.4, c: 15, f: 0.1, pc: 350 },
    { n: 'Kumquat', a: ['kumquat', 'קומקווט'], e: '🍊', k: 71, p: 1.9, c: 16, f: 0.9, pc: 19 },
    { n: 'Medjool dates (large)', a: ['medjool dates'], e: '🌴', k: 277, p: 1.8, c: 75, f: 0.2, pc: 24 },
    { n: 'Dried mango', a: ['dried mango', 'מנגו מיובש'], e: '🥭', k: 319, p: 2.5, c: 79, f: 1, pc: 10 },
    { n: 'Dried figs', a: ['dried figs', 'תאנים מיובשות'], e: '🍇', k: 249, p: 3.3, c: 64, f: 0.9, pc: 20 },
    { n: 'Fruit salad', a: ['fruit salad', 'סלט פירות'], e: '🍓', k: 50, p: 0.6, c: 13, f: 0.2, cup: 200 },
  ]);

  add('Protein & supplements', [
    { n: 'Egg white protein powder', a: ['egg white protein', 'egg protein'], e: '🥚', k: 380, p: 80, c: 6, f: 1, scoop: 30, pc: 30 },
    { n: 'Beef protein isolate', a: ['beef protein'], e: '🥩', k: 370, p: 90, c: 1, f: 1, scoop: 30, pc: 30 },
    { n: 'Clear whey (juice-style)', a: ['clear whey', 'clear protein'], e: '🥤', k: 350, p: 85, c: 2, f: 0.5, scoop: 25, pc: 25 },
    { n: 'Electrolytes powder', a: ['electrolytes', 'אלקטרוליטים'], e: '⚪', k: 0, p: 0, c: 0, f: 0, free: true },
    { n: 'Psyllium husk', a: ['psyllium', 'fiber supplement', 'פסיליום'], e: '🌾', k: 200, p: 1.5, c: 85, f: 0.5, tsp: 3.5 },
  ]);
})();
