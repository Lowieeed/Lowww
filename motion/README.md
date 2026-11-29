# motion/ — Remotion videos for the LOWWW portfolio

Videos made with code. Not part of the website (see `../.vercelignore`).

## Preview
```bash
npm install
npm run dev
```
Opens Remotion Studio in your browser.

## Render
```bash
npx remotion render BoardIntro out/board-intro.mp4
```

| Composition | What it is |
|---|---|
| `BoardIntro` | 5s: the LED board powers on, the headline lights up letter by letter, Lhouei scans in. The last frame matches the website hero. |
| `Ident` | 5s brand sting from the old gallery look (older palette, kept for reference) |

Fonts (Doto, Archivo, Syne, Inter) are in `public/fonts` under the SIL Open Font License. `public/lhouei-led.webp` is a copy of the site's portrait (`../assets/img/`).
