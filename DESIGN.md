---
name: LOWWW
description: Motion and art direction portfolio where the reel is the page.
colors:
  ground: "#121110"
  ground-2: "#1a1917"
  ground-3: "#22201e"
  line: "rgba(236, 230, 220, 0.12)"
  line-2: "rgba(236, 230, 220, 0.24)"
  ink: "#ece6dc"
  ink-2: "#aaa398"
  ink-3: "#8a8378"
  live: "#ff5a36"
  frame-black: "#000000"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.2rem + 4vw, 5.2rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.3rem + 1.6vw, 2.6rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title-section:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1rem + 0.45vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  wordmark:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  field: "4px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  max: "1360px"
  gap: "16px"
  header: "64px"
  section: "clamp(72px, 11vw, 136px)"
  grid-row: "clamp(40px, 5vw, 56px)"
  grid-col: "clamp(16px, 2vw, 28px)"
components:
  button-brief:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
    typography: "{typography.label}"
  button-brief-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-send:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-send-hover:
    backgroundColor: "#ffffff"
  button-reel-control:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  button-reel-control-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  tag:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.caption}"
  input-field:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  input-field-focus:
    backgroundColor: "{colors.ground-3}"
  film-frame:
    backgroundColor: "{colors.frame-black}"
    rounded: "{rounded.none}"
  title-card:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    typography: "{typography.display}"
---

# Design System: LOWWW

## Overview

**Creative North Star: "The Screening Room"**

The page behaves like a projection room with the lights down: a warm charcoal ground, bone-white type, and moving image owning every large surface. The showreel plays in the first viewport and the work grid is made of large 16:9 frames, so the interface is the dark around the screen rather than a decorated object of its own. Density is low and calm; sections are separated by generous vertical space and single hairlines, never by boxes.

Everything is one grotesk family (Schibsted Grotesk, self-hosted) carried at three weights: 400 for reading, 650 for headings, 800 for the rare display moment (wordmark, title cards for work without footage, the type study). Colour is almost entirely tonal. A single warm red-orange is reserved for things that are live: a film playing, keyboard focus, availability, progress. Its rarity is how the visitor knows something is happening.

The system rejects the decorated dark portfolio it replaced: giant slogan heroes, thumbnail-sized work, orange glows, and custom cursors.

**Key Characteristics:**
- Warm charcoal ground, bone-white ink, three-step tonal grey ramp for text.
- One accent, used only for live state.
- Square, hairline-free film frames on pure black; everything else is flat.
- One grotesk family at 400 / 650 / 800 with tabular numerals for counters.
- Pill-shaped controls set against square media.

## Colors

A near-monochrome warm dark palette with one live-state accent.

### Primary
- **Projector Ember** (`live`): the only chromatic colour. Used for the playing dot on tiles and the availability dot, the reel progress line, keyboard focus outlines, the focused input border and text caret, and the type study's light streak. Never a fill for buttons, headings or backgrounds.

### Neutral
- **Screening-Room Charcoal** (`ground`): page background, header base (at 94% opacity), the theme colour.
- **Lifted Charcoal** (`ground-2`): title-card and input backgrounds, the reel's failure state.
- **Raised Charcoal** (`ground-3`): focused input background and scrollbar thumb.
- **Bone** (`ink`): primary text, the solid button fill, hover fills on outlined controls, selection background.
- **Dust** (`ink-2`): secondary text: nav links, descriptions, metadata, form labels, the tag outline label.
- **Ash** (`ink-3`): tertiary text: section subtitles, fact labels, placeholders, the de-emphasised second half of the headline, footer text.
- **Hairline** (`line`): section rules, list dividers, resting input border, scrolled-header bottom border.
- **Strong Hairline** (`line-2`): outlined pills (Start a brief, tags), hovered input border, the email link's underline.
- **Frame Black** (`frame-black`): the letterbox behind every video and canvas, so footage sits on true black, not on the charcoal.

### Named Rules
**The Live-Only Rule.** Projector Ember marks state that is happening now (playing, focused, available, progressing). If an element is not live, it is not ember.

**The Tonal Text Rule.** Hierarchy in text is carried by the Bone / Dust / Ash steps and weight, not by colour.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)

**Character:** A single editorial grotesk, tight-tracked at heading sizes and open at body size, so the type reads as captioning for the films rather than competing with them.

### Hierarchy
- **Display** (800, clamp 2.2rem to 5.2rem, 0.9, -0.04em): title cards that stand in for a film without footage. Also the type study's rendered word. Not for page headings.
- **Headline** (650, clamp 1.9rem to 2.6rem, 1.08, -0.03em): the single intro statement, max 26ch, balanced wrap; its trailing clause drops to Ash.
- **Section Title** (650, clamp 1.5rem to 2rem, 1.1, -0.02em): section headings, paired on one baseline with an Ash subtitle at 15px.
- **Title** (650, 1.2rem, 1.25, -0.01em): work tile and service names. The reel's film name uses the same weight at clamp 1.1rem to 1.7rem.
- **Body** (400, 17px, 1.6): reading text, 36 to 40ch measures. The About copy steps up to the lead size (clamp 1.1rem to 1.35rem, 1.55) in Dust with Bone emphasis at the same 400 weight.
- **Label** (400, 15px): nav, metadata lines, form status, socials. Form labels and fact labels at 14px.
- **Caption** (400, 13px, tabular numerals): reel counter ("01 / 02"), tile state pills, tags.
- **Wordmark** (800, 17px, +0.14em): LOWWW only.

### Named Rules
**The Three-Weight Rule.** 400 reads, 650 heads, 800 is display. No other weights, no second family.

**The Running-Time Rule.** Any counter or sequence number uses tabular numerals.

## Layout

A single centred column (max 1360px) with a fluid gutter of clamp(16px, 4vw, 48px). The sticky header is 64px tall. The intro is a one-column stack that becomes a two-column row (statement left, a short availability note right, bottom-aligned) at 960px. The showreel sits directly below at full content width, 16:9, capped at the viewport height minus 290px (never under 320px); under 560px it switches to 4:3.

The work grid is one column on phones and two at 760px, with row gaps of clamp(40px, 5vw, 56px) and column gaps of clamp(16px, 2vw, 28px). A wide tile spans both columns at 21:9. Services list in two columns at 760px; About and Contact split into two columns at 960px. Sections open with clamp(72px, 11vw, 136px) of space and a header row ruled off with a hairline. Nav and social links keep at least a 44px touch row through vertical padding.

## Elevation & Depth

Flat. There are no box shadows anywhere. Depth comes from three tonal steps of charcoal and from the films themselves. The only gradient is a functional shade over the bottom 45% of the reel (black at 72% fading to clear) so its captions stay legible over footage. The sticky header uses a 94% charcoal fill, not a blur, and gains a hairline bottom border only after scroll.

### Named Rules
**The Flat Room Rule.** Nothing floats. Surfaces separate by tone or hairline; if something needs a shadow to read, it needs a different tone instead.

## Shapes

Two shape families, deliberately contrasted. Media is square: video, canvas and title-card frames have 0 radius and no border. Interactive chrome is round: the brief button, send button, tags and tile state pills are full pills (999px), and reel controls are 44px circles. Inputs are the one middle case at a gently softened 4px. Lines are always 1px hairlines; the reel progress line is 2px.

## Components

### Buttons
Quiet, pill-shaped, and inverted on hover.
- **Shape:** full pill (999px).
- **Start a brief (header):** Bone text inside a Strong Hairline outline, 9px 16px; hover fills Bone with Charcoal text.
- **Send brief (form):** solid Bone with Charcoal text, 650 weight, 16px, 13px 24px, trailing 16px arrow icon; hover brightens to pure white; disabled drops to 55% opacity with a progress cursor.
- **Reel controls:** 44px circles, Charcoal at 55% with a 30% Bone border, 16px glyph; hover inverts to Bone.
- **Focus:** every control shows a 2px Projector Ember outline offset 3px.

### Chips
- **Tag:** 13px Dust text, Strong Hairline outline pill, 3px 10px. Carries the honesty label ("Concept", "Original") at the top right of each tile's caption.
- **Tile state:** 13px Bone on Charcoal at 70%, pill, pinned 14px from the frame's top left. Shows a play glyph at rest and swaps to the Projector Ember dot while playing.

### Cards / Containers
There are no cards. A work tile is a square film frame on Frame Black followed by an unboxed caption row (title and metadata left, tag right, 16px above). Hovered video eases to 1.02 scale over 0.9s.

### Inputs / Fields
- **Style:** Lifted Charcoal fill, 1px Hairline border, 4px radius, 12px 14px, 16px text; labels sit above at 14px Dust.
- **Hover:** border steps to Strong Hairline.
- **Focus:** border turns Projector Ember and the fill rises to Raised Charcoal; no outer glow.

### Navigation
Sticky header: wordmark left; Work and About as 15px Dust links that brighten to Bone on hover; the Start a brief pill last. Under 560px, About hides and the wordmark, Work and the pill remain.

### Showreel
The signature component. A full-width film frame that cycles the real films, captioned at the bottom over the reel shade with a tabular counter, the film name (650) and a metadata line that ends with its honesty label. Captions wipe up and out (clip-path, 0.6s, cubic-bezier(0.16, 1, 0.3, 1)) between films. A 2px progress line runs along the bottom edge in Projector Ember over a 15% Bone track. Play/pause and next sit bottom right. If the film fails, a centred Ash message replaces it on Lifted Charcoal.

### Title Card
Stands in for work without footage: the same square frame, filled Lifted Charcoal, with the project name set in Display weight bottom left and a 14px Dust line stating its status ("video coming soon", "in progress").

## Do's and Don'ts

### Do:
- **Do** give moving image every large surface; frames are 16:9 (21:9 when wide, 4:3 for the reel on phones) on Frame Black.
- **Do** keep Projector Ember to live states: playing, focus, availability, progress.
- **Do** separate regions with 1px Hairline rules and space, not boxes.
- **Do** carry an honest label (Concept, Original, In progress) in a tag on every piece of work.
- **Do** keep chrome pill-round and media square.
- **Do** use the 0.16, 1, 0.3, 1 ease for reveals and honour reduced motion by stopping autoplay and transitions.

### Don't:
- **Don't** add box shadows, glows or blurred glass; the room is flat.
- **Don't** use Projector Ember as a button fill, heading colour or decorative glow.
- **Don't** introduce a second typeface or weights beyond 400 / 650 / 800.
- **Don't** round or border video frames.
- **Don't** hide or replace the system cursor.
- **Don't** shrink the work to thumbnails or lead with a giant slogan hero.
