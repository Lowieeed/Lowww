# DESIGN.md: Lhouei Amion, LED Board

The site is a stadium LED board at night. The housing is black; the only light comes from the LEDs. Brand work is shown the way it was made to be seen: huge, in public.

## Tokens (assets/style.css `:root`)

| Token | Value | Role |
|---|---|---|
| `--night` | `#07080B` | Page ground, the arena |
| `--housing` | `#161A22` | Screen frames, input fields |
| `--seam` | `#262C38` | Hairlines and dividers |
| `--text` | `#F1EEE6` | Set text |
| `--dim` | `#A7ADB9` | Secondary text (8.4:1 on night) |
| `--amber` | `#FFB21E` | LED amber: primary action, focus, active channel, first ribbon |
| `--cyan` | `#3BE3FF` | LED cyan: separators, the closing ribbon |
| `--gutter` | `clamp(16px, 4vw, 48px)` | Page side margin |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | All transitions |

Amber and cyan are light sources, not decoration: use them only for things that glow (ribbons, the active channel, the primary button, focus).

## Type

- **Doto 900** (`--led`): only for text the board *displays*: ribbons and channel numbers. Uppercase.
- **Archivo variable** (`--sign`), the housing's printed signage:
  - Display: weight 800, `font-stretch: 70%`, uppercase (board title, section titles, project titles).
  - Logo: weight 800, `font-stretch: 125%`, uppercase.
  - Body: weight 400, `font-stretch: 100%`, sentence case.
- Fonts are self-hosted in `assets/fonts/` (SIL OFL).

## Components

- **Housing + screen**: `.housing` (frame, 8–10px) wrapping `.screen` (black, `overflow: hidden`). `.screen::after` lays the LED dot-pitch mask over the picture. No rounded corners anywhere.
- **Board** (`[data-board]`): the hero. Plays one project at a time; `.channel` buttons (44px, Doto digits) switch it; a clip ending hands off to the next. Aspect: 1:1 on phones, 16:9 from 640px, 21:9 from 960px.
- **Ribbon**: full-bleed black band between housing borders, scrolling Doto text with SVG diamond separators. Amber by default, `.cyan` for the closing call. Pauses on hover, stops for reduced motion.
- **Panel**: a smaller board in the lineup. Video plays on hover (mouse) or while on screen (touch). Title in condensed signage, meta in `--dim`.
- **Buttons**: square, amber fill, night text, 48px tall.

## Motion

One orchestrated moment: on load the board powers on (screen opens from a horizontal line, picture fades in, caption rises). Switching a channel flashes the screen bright and desaturated, then settles. Everything else is the ribbon's steady scroll. Respect `prefers-reduced-motion`.

## Layout

Mobile-first. Breakpoints at 640px and 960px. The lineup is one column on phones and a 12-column grid on desktop with big (7) and small (5) panels alternating. Touch targets are at least 44px.

## Don't

- No cream or light backgrounds, no rounded cards, no gradient text, no eyebrow labels above headings.
- Don't use Doto for paragraphs or Archivo display for body copy.
- Don't add new accent colors; a third LED color dilutes the board.
