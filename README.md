# RepTrack — free gym & wellness tracker

A phone app for gym goers: routines, set-by-set workout logging with a rest timer, monthly history with charts, a front/back muscle map, and daily water, sleep, body weight and mood.

- **$0:** no accounts, no paid services, no ads.
- **Private:** everything is saved on your phone only. Use **Settings → Download backup** now and then.
- **Works offline** once it's installed.

## Put it online for free with GitHub Pages (about 5 minutes)
1. Sign in at github.com → **New repository** → name it `reptrack` → **Public** → Create.
2. **Add file → Upload files** → drag in all 11 files from this folder (`index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `body-male.glb`, `body-female.glb`, `figure.png`, `figure-id.png`, `MODEL-CREDITS.md`, `README.md`) → **Commit changes**.
3. **Settings → Pages** → Source **Deploy from a branch**, Branch **main**, Folder **/ (root)** → Save.
4. After about a minute it's live at `https://YOUR-USERNAME.github.io/reptrack/`.

The repository only holds the app's code. Your workouts never leave your phone.

## Install it on your phone
- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.
- **Android (Chrome):** open the link → menu ⋮ → **Install app** (or Add to Home screen).

On iPhone, keep it on the Home Screen. Safari can clear saved data for websites that haven't been opened in a while.

## Updating later
Upload the new `index.html` to the same repository. In `sw.js`, change `reptrack-v1` to `reptrack-v2` so phones pick up the new version.

## Notes
- The 3D bodies (`body-male.glb` and `body-female.glb`, about 0.6 MB each) are made from MakeHuman's CC0 base mesh, with painted-on shorts and a sports top. Pick Male or Female in setup or Settings. Credits are in `MODEL-CREDITS.md`. Phones without 3D support show the 2D body instead.
- Calories are an estimate: 5 METs × body weight × workout time.
- Changing kg/lb relabels numbers but doesn't convert past entries.
