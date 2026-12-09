# WE3 Proposal One-Pager — Build Guide

Reference for building a new client proposal HTML from scratch. The HelloTrade v0.2 file (`projects/hello-trade/WE3-HelloTrade-BrandEvolution-v0.2.html`) is the canonical template — copy it, strip the client content, and replace.

---

## Repo placement

```
projects/<client-slug>/WE3-<ClientName>-<Topic>-v0.1.html
```

Font paths are relative. From `projects/<client>/`, the fonts resolve to `../../core/fonts/`. Do not move the HTML deeper than one level inside `projects/`.

---

## Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;600&display=swap">
```

```css
@font-face {
  font-family: "Ease SemiRounded";
  src: url("../../core/fonts/EaseSemiRounded-Regular.woff2") format("woff2"),
       url("../../core/fonts/EaseSemiRounded-Regular.woff") format("woff");
  font-weight: 400; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "Ease SemiRounded";
  src: url("../../core/fonts/EaseSemiRounded-Medium.woff2") format("woff2"),
       url("../../core/fonts/EaseSemiRounded-Medium.woff") format("woff");
  font-weight: 600; font-style: normal; font-display: swap;
}
```

Figtree is used only for the client wordmark in the header. Everything else uses Ease SemiRounded.

---

## Design tokens

```css
:root {
  /* Palette */
  --ink: #141414;        /* near-black — primary text in light mode */
  --graphite: #3F3F3F;   /* secondary text */
  --grey: #A0A0A0;       /* faint / placeholder */
  --mist: #DDDDDD;       /* borders */
  --fog: #ECECEC;        /* surfaces, Gantt break-band fill */
  --paper: #FBFBFB;      /* page background in light mode */

  --blue: #2C6AFC;       /* accent — primary brand blue */
  --blue-500: #5486FA;   /* accent hover */
  --blue-400: #87A9F7;   /* accent text in dark mode */
  --blue-300: #C0D2FC;   /* soft bars, accent border */
  --blue-200: #E2EBFE;   /* accent soft-2 */
  --blue-100: #EFF4FF;   /* callout background, pkg-card highlight */

  /* Semantic aliases — use these in CSS, not raw palette values */
  --bg: var(--paper);
  --text: var(--ink);          /* headings, strong, active labels */
  --text-2: var(--graphite);   /* body copy */
  --text-3: var(--graphite);   /* meta, secondary labels */
  --faint: var(--grey);
  --line: var(--mist);         /* all borders */
  --surface: var(--fog);       /* card/chip backgrounds */
  --accent: var(--blue);
  --accent-hover: var(--blue-500);
  --accent-text: var(--blue);  /* links, numbered counters */
  --accent-soft: var(--blue-100);
  --accent-soft-2: var(--blue-200);
  --accent-line: var(--blue-300);
  --bar-soft: var(--blue-300); /* Gantt soft bar */
  --on-accent: var(--paper);   /* text on blue fills */
  --header-bg: rgba(251,251,251,.86); /* frosted glass header */

  /* Layout */
  --font: "Ease SemiRounded", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --wrap: 1160px;              /* max content width */
  --pad: clamp(20px,4.5vw,56px); /* horizontal page padding */
  --bar-h: 110px;              /* initial pricebar height — overridden by JS */
}
```

Dark mode overrides sit in `:root[data-theme="dark"]`. The toggle JS flips `data-theme` on `<html>` and persists to `localStorage`.

---

## Page shell

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>WE3 × ClientName: Proposal</title>
  <!-- favicon: inline SVG of client icon -->
  <!-- fonts (see above) -->
  <style>/* all CSS inline — no external stylesheet */</style>
</head>
<body>
  <header class="site-head">…</header>
  <main>…</main>
  <footer class="foot">…</footer>
  <div class="pricebar" id="pricebar">…</div>
  <script>…</script>
</body>
</html>
```

Body gets `padding-bottom: var(--bar-h)` so content isn't obscured by the fixed pricebar. `html` gets `scroll-padding-bottom: var(--bar-h)` so anchor links land clear of the bar.

---

## Components

### Header

```html
<header class="site-head">
  <div class="wrap">
    <div class="lockup">
      <a href="https://www.we3.co" aria-label="WE3">
        <svg class="we3-mark" viewBox="285 193 1984 620" fill="none">
          <!-- 3 paths, fill="currentColor" — copy from v0.2 -->
        </svg>
      </a>
      <span class="x" aria-hidden="true">×</span>
      <!-- Client mark: icon + wordmark -->
      <span class="client-mark">
        <svg class="client-icon" viewBox="…">…</svg>
        <span>clientname</span>
      </span>
    </div>
    <!-- Dark mode toggle — copy button.theme-switch from v0.2 -->
  </div>
</header>
```

- `.we3-mark` renders at `height:20px` (desktop) / `height:16px` (mobile)
- Client wordmark uses Figtree 600, `font-size:22px` (desktop) / `16px` (mobile)
- Header becomes frosted glass on scroll via `.scrolled` class added by JS

---

### Hero

```html
<div class="wrap hero">
  <p class="for">A … proposal from WE3 for ClientName · Month Year</p>
  <h1>Headline — max ~17 characters wide</h1>
  <p class="lede">Lede paragraph…</p>
  <!-- Optional: package intro list -->
  <ul class="pkg-intro-list">
    <li><strong>Core:</strong> …</li>
    <li><strong>Recommended:</strong> …</li>
    <li><strong>Design Partner:</strong> …</li>
  </ul>
</div>
```

---

### Section layout

All sections share the same shell:

```html
<section id="slug">
  <div class="wrap">
    <div class="split">
      <div class="side"><h2>Section title</h2></div>
      <div><!-- content --></div>
    </div>
  </div>
</section>
```

`.split` = `4fr / 8fr` grid. At ≤760px it collapses to 1 column. The sticky `h2` inside `.side` stops being sticky at that breakpoint too.

For additional content blocks within a section separated by a rule:

```html
<div class="split scope-rule">…</div>
```

---

### Callout

```html
<div class="callout">
  <span class="c-label">Label text</span>
  <p>Body copy.</p>
</div>
```

Blue left border, soft blue background. Used for project timing, key requirements, pricing notes.

---

### Steps list

```html
<ul class="steps">
  <li class="step" id="step-1">
    <span class="num">01</span>
    <div class="s-main">
      <p class="title">Stream title</p>
      <p class="sum">One-sentence summary.</p>
      <div class="body">
        <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Week X</p>
        <ul>
          <li>Deliverable</li>
        </ul>
      </div>
    </div>
  </li>
</ul>
```

`id="step-1"` removes the top border on the first item. For 2-column deliverable lists use `<ul class="cols">` (collapses to 1 column at ≤760px).

---

### Package panel switcher

Each package gets a `div.pkg-panel` with a matching `id`. All are `hidden` by default except the one set active by `setPackage()` on load.

```html
<section id="scope">
  <div class="wrap">
    <!-- Optional shared callout (project timing etc.) -->

    <div class="pkg-panel" id="panel-core" hidden>
      <div class="scope-header">
        <div class="pkg-badge">Package I ∙ Cash Only</div>
        <h2>Core</h2>
        <p class="pkg-meta">2 Designers · 4 Weeks · Consecutive</p>
      </div>
      <!-- steps list -->
    </div>

    <div class="pkg-panel" id="panel-recommended">
      <!-- default active — no hidden attribute -->
    </div>

    <div class="pkg-panel" id="panel-partner" hidden>
    </div>
  </div>
</section>
```

Badge variants:
- Cash only: `Package I ∙ Cash Only`
- Cash + equity: `Package II · Recommended ∙ Cash+Equity`

The `.pkg-meta` line holds team size, duration, and schedule type (Consecutive / Parallel streams).

**To add or remove a package tab:** add/remove the `div.pkg-panel` in the scope section, add/remove the matching `button.pkg` in the pricebar, and add/remove the `div.timeline-panel` in the timeline section. The JS handles the rest automatically via `querySelectorAll`.

---

### Approach links

Inside the approach section, link each step to its panel:

```html
<button class="approach-pkg-link" data-panel="panel-core">View Package I scope →</button>
```

JS intercepts clicks, calls `setPackage()`, and scrolls to `#scope`.

---

### Gantt timeline

One `div.timeline-panel` per package, IDs must match `panel-X` → `tl-X` (the JS does `panelId.replace('panel-', 'tl-')`).

```html
<section id="timeline">
  <div class="wrap">
    <div class="split">
      <div class="side"><h2>Timeline</h2></div>
      <p class="intro">We start DD Month. Work pauses from DD Month to DD Month. <strong>Dates are a guide, not fixed.</strong></p>
    </div>
    <ul class="legend">
      <li><i class="l-firm"></i>Planned</li>
      <li><i class="l-soft"></i>Could move within</li>
      <li><i class="l-break"></i>Holiday break</li>
    </ul>

    <div class="timeline-panel" id="tl-core" hidden>
      <div class="scroll-x">
        <div class="gantt" role="img" aria-label="…">
          <div class="g-row g-head">
            <span class="g-label"></span>
            <span class="g-track weeks">
              <span style="left:17%">Dec 21</span>
              <!-- one span per week label, left = % of track width -->
            </span>
          </div>
          <div class="g-body">
            <!-- break band -->
            <span class="g-marker break-band"
              style="left:calc(var(--lab) + (100% - var(--lab)) * BREAK_START);
                     width:calc((100% - var(--lab)) * BREAK_WIDTH)">
              <span>Holiday break</span>
            </span>
            <!-- start marker -->
            <span class="g-marker start" style="left:var(--lab)">
              <span>Start DD Mon</span>
            </span>
            <!-- one g-row per work stream -->
            <div class="g-row">
              <span class="g-label">01 · Stream name</span>
              <span class="g-track">
                <span class="bar soft" style="left:0%;width:21%"></span>
                <span class="bar firm" style="left:0%;width:17%"></span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="timeline-notes">
        <div><h3>Week of DD Mon</h3><p>Note.</p></div>
        <!-- 4 notes, 4-column grid (→ 2-col at 980px, 1-col at 760px) -->
      </div>
    </div>
  </div>
</section>
```

**Calculating bar positions**

All `left` and `width` values on `.bar` elements are percentages of the **track width** (the `1fr` column, not the full gantt). `g-marker` positions are percentages of the **full gantt width**, so they need the label offset:

```
bar left   = (calendar day of stream start) / (total calendar days) × 100%
bar width  = (stream duration in calendar days) / (total calendar days) × 100%

marker left  = calc(var(--lab) + (100% - var(--lab)) × fraction)
marker width = calc((100% - var(--lab)) × fraction)
```

Where `fraction` is the decimal position within the total calendar span.

**Holiday break rule:** if a work stream spans the break period, split it into two bar pairs (soft + firm) — one ending before the break starts, one beginning after it ends. Never draw a bar through the break band. See the Recommended Stream 01 and Design Partner Stream 01 in v0.2 for examples.

**Soft bar** = planned range with flex (slightly wider). **Firm bar** = committed dates (narrower, sits inside the soft bar). Keep soft bars ~4pp wider on each side.

Week labels in `.weeks` use `position:absolute; left:X%` relative to the track. The `scroll-x` padding (`34px 0 32px`) accommodates the "Start" label above and the break-band label below.

---

### Pricebar

Fixed to the bottom of the viewport. Must have `id="pricebar"` for the ResizeObserver JS.

```html
<div class="pricebar" role="region" aria-label="Package selector" id="pricebar">
  <div class="wrap">
    <div class="pb-row">
      <div class="pb-pkgs" role="group" aria-label="Select a package">
        <button class="pkg" role="switch" aria-checked="false"
          data-panel="panel-core"
          data-price="€33k–38k"
          data-desc="Core: one-line description shown in pb-note.">
          <span class="p-name">Core</span>
          <span class="p-price">€33k–38k</span>
        </button>
        <!-- repeat for each package; set aria-checked="true" on the default -->
      </div>
      <div class="pb-est">
        <span class="e-label">Ballpark Estimation:</span>
        <span class="e-price" id="pb-price">€46k–52k</span>
      </div>
    </div>
    <div class="pb-note">
      <span id="pb-desc">Default package description.</span>
      <span class="pb-disc">Final calculation after we align on initial project scope.</span>
    </div>
  </div>
</div>
```

- `data-panel` ties the button to its `pkg-panel` and `timeline-panel`
- `data-price` populates `#pb-price` on switch
- `data-desc` populates `#pb-desc` on switch
- Price format: `€XXk–XXk` (no thousands separator)

---

### Equity visibility

Wrap any equity-only content in `.equity-only`:

```html
<span class="equity-only">An <strong>equity (SAFE) component</strong> of … €</span>
```

When `setPackage()` is called with a cash-only panel, it adds `no-equity` to `<body>`:

```css
.equity-only { display:inline; }
.no-equity .equity-only { display:none; }
```

To make a package cash-only, add its `panelId` to the condition in `setPackage`:

```js
document.body.classList.toggle('no-equity',
  panelId === 'panel-core' || panelId === 'panel-recommended');
```

---

### Compensation section

```html
<section id="compensation">
  <div class="wrap split">
    <div class="side"><h2>Project compensation</h2></div>
    <div>
      <div class="callout">
        <span class="c-label">Total fee</span>
        <p>A <strong>cash component</strong> of … €&thinsp;*<br>
        <span class="equity-only">An <strong>equity (SAFE) component</strong> of … €&thinsp;**<br></span>
        Optional add-ons are quoted separately.</p>
      </div>
      <div class="callout" style="margin-top:16px">
        <span class="c-label">Payment schedule</span>
        <p><strong>50% of the cash portion</strong> (… €) is due upfront upon contract signature.<br>
        The remaining 50% is due upon project completion.<br>
        <span class="equity-only">The equity (SAFE) is issued under a separate agreement.</span></p>
      </div>
      <div class="comp-notes">
        <ol>
          <li>Fees cover all design, strategy, copy and motion produced by the WE3 project team.</li>
          <li>Outside costs (font licences, travel, photography) billed to client. WE3 consults before incurring.</li>
          <li>Development is not included unless added as an add-on.</li>
        </ol>
      </div>
      <!-- Optional <details> for cash/equity footnotes -->
    </div>
  </div>
</section>
```

---

### Next steps & CTA

```html
<section class="next">
  <div class="wrap split">
    <div class="side"><h2>Next steps</h2></div>
    <div>
      <ol>
        <li>…</li>
        <li>…</li>
      </ol>
      <div class="ctas">
        <a href="mailto:gm@we3.co" class="cta">Let's talk →</a>
        <a href="https://www.we3.co" class="cta secondary">we3.co</a>
      </div>
    </div>
  </div>
</section>
```

---

### Footer

```html
<footer class="foot">
  <div class="wrap">
    <span>WE3, a global collective of designers, strategists and researchers.</span>
    <span>Prices in EUR. Prepared for ClientName · Month Year · v0.1 internal</span>
  </div>
</footer>
```

---

## JavaScript

All JS lives in a single IIFE at the bottom of `<body>`. Copy the full block from v0.2 and update only:

1. **Default active package** — change the `setPackage('panel-recommended')` call at the bottom
2. **Equity condition** — update the `no-equity` toggle line if the cash/equity split differs

The script handles:
- Header scroll border (`.site-head.scrolled`)
- Dark mode toggle (persists to `localStorage` with key `we3-ht-theme` — rename the key per client)
- Package switching (`setPackage`) — syncs scope panels, timeline panels, pricebar price/desc, equity visibility
- Approach link clicks → `setPackage` + scroll to `#scope`
- **ResizeObserver on `#pricebar`** → updates `--bar-h` on `<html>` so `body` padding and `scroll-padding-bottom` always match the actual bar height. This is critical on mobile where the bar wraps to multiple rows.

---

## Responsive breakpoints

| Breakpoint | What changes |
|---|---|
| `≤980px` | Package cards stack; comp grid stacks; timeline notes go 2-col |
| `≤760px` | Body font 16px; `.split` collapses; steps narrow; list columns collapse; header marks shrink to 16px; pricebar: price above tabs (`order:1`/`order:2`), pb-note single column, pb-disc wraps; CTAs smaller; timeline notes go 1-col |

The pricebar reorder on mobile: `pb-est { order:1 }` and `pb-pkgs { order:2; flex-basis:100% }` — price label sits above the scrollable tab row.

---

## Print

The `@media print` block flattens the layout: sticky header and pricebar become static, and all `.pkg-panel[hidden]` panels are forced visible so the full scope prints.

---

## Checklist for a new proposal

- [ ] Copy `v0.2.html` to `projects/<client>/WE3-<Client>-<Topic>-v0.1.html`
- [ ] Update `<title>` and `<link rel="icon">` (inline SVG of client icon)
- [ ] Replace WE3 mark SVG if needed (it's the same across all proposals)
- [ ] Replace client header mark (icon SVG + wordmark text, Figtree 600)
- [ ] Update hero headline, lede, package intro bullets
- [ ] Update scope panels: badge text, h2, pkg-meta, work stream steps and deliverables
- [ ] Update pricebar buttons: `data-panel`, `data-price`, `data-desc`, `.p-price` text
- [ ] Update timeline panels: Gantt bars, week labels, break-band positions, timeline-notes
- [ ] Update compensation section figures
- [ ] Update next steps list and footer line
- [ ] Update `localStorage` key in JS (e.g. `we3-clientname-theme`)
- [ ] Set correct default package in `setPackage()` call
- [ ] Set `no-equity` condition to match which packages are cash-only
- [ ] Push to `main` — GitHub Pages deploys automatically
