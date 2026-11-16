# WE3 Proposal Style Guide
Extracted from `projects/pancakeswap/WE3-PancakeSwap-AppProposal.html` — the living design system for WE3 client proposals. Use this file when building a new proposal HTML from scratch. All tokens, patterns, and component shapes are listed here; never guess or invent values.

---

## 1. Fonts

### Custom font: WE3 Ease
```css
@font-face {
  font-family: "WE3 Ease";
  src: url("https://framerusercontent.com/assets/WpqhWNiLpKOY0NF4TYpysi6lMU.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```
Served from WE3's Framer CDN. If embedding offline, replace the url() with a base64 data URI.

### Fallback: Nunito Sans
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700&display=swap">
```
Weights loaded: 400, 600, 700.

### Font stack variable
```css
--font: "WE3 Ease", "Nunito Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
```
Always use `var(--font)` — never hardcode a font family.

### Base typography
```css
body {
  font-family: var(--font);
  font-size: 17px;          /* 16px at <760px breakpoint */
  line-height: 1.58;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3 { font-weight: 400; color: var(--text); }
strong { font-weight: 600; color: var(--text); }
```
Headings use weight 400 (not bold). Bold only via `<strong>`.

### Type scale
| Element | Size | Line-height | Tracking | Notes |
|---|---|---|---|---|
| `body` | 17px | 1.58 | — | 16px below 760px |
| `h1` (hero) | `clamp(2.5rem, 6.6vw, 5.4rem)` | 1.02 | -0.035em | max-width: 17ch |
| `h2` | `clamp(1.9rem, 3.8vw, 3rem)` | 1.05 | -0.025em | sticky in sidebar |
| `h3` | 1.35rem | 1.25 | -0.015em | option/step titles |
| `.fit-lead` | `clamp(1.3rem, 2.2vw, 1.65rem)` | 1.3 | -0.015em | hero paragraph |
| `.intro` | 1.08rem | — | — | section intro paragraph |
| `.sum` | 1.05rem | — | — | step/option summary |
| `.title` (step) | 1.4rem | 1.2 | -0.015em | — |
| `.num` / `.letter` | 1.7rem | 1.1 | -0.03em / -0.02em | accent color |
| `.lede` | `clamp(1.05rem, 1.6vw, 1.22rem)` | 1.5 | — | hero description |
| `.for` | 16px | — | — | meta/label above h1 |
| `.facts dt` | 14px | — | — | label |
| `.facts dd` | `clamp(1.1rem, 1.8vw, 1.4rem)` | — | -0.01em | value |
| `table.people` | 16px | — | — | — |
| `.callout .c-label` | 13px | — | — | weight 600, accent color |
| `.legend` | 14px | — | — | timeline legend |
| `.gantt` | 14px | — | — | gantt chart |
| `.ends` | 12.5px | — | — | scale end labels |
| `.level-desc` | 15.5px | — | — | option level description |
| `.rec-note` | 13.5px | — | — | recommendation text |
| `.scale .off` | 13px | — | — | scale OFF button |
| `.seg` | 12px | — | — | scale segment labels |
| `.pkg .p-name` | 15px | 1.2 | — | package name |
| `.pkg .p-price` | 13px | — | — | tabular-nums |
| `.pb-est .e-label` | 13px | — | — | "Estimate" label |
| `.pb-est .e-price` | `clamp(1.4rem, 2.6vw, 1.9rem)` | 1.05 | -0.02em | tabular-nums |
| `.pb-note` | 13px | — | — | bar note |
| `.cta` | 16px | — | — | weight 600 |
| `.foot` | 14px | — | — | footer |
| `a` | — | — | — | text-underline-offset: 3px |

---

## 2. Color Tokens

### Primitives
```css
--ink:       #141414   /* near-black */
--graphite:  #3F3F3F   /* dark grey */
--grey:      #A0A0A0   /* mid grey */
--mist:      #DDDDDD   /* light grey */
--fog:       #ECECEC   /* very light grey */
--paper:     #FBFBFB   /* off-white background */

--blue:      #2C6AFC   /* primary accent */
--blue-500:  #5486FA   /* hover state */
--blue-400:  #87A9F7
--blue-300:  #C0D2FC   /* accent line / bar fill */
--blue-200:  #E2EBFE   /* soft accent 2 */
--blue-100:  #EFF4FF   /* soft accent (lightest) */
```

### Semantic aliases (light mode)
```css
--bg:          var(--paper)
--text:        var(--ink)           /* headings + highlights */
--text-2:      var(--graphite)      /* body text */
--text-3:      var(--graphite)      /* meta / labels */
--faint:       var(--grey)          /* deemphasised */
--line:        var(--mist)          /* borders + dividers */
--surface:     var(--fog)           /* card / input backgrounds */
--accent:      var(--blue)
--accent-hover:var(--blue-500)
--accent-text: var(--blue)          /* inline accent text */
--accent-soft: var(--blue-100)      /* callout background */
--accent-soft-2:var(--blue-200)     /* hover on scale segments */
--accent-line: var(--blue-300)      /* accent borders */
--bar-soft:    var(--blue-300)      /* soft gantt bars */
--on-accent:   var(--paper)         /* text on accent bg */
--header-bg:   rgba(251, 251, 251, .86)  /* frosted glass header */
```

### Dark mode overrides
Applied by `@media (prefers-color-scheme: dark)` when `[data-theme="light"]` is not set, OR by `[data-theme="dark"]` on `:root`.
```css
--bg:          var(--ink)
--text:        #FFFFFF
--text-2:      var(--mist)
--text-3:      var(--grey)
--faint:       var(--graphite)
--line:        var(--graphite)
--surface:     rgba(63, 63, 63, .45)
--accent-text: var(--blue-400)
--accent-soft: rgba(44, 106, 252, .14)
--accent-soft-2:rgba(84, 134, 250, .26)
--accent-line: rgba(135, 169, 247, .5)
--bar-soft:    rgba(84, 134, 250, .38)
--header-bg:   rgba(20, 20, 20, .86)
```
Toggle via `document.documentElement.setAttribute("data-theme", "dark"|"light")`.

---

## 3. Layout & Spacing

### Core variables
```css
--wrap: 1160px       /* max page width */
--pad:  clamp(20px, 4.5vw, 56px)   /* horizontal gutter */
--bar-h: 120px       /* sticky price bar height; used as bottom padding */
```

### Wrapper
```css
.wrap { max-width: var(--wrap); margin: 0 auto; padding-left: var(--pad); padding-right: var(--pad); }
```
Use `.wrap` on every section's inner container.

### Section rhythm
```css
section { padding: clamp(56px, 9vw, 112px) 0; border-top: 1px solid var(--line); }
```
All major sections use the same vertical padding formula. Each section gets a top divider line.

### Two-column split layout
```css
.split { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(24px, 5vw, 72px); }
.split > .side h2 { position: sticky; top: 104px; }     /* sidebar h2 sticks */
.fit-side .stick { position: sticky; top: 104px; }       /* sticky content block variant */
```
The 4:8 column ratio (1/3 — 2/3 approximately) is the standard split layout. Used in every main section.

---

## 4. Document Structure

### Head requirements
```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700&display=swap">
```
Plus the `@font-face` for WE3 Ease and all CSS in a `<style>` block.

### Body padding
```css
body { padding-bottom: var(--bar-h); }
```
Always set — the sticky price bar overlaps bottom content otherwise.

### HTML scroll behavior
```css
html {
  scroll-padding-top: calc(env(safe-area-inset-top, 0px) + 84px);
  scroll-padding-bottom: var(--bar-h);
}
```

---

## 5. Components

### Header (site-head)
Frosted-glass sticky header with logo lockup, client mark, and theme toggle.
```css
.site-head {
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 20;
  background: var(--header-bg);
  backdrop-filter: saturate(1.4) blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color .2s ease;
}
.site-head.scrolled { border-bottom-color: var(--line); }
.site-head .wrap { display: flex; align-items: center; justify-content: space-between; height: 68px; gap: 16px; }
```
Add `scrolled` class via JS on scroll. The `×` separator uses `.lockup .x { color: var(--faint); font-size: 18px; }`.

WE3 mark: `height: 20px`. Client mark: `height: 22px` (adjust per client logo). Both use `color: var(--text)` — inline SVG with `fill="currentColor"`.

### Theme toggle
```css
.theme-switch { appearance: none; border: 0; background: transparent; padding: 4px; cursor: pointer; border-radius: 999px; }
.theme-switch .track { width: 44px; height: 26px; border-radius: 999px; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }
.theme-switch .knob { position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: var(--paper); box-shadow: 0 1px 2px rgba(20,20,20,.2); transition: transform .25s cubic-bezier(.3,.7,.2,1); }
/* Active (dark mode) state: */
.theme-switch[aria-checked="true"] .track { background: var(--accent); box-shadow: none; }
.theme-switch[aria-checked="true"] .knob { transform: translateX(18px); background: var(--ink); color: var(--paper); }
```
Toggle sun/moon icons using `.sun` / `.moon` with `display: none` alternation based on `aria-checked`.

### Hero
```css
.hero { padding-top: clamp(56px, 11vw, 136px); padding-bottom: clamp(48px, 8vw, 96px); }
.hero .for { color: var(--text-3); font-size: 16px; margin-bottom: 28px; }
```
`.for` is the small label above the h1 (e.g. "An interactive discussion artifact from WE3 for …").

### Facts bar (key stats under hero)
```css
.facts { margin: clamp(48px, 7vw, 80px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--line); }
.facts div { padding: 18px 20px 0 0; }
.facts dt { color: var(--text-3); font-size: 14px; }
.facts dd { margin: 4px 0 0; font-size: clamp(1.1rem, 1.8vw, 1.4rem); letter-spacing: -0.01em; color: var(--text); }
```
Use a `<dl>` with `<div>` wrappers per item. At ≤760px: single column, each item gets a bottom border instead.

### Callout
```css
.callout {
  margin: 4px 0 1.1em;
  padding: 14px 18px 15px;
  background: var(--accent-soft);
  border-left: 3px solid var(--accent);
  border-radius: 0 12px 12px 0;
  color: var(--text);
  max-width: 40em;
}
.callout .c-label { display: block; font-size: 13px; font-weight: 600; color: var(--accent-text); margin-bottom: 3px; }
.callout p { margin: 0; }
```
Used to highlight strategic observations inside body text. `.c-label` is an optional tag/label above the callout body.

### Core steps list
Numbered list of must-have delivery phases.
```css
.steps { list-style: none; margin: 40px 0 0; padding: 0; }
.step { display: grid; grid-template-columns: 3.4rem minmax(0, 1fr); column-gap: 16px; padding: 30px 0 34px; border-top: 1px solid var(--line); }
.step .num { font-size: 1.7rem; line-height: 1.1; letter-spacing: -0.03em; color: var(--accent-text); font-variant-numeric: tabular-nums; }
.title { font-size: 1.4rem; line-height: 1.2; letter-spacing: -0.015em; }
.sum { color: var(--text); font-size: 1.05rem; margin: 6px 0 14px; max-width: 40em; }
.s-main .body { max-width: 40em; }
.body ul { margin: 0 0 1em; padding-left: 1.1em; }
.body ul.cols { columns: 2; column-gap: 32px; }
.body li { margin-bottom: 4px; break-inside: avoid; }
```
Two-column `<ul class="cols">` within a step body for lists of items.

### People table (inside steps)
```css
table.people { border-collapse: collapse; width: 100%; font-size: 16px; }
.people th, .people td { text-align: left; vertical-align: top; padding: 10px 0; border-top: 1px solid var(--line); }
.people tr:first-child th, .people tr:first-child td { border-top: 0; padding-top: 2px; }
.people th { font-weight: 400; color: var(--text); width: 34%; padding-right: 20px; }
.people th span { display: block; color: var(--text-3); font-size: 14px; }  /* sub-label below name */
```
No outer border. Dividers only between rows.

### Options (scope levers)
Interactive 5-level scope controls. Each option is a grid with letter, description, and control column.
```css
.options { margin-top: 40px; }
.option {
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr) minmax(260px, 320px);
  column-gap: 16px;
  padding: 30px 0 34px;
  border-top: 1px solid var(--line);
}
.option .letter { font-size: 1.7rem; line-height: 1.1; letter-spacing: -0.02em; color: var(--accent-text); }
.option[data-level="0"] .letter { color: var(--text-3); }  /* deselected state */
.option .o-ctl { padding-left: clamp(8px, 2vw, 24px); }
```

#### Scale (meter + off toggle)
```css
.scale { display: flex; gap: 6px; align-items: stretch; }
.scale button { appearance: none; font: inherit; cursor: pointer; border: 0; position: relative; }
/* OFF button */
.scale .off { font-size: 13px; padding: 0 12px; height: 34px; border-radius: 999px; background: transparent; color: var(--text-2); box-shadow: inset 0 0 0 1.5px var(--line); }
.scale .off[aria-checked="true"] { background: var(--text); color: var(--bg); box-shadow: none; }
/* Meter (5-segment bar) */
.meter { flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; }
.seg { height: 34px; background: var(--surface); color: var(--text-3); font-size: 12px; transition: background-color .15s ease, color .15s ease; }
.seg:first-child { border-radius: 999px 4px 4px 999px; }
.seg:last-child { border-radius: 4px 999px 999px 4px; }
.seg:not(:first-child):not(:last-child) { border-radius: 4px; }
.seg:hover { background: var(--accent-soft-2); }
.seg.fill { background: var(--accent); color: var(--on-accent); }
.seg.fill:hover { background: var(--accent-hover); }
/* Recommendation dot (small dot below recommended level) */
.scale .rec::after {
  content: "";
  position: absolute; left: 50%; bottom: -9px;
  width: 5px; height: 5px; margin-left: -2.5px;
  border-radius: 50%;
  background: var(--accent-text);
}
/* Scale end labels */
.ends { display: flex; justify-content: space-between; font-size: 12.5px; color: var(--text-3); margin: 14px 0 0 64px; }
/* Level description text */
.level-desc { margin: 14px 0 6px; color: var(--text); font-size: 15.5px; min-height: 3em; }
.level-desc b { font-weight: 600; }
/* Recommendation note */
.rec-note { font-size: 13.5px; color: var(--accent-text); display: flex; align-items: center; gap: 8px; }
.rec-note::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--accent-text); }
```

### Image shots (floating phone mockup in sidebar)
```css
.shots {
  position: absolute; top: -10px; left: -6px;
  width: min(320px, 100%, calc((100vh - 104px - var(--bar-h) - 24px) * 0.4615));
  aspect-ratio: 1170 / 2535;
  pointer-events: none; z-index: 2;
}
.shots img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  border-radius: 22px;
  box-shadow: 0 1px 2px rgba(20,20,20,.12), 0 18px 48px rgba(20,20,20,.22);
  opacity: 0; transform: translateY(8px) scale(.98);
  transition: opacity .22s ease, transform .3s cubic-bezier(.3,.7,.2,1);
}
.shots img.on { opacity: 1; transform: none; }
```

### Reference underline (inline hover-to-reveal)
```css
.ref {
  text-decoration: underline dashed var(--blue-400);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  cursor: default;
  border-radius: 2px;
  transition: text-decoration-color .15s ease, color .15s ease;
}
.ref:hover, .ref:focus-visible, .ref.on { text-decoration-color: var(--accent); color: var(--text); }
```
Used on inline text that triggers a sidebar image. `.on` = active state.

### Timeline (Gantt chart)
```css
.legend { display: flex; flex-wrap: wrap; gap: 8px 22px; font-size: 14px; color: var(--text-3); margin: 32px 0 0; padding: 0; list-style: none; }
.legend li { display: inline-flex; align-items: center; gap: 8px; }
.legend i { width: 22px; height: 10px; border-radius: 3px; }
.legend .l-firm { background: var(--accent); }
.legend .l-soft { background: var(--bar-soft); }
.legend .l-out { background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }

.scroll-x { overflow-x: auto; margin-top: 8px; padding: 34px 0 32px; -webkit-overflow-scrolling: touch; }
.gantt { --lab: 260px; min-width: 1000px; font-size: 14px; }
.g-row { display: grid; grid-template-columns: var(--lab) 1fr; align-items: center; height: 32px; position: relative; }
.g-row.g-sep { margin-top: 14px; }
.g-head { height: 30px; color: var(--text-3); font-size: 13px; }
.g-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right: 14px; color: var(--text); }
.g-label b { font-weight: 400; color: var(--accent-text); display: inline-block; width: 1.6em; }
.g-track { position: relative; height: 100%; }
.g-body .g-track { background-image: repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 6.6667%); }
.bar { position: absolute; top: 9px; height: 14px; transition: background-color .2s ease, opacity .2s ease, left .3s ease, width .3s ease; }
.bar.soft { background: var(--bar-soft); border-radius: 7px; }
.bar.firm { background: var(--accent); border-radius: 5px; }
/* Deselected row */
.g-row[data-status="out"] .bar.firm { background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }
.g-row[data-status="out"] .bar.soft { opacity: 0; }
.g-row[data-status="out"] .g-label { opacity: .4; }
/* Markers (vertical overlays) */
.g-marker { position: absolute; top: -4px; bottom: 0; pointer-events: none; }
.g-marker.bbw { background: var(--accent-soft); border-left: 1px solid var(--accent-line); border-right: 1px solid var(--accent-line); }
.g-marker.start { width: 0; border-left: 1.5px solid var(--text); }
.g-marker > span { position: absolute; bottom: -24px; left: 0; white-space: nowrap; font-size: 12.5px; color: var(--accent-text); font-weight: 600; }
.g-marker.start > span { color: var(--text); bottom: auto; top: -26px; transform: translateX(-50%); background: var(--bg); padding: 0 6px; }
```

Grid column `.g-body` background uses a repeating gradient to draw week lines automatically — no SVG needed.

#### Timeline notes (2×2 / 1×4 grid below Gantt)
```css
.timeline-notes { margin-top: 40px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
.timeline-notes h3 { font-size: 1.1rem; margin-bottom: 6px; letter-spacing: -0.01em; }
.timeline-notes p { font-size: 15px; margin: 0; }
```
Collapses to 2 columns at ≤980px, 1 column at ≤760px.

### Next steps list
```css
.next ol { list-style: none; counter-reset: n; padding: 0; margin: 0 0 36px; }
.next li { counter-increment: n; display: grid; grid-template-columns: 2.4rem 1fr; padding: 16px 0; border-top: 1px solid var(--line); font-size: 1.1rem; color: var(--text); }
.next li:first-child { border-top: 0; padding-top: 4px; }
.next li::before { content: counter(n); color: var(--accent-text); }
```

### CTAs (buttons)
```css
.cta { display: inline-flex; align-items: center; text-decoration: none; background: var(--accent); color: var(--paper); padding: 14px 22px; border-radius: 999px; font-size: 16px; font-weight: 600; transition: background-color .15s ease; }
.cta:hover { background: var(--accent-hover); }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.cta.secondary { background: transparent; color: var(--accent-text); box-shadow: inset 0 0 0 1.5px var(--accent); }
.cta.secondary:hover { background: var(--accent-soft); }
```

### Sticky price bar
Fixed bar at the bottom of the viewport. Contains package selector chips + running estimate.
```css
.pricebar {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 25;
  background: var(--header-bg);
  backdrop-filter: saturate(1.4) blur(16px);
  border-top: 1px solid var(--line);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.pb-row { display: flex; align-items: center; gap: 12px 28px; padding-top: 12px; }
.pb-pkgs { display: flex; gap: 6px; overflow-x: auto; flex: 1; min-width: 0; scrollbar-width: none; padding: 2px; }
.pb-pkgs::-webkit-scrollbar { display: none; }
/* Package chip */
.pkg {
  appearance: none; font: inherit; cursor: pointer; text-align: left; white-space: nowrap;
  border: 0; border-radius: 12px; padding: 8px 14px 9px;
  background: transparent; color: var(--text);
  box-shadow: inset 0 0 0 1px var(--line);
  display: flex; flex-direction: column; gap: 1px;
  transition: background-color .15s ease, box-shadow .15s ease;
}
.pkg:hover { box-shadow: inset 0 0 0 1px var(--accent-line); }
.pkg[data-pkg="recommended"] { box-shadow: inset 0 0 0 1px var(--blue-400); }
.pkg[data-pkg="recommended"]:hover { box-shadow: inset 0 0 0 1px var(--accent); }
.pkg[aria-checked="true"] { background: var(--accent); color: var(--on-accent); box-shadow: none; }
.pkg[aria-checked="true"] .p-price { color: var(--on-accent); opacity: .85; }
/* Price estimate */
.pb-est .e-label { font-size: 13px; color: var(--text-3); display: block; }
.pb-est .e-price { font-size: clamp(1.4rem, 2.6vw, 1.9rem); line-height: 1.05; letter-spacing: -0.02em; color: var(--text); font-variant-numeric: tabular-nums; }
/* Note row below bar */
.pb-note { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 4px 32px; font-size: 13px; color: var(--text-3); padding-top: 8px; padding-bottom: 12px; }
.pb-note .pb-disc { grid-column: 2; text-align: right; white-space: nowrap; }
.pb-note [data-desc] { color: var(--text-2); }
.pb-note .pb-flag { display: block; color: var(--accent-text); font-weight: 600; margin-top: 2px; }
.pb-note .pb-flag[hidden] { display: none; }
```

### Footer
```css
.foot { padding: 40px 0 56px; border-top: 1px solid var(--line); color: var(--text-3); font-size: 14px; }
.foot .wrap { display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
```

---

## 6. Utility Classes

```css
.wrap     /* max-width container, centered with --pad gutter */
.split    /* 4:8 two-column grid */
.vh       /* visually hidden (screen reader only) */
```

---

## 7. Interactions & Animation

### Standard transitions
```css
/* Background + color */  transition: background-color .25s ease, color .25s ease;
/* Border color */        transition: border-color .2s ease;
/* Opacity + position */  transition: opacity .2s ease, transform .3s cubic-bezier(.3,.7,.2,1);
/* Image crossfade */     transition: opacity .22s ease, transform .3s cubic-bezier(.3,.7,.2,1);
/* Segment fill */        transition: background-color .15s ease, color .15s ease;
/* CTA hover */           transition: background-color .15s ease;
/* Gantt bar move */      transition: background-color .2s ease, opacity .2s ease, left .3s ease, width .3s ease;
/* Theme knob */          transition: transform .25s cubic-bezier(.3,.7,.2,1);
```

### Image fade-in pattern (`.shots img`)
```css
/* Default (hidden): */
opacity: 0; transform: translateY(8px) scale(.98);
/* Active (.on): */
opacity: 1; transform: none;
```
Add/remove `.on` class with JS to crossfade images.

### Scroll header border
```js
document.addEventListener("scroll", () => {
  document.querySelector(".site-head").classList.toggle("scrolled", window.scrollY > 0);
});
```

### Focus ring (all interactive elements)
```css
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 6px; }
```

---

## 8. Responsive Breakpoints

| Breakpoint | Changes |
|---|---|
| `max-width: 980px` | Options: 2-col becomes 1-col (ctl drops below); timeline-notes → 2 cols |
| `max-width: 760px` | Body font 16px; split → single col; shots hidden; facts single col; steps/options col width narrows; people table → 40%; lockup gaps shrink; pricebar reflows |
| `max-width: 520px` | People table fully block-stacked |

### Mobile pricebar reflow (≤760px)
```css
.pb-row { flex-wrap: wrap; }
.pb-pkgs { order: 2; flex-basis: 100%; }
.pb-est { order: 1; text-align: left; display: flex; align-items: baseline; gap: 10px; }
.pb-note [data-desc] { display: none; }
.pb-note { grid-template-columns: 1fr; }
.pb-note .pb-disc { grid-column: 1; text-align: left; white-space: normal; }
```

---

## 9. Special Media Queries

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; }
}
@media print {
  body { padding-bottom: 0; }
  .site-head { position: static; }
  .pricebar { position: static; }
  .step, .option { break-inside: avoid; }
}
```

---

## 10. Safe Area Insets (iOS notch / home bar)
```css
body::before { /* notch fill bar */
  content: ""; position: fixed; inset: 0 0 auto;
  height: env(safe-area-inset-top, 0px);
  z-index: 30; background: var(--header-bg);
}
:root { padding-top: env(safe-area-inset-top, 0px); }
.site-head { top: env(safe-area-inset-top, 0px); }
.pricebar { padding-bottom: env(safe-area-inset-bottom, 0px); }
```

---

## 11. Logos & Brand Assets

### WE3 wordmark (inline SVG)
`viewBox="285 193 1984 620"`, `fill="none"`, rendered using `fill="currentColor"` on paths. Applied as `color: var(--text)` so it adapts to dark mode. Display height: 20px (mobile: 16px).

### WE3 Favicon
Inline SVG data URI in `<link rel="icon">` — the WE3 bunny/bear mark in `#F4EEFF` / `#633001` / `#D1884F`.

### Client mark
Add a second SVG beside the WE3 mark in `.lockup`, separated by `.x` (×). Recommended height 22px. Use `fill="currentColor"` with `color: var(--text)`.

---

## 12. Data Attributes

| Attribute | Element | Values | Effect |
|---|---|---|---|
| `data-theme` | `:root` | `"light"` / `"dark"` | Forces theme, overrides OS preference |
| `data-level` | `.option` | `"0"` ... `"5"` | Level 0 dims the option letter |
| `data-status` | `.g-row` | `"out"` / `""` | Dims gantt row when module deselected |
| `data-pkg` | `.pkg` | `"recommended"` | Blue border on recommended package |
| `data-desc` | `.pb-note` span | any | Hides on mobile |
| `aria-checked` | `.theme-switch`, `.scale .off`, `.pkg` | `"true"` / `"false"` | Active state |

---

## 13. Quick Start Template (agent instructions)

When building a new proposal HTML:

1. Copy the full `<style>` block from `WE3-PancakeSwap-AppProposal.html` verbatim.
2. Replace client-specific content (name, logo, project title) only.
3. Use `.split` + `.side` + content column for every section.
4. All section headings go in `.side h2`; body content in the right column.
5. Use `.steps` list for the core delivery phases.
6. Use `.options` with `.scale` / `.meter` for configurable scope items.
7. Add a Gantt chart if timeline is specified (`.scroll-x > .gantt`).
8. Always include the sticky `.pricebar` with at least one `.pkg` chip.
9. Close with `.next` ordered list + `.ctas` buttons, then `.foot`.
10. Add dark mode toggle button (`.theme-switch`) in the header.
11. Never hardcode pixel values that have CSS variable equivalents.
12. Never use a font family other than `var(--font)`.
