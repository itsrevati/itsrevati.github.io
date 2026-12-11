# Notes for Claude (Claude Code reads this automatically)

This is Revati Vaidya's personal website, a hand-drawn, solarpunk static site hosted on GitHub Pages at **itsrevati.github.io**. Read `BRAND_BRIEF.md` before changing anything visual or writing any copy.

## How the site is built

Plain HTML, CSS and JavaScript. **No framework, no build step, no npm.** Keep it that way unless Revati asks: GitHub Pages serves these files exactly as they are.

```
index.html        homepage: name, sun, flashlight, clue, three sections on a vine
work.html         "the work": opener, numbers, timeline ("the path so far"), "four things I'm proud of", contact
person.html       "the person": bio, portrait, user manual, obsessions
world.html        "the world": manifesto, workshop (projects), drawings, now
assets/css/site.css   shared styles + brand tokens (CSS variables)
assets/js/site.js     drifting doodles, flashlight, sun's eyes, clue checker
assets/fonts/         revati-hand.woff2 (web) + RevatiHand.ttf (master copy)
assets/img/           portrait, favicon; put Revati's icon drawings in assets/img/icons/
.nojekyll             tells GitHub Pages not to process the files
```

- Each page still has a small `<style>` block in its `<head>` for page-specific rules. Most styling is inline `style="..."` attributes, carried over from the design mockups. That's fine. When editing a section heavily, it's OK to move its repeated inline styles into classes in `site.css`, but don't refactor the whole site in one go.
- Doodles are inline `<svg>`. Anything with `data-depth="1.2" data-rot="-6"` drifts with the mouse (see `site.js`).
- Elements with class `hide-sm` disappear below 760px wide.

## Editing content (the main job right now)

- Content lives directly in the HTML. Find the text and edit it in place.
- Placeholders are in **[SQUARE BRACKETS]**, e.g. `[YOUR EMAIL]`, `[FAVOURITE BOOKS]`, `[CO-AUTHOR]`. `grep -n "\[" *.html` lists them all.
- The master copy of the content is Revati's "Website content workbook" doc on claude.ai. If she pastes from it, use her wording.
- Write in Revati's voice (see `BRAND_BRIEF.md` §3). Short version: concrete first, then zoom out; long looping sentences next to blunt short ones; money words for non-money things; end on a question or hope; Indian/British spelling; no corporate words (leverage, spearhead, robust, passionate…); no emoji.
- Achievements use the structure **what I did · why it mattered · how we know**, and "how we know" needs evidence: numbers, adoption, outcomes.
- Don't invent facts, numbers, names or dates. If something is missing, leave a [PLACEHOLDER] and ask.

### Open content questions (check with Revati)
- Several numbers disagree between her resumes. The site currently uses the most recent figures: team of **12** (an older resume says 7), grievance chatbot **20K daily / 5M unique** users (older says 8M+), Zen count left off (500+ vs 1,500+), A/B tests **50K** farmers.
- "$3.3M in grants I wrote" adds up $2.2M + a $1M extension + $100K. Confirm she's happy claiming all three.
- The AI Cell "hard part" line mentions an election year and three changes of senior officials in seven months. Confirm it's OK to be public.
- Ash Center paper: co-author's surname and her specific contribution.
- Links needed: Tech Policy Press piece, Ama Krushi blog, LinkedIn, email, one-page resume PDF (save as `assets/revati-vaidya-resume.pdf` and link from work.html).

## Design rules to protect

- Pixel-art backgrounds, one per page (`assets/img/bg-home.png` etc., set in `site.css` under `.bg-home` …). They're drawn to avoid each page's text, so if a page's layout changes a lot (new sections, much longer copy), ask Revati whether to regenerate that page's background with Claude on claude.ai. Colour otherwise comes from drawings, headings and soft blobs. No boxes or frames, no plain sans-serif fonts, no stock icons or icon libraries.
- Body text is always ink `#1F2A20`. Hot pink, sunflower and leaf green are for shapes, never text.
- Headings in `var(--hand)`, lowercase. Reading text in `var(--body)` (Bricolage Grotesque).
- Keep it accessible: real `<a>` and `<button>`, alt text on images, `aria-hidden="true"` on decorative SVGs, visible focus, readable on a phone.
- Respect `prefers-reduced-motion` (already handled in `site.css`).

## Known to-dos (nice to have)
- On touch screens there's no hover, so the flashlight only shows while a finger drags across the homepage. Consider a tap-to-toggle torch, or show the clue on mobile.
- Replace placeholder icons with Revati's drawings as she sends them (transparent PNG, `<img src="assets/img/icons/robot.png" alt="" aria-hidden="true">`).
- Add a social preview image (`og:image`, 1200×630) once the homepage is final.
- The clue game doesn't exist yet. When it does, link it from the "correct!" message (`#solved` in index.html) and the workshop card on world.html.

## Checking work
- Preview locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000. Or use the VS Code "Live Server" extension.
- After changes, check desktop and phone widths (Chrome DevTools → device toolbar), and that the homepage flashlight, sun and clue still work.

## Publishing
`git add . && git commit -m "…" && git push`. GitHub Pages updates the live site within a minute or two. Only commit or push when Revati asks.
