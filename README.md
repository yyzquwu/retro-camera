# Retro Camera

I wanted the part of an instant camera that happens *after* the shutter clicks. In Retro Room Studio, the photo lands on a desk where you can drag it around, write a caption, and arrange it with the rest of the set.

## Make a collage

From the repository root, start a local web server.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

1. Open [Retro Room Studio](http://127.0.0.1:8000/revamp/). Use **Add Demo Shot** to try the layout without camera access.
2. Choose **Import** for an existing photo or **Power On** to use your camera. Camera access needs a local address or HTTPS and browser permission.
3. Drag the prints into place or choose **Auto Arrange**. Select a print to edit it, then choose **Download Collage** for a PNG.

Room data lives in the browser’s local storage. Room codes look up rooms saved in that browser. Export anything you want to keep before clearing site data or switching devices.

## Which version should I run?

| Entry point | What’s there |
| --- | --- |
| [`revamp/`](revamp/) | The studio above, written in plain JavaScript. Includes room settings, film presets, and collage, strip, and single-photo exports. |
| [`index.html`](index.html) | The original camera desk with a link into the studio. |
| [`react/`](react/) | A separate React and TypeScript version with an animated landing page and a studio at `#studio`. |

To work on the React version, use Node.js 22.12+ and open the URL printed by Vite.

```bash
cd react
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` from the same directory to check the React app.

## GitHub Pages

Pages serves the static Retro Room Studio from `docs/` on `master`. Edit `revamp/` and run `node scripts/pages.mjs --write` with Node 24 to refresh the generated files before committing. Add new public assets to the list in the script. Run `node scripts/pages.mjs` to check the published files locally without changing them.
