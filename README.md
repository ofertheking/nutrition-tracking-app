# Macros

A personal calorie and macro tracker that installs on your phone like an app. No account, no ads, works offline. Your data stays on your phone.

## Features

- **Today:** animated calorie ring, protein/carb/fat bars, a 7-day chart, a logging streak, and confetti when you hit your protein goal
- **Food search:** your saved foods, about 110 built-in common foods, and millions of products online (Open Food Facts)
- **Barcode scanner:** scan packaged food with the camera, or type the barcode
- **My meals:** recipes made of ingredients. Set how many servings a recipe makes, then log a serving in one tap. Comes with the Protein Brick, Protein Oats and a Chicken Rice Bowl
- **Import from video:** paste a TikTok link (or share it to the app on Android) and it reads the caption, finds the ingredients and amounts, and adds up the macros. For Instagram, paste the caption text
- **Weight:** 7-day average, weekly % change, a chart, and tips on whether to eat more or less
- **Backup:** export and import your data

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
