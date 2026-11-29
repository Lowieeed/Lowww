# DESIGN.md: Lhouei Amion, LED Board

The site is a stadium LED board at night, and Lhouei is on it. The board shows the person first (a portrait rendered in amber LED dots with the line "Motion that feels expensive."), then the work. The housing is warm black; the only light comes from the LEDs. Every color is sampled from Lhouei's own portrait: the scarf, the ceiling, the lamps and the red wall.

## Tokens (assets/style.css `:root`)

| Token | Value | Role |
|---|---|---|
| `--night` | `#0B0908` | Page ground: the warm black of the scarf |
| `--housing` | `#24211F` | Screen frames, input fields |
| `--seam` | `#3A3430` | Hairlines and dividers |
| `--text` | `#EDE3D3` | Set text: the ceiling, lit |
| `--dim` | `#C9B79E` | Secondary text: the ceiling in shadow |
| `--amber` | `#FFB21E` | LED amber, the lamps: primary action, focus, active channel, headline, first ribbon |
| `--red` | `#E0412F` | LED red, the wall: the "Open for projects" tally, ribbon separators, the closing ribbon |
| `--gutter` | `clamp(16px, 4vw, 48px)` | Page side margin |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | All transitions |

Amber and red are light sources, not decoration: use them only for things that glow (ribbons, the active channel, the primary button, focus).

## Type

- **Doto 900** (`--led`): only for text the board *displays*: the hero headline, the availability tally, ribbons and channel numbers. Uppercase.
- **Archivo variable** (`--sign`), the housing's printed signage:
  - Display: weight 800, `font-stretch: 70%`, uppercase (board title, section titles, project titles).
  - Logo: weight 800, `font-stretch: 125%`, uppercase.
  - Body: weight 400, `font-stretch: 100%`, sentence case.
- Fonts are self-hosted in `assets/fonts/` (SIL OFL).

## Components

- **Housing + screen**: `.housing` (frame, 8–10px) wrapping `.screen` (black, `overflow: hidden`). `.screen::after` lays the LED dot-pitch mask over the picture. No rounded corners anywhere.
- **Hero** (`.hero`): a board whose screen shows `assets/img/lhouei-led.webp` (the portrait as baked LED dots, so `.hero-screen` turns off the dot-mask overlay). Desktop (760px+): Doto headline, name, "Email me" button, "Watch the reel" link and the red tally on the left; the portrait fills the right 46%, feathered into black. Phones: portrait on top, fading into the copy.
- **Reel board** (`[data-board]`, in `#reel`): Plays one project at a time; `.channel` buttons (44px, Doto digits) switch it; a clip ending hands off to the next. Aspect: 1:1 on phones, 16:9 from 640px, 21:9 from 960px.
- **Ribbon**: full-bleed black band between housing borders, scrolling Doto text with SVG diamond separators. Amber by default, `.red` for the closing call. Pauses on hover, stops for reduced motion.
- **Panel**: a smaller board in the lineup. Video plays on hover (mouse) or while on screen (touch). Title in condensed signage, meta in `--dim`.
- **Buttons**: square, amber fill, night text, 48px tall. `.btn-big` (64px, uppercase) is the contact section's primary "Email me".
- **Credits**: the showcase pieces are self-initiated concepts. Always label them "Concept for <Brand>", never as client work.

## Motion

One orchestrated moment: on load the hero board powers on (screen opens from a horizontal line, the portrait scans in top to bottom in 24 steps while settling from overexposed, the copy rises). The reel only plays while it is on screen. Switching a channel flashes the screen bright and desaturated, then settles. Everything else is the ribbon's steady scroll. Respect `prefers-reduced-motion`.

## Layout

Mobile-first. Breakpoints at 640px and 960px. The lineup is one column on phones and a 12-column grid on desktop with big (7) and small (5) panels alternating. Touch targets are at least 44px.

## Don't

- No cream or light backgrounds, no rounded cards, no gradient text, no eyebrow labels above headings.
- Don't use Doto for paragraphs or Archivo display for body copy.
- Don't add new accent colors; a third LED color dilutes the board. Cyan is retired.
- No eyebrow or status line above the headline; the tally sits below the actions.

## Asset provenance

- `assets/img/lhouei-led.webp`: Lhouei's own selfie, background removed (rembg, u2net_human_seg), cropped square, rendered as a 120×120 grid of round LED dots on an amber ramp. Not AI-generated. Replace when a better-lit portrait is shot.
