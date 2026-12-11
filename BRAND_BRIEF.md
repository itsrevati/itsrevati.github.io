# Brand brief: Revati's personal website

**Feel in one line:** a sunlit bookshop crossed with a zine. Solarpunk (nature meets technology), hand-drawn, bright colour on a soft pixel-art background. Warm and composed, never generic.

**Who it's for:** people in AI policy, public AI and AI philanthropy who might hire Revati. They should leave thinking she's unusually interesting and has a lot to offer.

---

## 1. Colour

All colours are CSS variables in `assets/css/site.css`.

| Role | Name | Hex | Variable | Notes |
|---|---|---|---|---|
| Text and outlines | Ink | `#1F2A20` | `--ink` | Dark green-black, never pure black |
| Secondary text | Muted | `#4A564B` | `--muted` | Captions, roles, dates |
| Accent | Red-orange | `#E8492F` | `--red` | Sun rays, doodles; use `#D9381E` for text |
| Accent | Sunflower | `#F6C324` | `--sun` | Fills only; too light for text |
| Accent | Cobalt | `#2B5FD9` | `--cobalt` | "the work" colour |
| Accent | Hot pink | `#FF2D87` | `--hot-pink` | From Revati's portrait. **Decoration only:** underlines, flashlight, fills |
| Accent | Deep pink | `#C42E72` | `--deep-pink` | From the portrait. Pink text and headings; "the person" colour |
| Accent | Leaf green | `#6CC24A` | `--leaf` | Leaves, the vine, fills |
| Links | Deep green | `#2E7D32` | `--deep-green` | Links and green text; "the world" colour |
| Soft fills | Butter | `#FFF3C4` | `--butter` | Highlights, "four things" band |
| Soft fills | Blush | `#FFE1EE` | `--blush` | Pink blobs |
| Soft fills | Sky | `#DCE7FF` | `--sky` | Blue blobs |
| Soft fills | Mint | `#DDF2D6` | `--mint` | Green blobs |

**Rules**
- Background: a dithered pixel gradient from lavender `#E6DEFA` at the top to butter `#FFF2C2` at the bottom, with pixel-art shapes in the margins: angular shards, ink splats and banded brush smears, in soft lilac, blue, cyan, pink and yellow. Each page has its own background image (`assets/img/bg-*.png`), drawn so the shapes stay off that page's text.
- Colour beyond that comes from the drawings, headings and soft blobs, not big coloured panels.
- More colour is better, but body text is always ink. Every colour gets used; none is "the" brand colour.
- Each page has a colour: the work = cobalt, the person = deep pink, the world = deep green, say hello = red.
- Contrast: body text must pass 4.5:1 on white. Sunflower, hot pink and leaf green fail that: use them for shapes and lines, never text.

## 2. Type

| Use | Font | Variable |
|---|---|---|
| Headings, labels, nav, numbers, anything "hand-lettered" | **Revati Hand**, Revati's own handwriting (`assets/fonts/revati-hand.woff2`) | `--hand` |
| Everything you read: paragraphs, lists | **Bricolage Grotesque** (Google Fonts): modern, characterful, not clinical | `--body` |

- Headings are **lowercase** ("the work", "say hello"). Capitals only for names and emphasis.
- Revati Hand is missing these characters: → – ( ) & + % $ / - · @. They fall back to Gochi Hand automatically. To add them, redraw in Calligraphr, rebuild, convert to woff2 and replace the font file.
- Never use a plain sans-serif. Revati dislikes "clinical", depersonalised fonts.

## 3. Voice

Professional with personality. Witty. Warm but not naive. Sounds like Revati, not like a LinkedIn post.

**How she sounds at her best**
- Starts small and real (a scene, a number), then zooms out to the system.
- Finds the hidden second problem: pads weren't enough, it was *information poverty*.
- Thinks on the page: long, looping sentences that qualify and leave the turns in, set next to short blunt ones ("AI governance is already obsolete.").
- Uses money words for things that aren't money: debt, inheritance, indebted ("verification debt").
- Ends on a question or a hope, not a tidy conclusion.
- Dry, self-aware humour in parentheses.
- Indian/British spelling: colour, favourite, centre, organise, analyse.

**Avoid:** leverage, harness, spearhead, robust, seamless, cutting-edge, passionate, ecosystem, "I am thrilled to", "in today's fast-paced world", tidy three-part conclusions, emoji, hype openers.

**Register by page**
- **the work:** clearest. Concrete verbs, numbers, one claim per paragraph, a little dry humour.
- **the person:** full personal voice. Looping, warm, capitals for emphasis ("Hyderabad AGAIN") and asides allowed.
- **the world:** most lyrical. Runs of "I hope…", open questions, what we owe each other.

**The through-line of the whole site:** *how do people get information they can trust, and who builds the systems that carry it?* From Zen (age 19) → farmer phone advisory → digital public infrastructure inside India's Ministry of Agriculture → AI and the cost of verifying information.

## 4. Layout

- Mostly neat, partly scattered: tidy reading columns (max ~720px), with doodles scattered and drifting around them.
- No boxes or frames. Groupings use soft organic blobs (uneven `border-radius`) or just space.
- Slight rotations (−2° to +2°) on cards and doodles so nothing feels machine-placed.
- Generous whitespace. Lots of colour, little clutter.
- Pages work at phone width: columns stack, side doodles hide (`.hide-sm`).

## 5. Signature components

| Component | Where | How |
|---|---|---|
| Giant multicoloured name | Homepage | Each letter a span with its own colour and rotation |
| The sun with eyes that follow you | Homepage | `#sun` with `.pupil` circles, driven by `site.js` |
| Pink flashlight cursor | Homepage | `#reveal` (hidden notes and the clue) + `#torch`; `data-flashlight` on `#page` |
| Drifting doodles | Homepage | Any element with `data-depth` (and `data-rot`) moves with the mouse |
| The vine | Homepage, work timeline | Dashed or solid leaf-green line joining sections |
| Blobs | Homepage sections, user manual, workshop cards | Soft tinted shapes, never boxes |
| Wavy pink underline | Links in the hand font | `.wavy` |
| Big hand-lettered numbers | Work page | 7M+, ~10M, $3.3M, 45 |
| "what I did · why it mattered · how we know" | Work page | The structure for every achievement |

## 6. Drawings and icons

- **Style:** ink outline (`#1F2A20`, about 2.5px), filled with palette colours, slightly wobbly lines.
- **Theme:** nature + technology (solarpunk). Laptop with a sprout, robot gardener, storage cloud raining files, solar panel with a sunflower, phone with roots, server with vines, wifi petals, satellite with birds.
- **Current icons** are inline SVGs written by Claude as placeholders. Revati is gradually replacing them with her own iPad drawings: transparent PNGs, about 1000px, one per file, saved in `assets/img/icons/`.
- **Portrait:** Revati's pink line drawing, `assets/img/revati-portrait.png`.

## 7. Interactions

- Delight, not distraction: slow floating, gentle parallax, nothing that blocks reading.
- Respect `prefers-reduced-motion`: animations switch off.
- The cryptic clue: *"Last line of any good interview: you, concerning, taken on (5,5)"*. Answer: **YOU'RE HIRED**. It will eventually link to a game Revati builds.
