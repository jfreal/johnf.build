---
name: johnf.build
description: Farrell & Bots Software Works. A satirical software factory, painted like an old shop sign.
colors:
  paper: "#f3e6c8"
  paper-light: "#fff8e6"
  paper-dark: "#e4d1a5"
  cream: "#fff4d9"
  ink: "#1b1f1c"
  ink-soft: "#4a4a3f"
  brick: "#a5341a"
  yellow: "#f2b233"
  teal: "#2f7f86"
  teal-deep: "#1f5c62"
  office-pine: "#1f4a48"
  cardboard: "#d9ae72"
  brass: "#e0b24a"
typography:
  sign:
    fontFamily: "Alfa Slab One, Rockwell, Georgia, serif"
    fontWeight: 400
  body:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(1.125rem, 0.25vw + 1.05rem, 1.25rem)"
    lineHeight: 1.5
---

# Design System: johnf.build

## The idea

**Farrell & Bots Software Works.** John is the foreman. The AI agents are the
crew. The site is the building. The joke is played completely straight: real
signs, real brick, real products on the belt. It's over the top in the drawing
and dry in the words.

The home page is a cutaway of the factory. Under it are the rooms: the
machines, the front office, the warehouse, the human crew, the tool crib.
Every other page is the same building with less going on: brick at the top,
paper below, yellow notes taped to the side.

## Rules

- **Flat paint, thick outlines.** Solid color, 4px ink borders, square
  corners. No soft shadows, no gradients as decoration, no glass. (Gradients
  only draw things: siding lines, pegboard holes, packing tape.)
- **Two fonts.** Alfa Slab One is for signs: headings and big numbers. Zilla
  Slab is for everything a person reads.
- **Brick is the building.** The header and every hero are brick with cream
  text. Yellow marks the one or two words that matter in an h1.
- **Yellow is safety paint.** Buttons, margin notes, scoreboard numbers, "you
  are here." On brick, yellow is for large text only (24px, or bold from 18.7px):
  smaller text misses AA, hover included.
- **Brick text only on paper.** On cardboard it fails AA. Use ink there.
- **The joke is in the objects, not the effects.** A plaque, a crate, a
  whistle. If a new section needs a look, ask what it would be in a factory.
- **No warning notices.** No hazard stripes, no "days since" signs. John cut
  them on purpose.
- **No em dashes.** Same as the copy rules.

## The floor

- `src/_includes/floor-drawing.njk` is the drawing. `css/floor.css` colors and
  moves it. `js/floor.js` handles the clicks.
- Day and night are one attribute: `data-shift="night"` on `.floor` swaps the
  custom properties the drawing reads. It starts from the visitor's clock (9 PM
  to 6 AM is night) and the whistle flips it.
- Every robot has its own body, its own job, and two answers in
  `src/_data/robots.json`. A new one needs all three. No recolored copies.
- A robot's click target is a button laid over the drawing by percentage. Move
  the robot, move the numbers.
- Motion can be stopped: "Stop the line" pauses it, and
  `prefers-reduced-motion` turns it off.
- Without JavaScript the drawing still shows and the dead buttons stay hidden.
- On a phone the drawing keeps its size and scrolls sideways.

## Accessibility

WCAG 2.1 AA. Focus is a 4px outline: teal on paper, yellow on brick, on the floor
and in the office, ink on cardboard. Around the robots the yellow has an ink edge,
because the day-shift wall is pale. Every robot and sign works from the keyboard.
