# Macros

A personal calorie and macro tracker that installs on your phone like an app. No account, no ads, works offline. Your data stays on your phone.

## Features

- **iOS-style design:** light and dark mode (automatic or manual), Apple Fitness–style rings, grouped lists and a frosted tab bar
- **Today:** animated calorie ring, protein/carb/fat bars, a 7-day chart, a logging streak, and confetti when you hit your protein goal
- **Food search:** your saved foods, 621 built-in foods in 15 categories, which you can browse under Food → All foods (including Israeli staples, prepared meals, Hanukkah food and drinks, with Hebrew names too), and millions of products online (Open Food Facts)
- **Barcode scanner:** scan packaged food with the camera, or type the barcode. On any built-in food or meal ingredient, **Scan your brand** swaps the generic values for your exact product's label, keeping your amount
- **My meals:** recipes made of ingredients. Set how many servings a recipe makes, then log a serving in one tap. Comes with the Protein Brick, Protein Oats and a Chicken Rice Bowl
- **Import from video:** paste a TikTok link (or share it to the app on Android) and it reads the caption, finds the ingredients and amounts, and adds up the macros. For Instagram, paste the caption text
- **Cooking & baking:** enter amounts in grams, cups, tbsp, tsp, pieces or ounces; type a whole ingredient list at once; weigh the finished dish and log exactly how many grams you ate; duplicate meals
- **Fill your gaps:** when you add food, a card shows what's still left today (calories, protein, carbs, fat) and suggests real foods that fit, each with a portion that won't take you over
- **Macro filters:** High protein, High carbs, High fat, Low calorie, Low carb and Low fat, in Add food and in Food → All foods, sorted best first. Each food shows a small protein/carb/fat bar
- **Scan to fill:** New food can be filled in from a barcode scan
- **Log again** row for one-tap repeats, **Undo** after removing food, Israeli products first in online search
- **Edit anything:** tap a logged food to change the amount, move it to another meal, or add it again. Empty meals offer "Copy yesterday's"
- **Water tracker** and a **note for each day**
- **Notes tab:** pinned notes for plans, PRs, recipes to try, plus all your daily notes in one place
- **Me tab:** weight trend and weekly averages, a goal calculator, your targets, and backup
- **Israeli products:** Hebrew-only products get an English name (from the product's category and brand), and you can rename anything
- Swipe down to close any menu; no accidental double-tap zoom

## Put it on your phone

1. In this repo on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, pick **main** and **/ (root)**, then press **Save**.
3. After about a minute, your app is live at `https://ofertheking.github.io/nutrition-tracking-app/`.
4. Open that link on your phone:
   - **iPhone (Safari):** tap Share → **Add to Home Screen**.
   - **Android (Chrome):** tap ⋮ → **Install app** / **Add to Home screen**. Once installed, TikTok's Share menu will list **Macros** too.

## Notes

- Data is saved in the browser on your phone. Use **Goals → Export backup** now and then.
- Built-in food values are approximate. Online data comes from [Open Food Facts](https://world.openfoodfacts.org), which is crowd-sourced, so check the label for anything that looks off.
- The caption reader only sees text. If a video lists ingredients only out loud or on screen, type them into the box.
- Barcode scanning uses [ZXing](https://github.com/zxing-js/library) (MIT license) on phones that don't have a built-in barcode reader.
- Icons by [Lucide](https://lucide.dev) (ISC license).
