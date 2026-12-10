import { addPropertyControls, ControlType } from "framer"
import { useMemo } from "react"

type Package = "core" | "recommended" | "partner"

const RAW_HTML = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>WE3 × HelloTrade: Brand evolution proposal v0.2</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2079%2064%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M72.1305%202.45693C66.2473%20-1.26108%2056.5205%202.86558%2047.6351%2011.9362C46.7601%2012.8272%2045.2522%2012.1639%2045.3397%2010.9179C45.6426%206.56349%2044.7272%203.32782%2042.4453%201.88081C36.3332%20-1.97788%2022.7763%208.37895%2012.161%2025.0262C1.53892%2041.6668%20-2.11619%2058.2873%203.99586%2062.146C8.80204%2065.1807%2018.2192%2059.4128%2027.1921%2048.7076C28.0133%2047.7295%2029.5884%2048.3325%2029.5615%2049.6053C29.4538%2055.1522%2031.0222%2059.4999%2034.3811%2061.6302C42.2972%2066.6344%2057.1667%2057.4433%2067.5935%2041.1041C78.0204%2024.765%2080.0532%207.46117%2072.1372%202.45693H72.1305Z%22%20fill%3D%22%23FD4C00%22%2F%3E%3C%2Fsvg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;600&display=swap">
<style>
@font-face {
  font-family: "Ease SemiRounded";
  src: url("https://dloerke.github.io/we3-internal-tools/core/fonts/EaseSemiRounded-Regular.woff2") format("woff2"),
       url("https://dloerke.github.io/we3-internal-tools/core/fonts/EaseSemiRounded-Regular.woff") format("woff");
  font-weight: 400; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "Ease SemiRounded";
  src: url("https://dloerke.github.io/we3-internal-tools/core/fonts/EaseSemiRounded-Medium.woff2") format("woff2"),
       url("https://dloerke.github.io/we3-internal-tools/core/fonts/EaseSemiRounded-Medium.woff") format("woff");
  font-weight: 600; font-style: normal; font-display: swap;
}

:root {
  --ink: #141414; --graphite: #3F3F3F; --grey: #A0A0A0; --mist: #DDDDDD; --fog: #ECECEC; --paper: #FBFBFB;
  --blue: #2C6AFC; --blue-500: #5486FA; --blue-400: #87A9F7; --blue-300: #C0D2FC; --blue-200: #E2EBFE; --blue-100: #EFF4FF;
  --bg: var(--paper); --text: var(--ink); --text-2: var(--graphite); --text-3: var(--graphite);
  --faint: var(--grey); --line: var(--mist); --surface: var(--fog);
  --accent: var(--blue); --accent-hover: var(--blue-500); --accent-text: var(--blue);
  --accent-soft: var(--blue-100); --accent-soft-2: var(--blue-200); --accent-line: var(--blue-300);
  --bar-soft: var(--blue-300); --on-accent: var(--paper); --header-bg: rgba(251,251,251,.86);
  --font: "Ease SemiRounded",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  --wrap: 1160px; --pad: clamp(20px,4.5vw,56px); --bar-h: 110px;
  color-scheme: light;
}
:root[data-theme="dark"] {
  --bg: var(--ink); --text: #FFFFFF; --text-2: var(--mist); --text-3: var(--grey); --faint: var(--graphite);
  --line: var(--graphite); --surface: rgba(63,63,63,.45);
  --accent-text: var(--blue-400); --accent-soft: rgba(44,106,252,.14); --accent-soft-2: rgba(84,134,250,.26);
  --accent-line: rgba(135,169,247,.5); --bar-soft: rgba(84,134,250,.38); --header-bg: rgba(20,20,20,.86);
  color-scheme: dark;
}

*,*::before,*::after { box-sizing: border-box; }
:root { padding-top: env(safe-area-inset-top,0px); }
html { scroll-padding-top: calc(env(safe-area-inset-top,0px) + 84px); scroll-padding-bottom: var(--bar-h); -webkit-text-size-adjust: 100%; }
body { margin:0; background:var(--bg); color:var(--text-2); font-family:var(--font); font-size:17px; line-height:1.58; -webkit-font-smoothing:antialiased; padding-bottom:var(--bar-h); transition:background-color .25s ease,color .25s ease; }
svg { max-width:100%; }
a { color:var(--accent-text); text-underline-offset:3px; }
strong { color:var(--text); font-weight:600; }
:focus-visible { outline:2px solid var(--accent); outline-offset:3px; border-radius:6px; }
.wrap { max-width:var(--wrap); margin:0 auto; padding-left:var(--pad); padding-right:var(--pad); }
h1,h2,h3 { font-weight:400; margin:0; color:var(--text); }
p { margin:0 0 1em; }
.vh { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* Header */
body::before { content:""; position:fixed; inset:0 0 auto; height:env(safe-area-inset-top,0px); z-index:30; background:var(--header-bg); }
.site-head { position:sticky; top:env(safe-area-inset-top,0px); z-index:20; background:var(--header-bg); -webkit-backdrop-filter:saturate(1.4) blur(14px); backdrop-filter:saturate(1.4) blur(14px); border-bottom:1px solid transparent; transition:border-color .2s ease; }
.site-head.scrolled { border-bottom-color:var(--line); }
.site-head .wrap { display:flex; align-items:center; justify-content:space-between; height:68px; gap:16px; }
.lockup { display:flex; align-items:center; gap:14px; min-width:0; color:var(--text); }
.lockup .x { color:var(--faint); font-size:18px; line-height:1; }
.lockup a { color:inherit; display:block; line-height:0; border-radius:4px; }
.we3-mark { height:20px; width:auto; display:block; color:var(--text); transition:color .25s ease; }
.ht-mark { display:inline-flex; align-items:center; gap:8px; white-space:nowrap; }
.ht-icon { height:20px; width:auto; display:block; }
.ht-mark span { font-family:'Figtree','Ease SemiRounded',sans-serif; font-size:22px; font-weight:600; color:var(--text); letter-spacing:-0.02em; line-height:1; transition:color .25s ease; }
.ht-mark em { font-style:normal; }
.theme-switch { appearance:none; border:0; background:transparent; padding:4px; margin:-4px; cursor:pointer; border-radius:999px; }
.theme-switch .track { position:relative; display:block; width:44px; height:26px; border-radius:999px; background:var(--surface); box-shadow:inset 0 0 0 1px var(--line); transition:background-color .25s ease; }
.theme-switch .knob { position:absolute; top:3px; left:3px; width:20px; height:20px; border-radius:50%; background:var(--paper); color:var(--ink); box-shadow:0 1px 2px rgba(20,20,20,.2); display:grid; place-items:center; transition:transform .25s cubic-bezier(.3,.7,.2,1),background-color .25s ease; }
.theme-switch .knob svg { width:12px; height:12px; }
.theme-switch .moon { display:none; }
.theme-switch[aria-checked="true"] .track { background:var(--accent); box-shadow:none; }
.theme-switch[aria-checked="true"] .knob { transform:translateX(18px); background:var(--ink); color:var(--paper); }
.theme-switch[aria-checked="true"] .sun { display:none; }
.theme-switch[aria-checked="true"] .moon { display:block; }

/* Hero */
.hero { padding-top:clamp(40px,8vw,96px); padding-bottom:clamp(28px,5vw,64px); }
.hero .for { color:var(--text-3); font-size:16px; margin-bottom:20px; }
.hero h1 { font-size:clamp(2.5rem,6.6vw,5.4rem); line-height:1.02; letter-spacing:-0.035em; max-width:17ch; }
.hero .lede { margin-top:24px; max-width:34em; font-size:clamp(1.05rem,1.6vw,1.22rem); line-height:1.5; }
.pkg-cards { margin-top:clamp(32px,5vw,56px); display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:var(--line); border:1px solid var(--line); }
.pkg-card { background:var(--bg); padding:20px 24px 24px; display:flex; flex-direction:column; gap:8px; }
.pkg-card .c-num { font-size:12px; letter-spacing:.07em; text-transform:uppercase; color:var(--faint); }
.pkg-card .c-name { font-size:1.2rem; letter-spacing:-0.015em; color:var(--text); font-weight:400; }
.pkg-card .c-dur { font-size:13px; color:var(--text-3); }
.pkg-card .c-desc { font-size:15px; line-height:1.5; margin-top:6px; }
.pkg-card.recommended { background:var(--accent-soft); }
.pkg-card .c-rec { display:inline-block; font-size:11px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; color:var(--accent-text); margin-bottom:2px; }

/* Sections */
section { padding:clamp(52px,8vw,104px) 0; border-top:1px solid var(--line); }
.split { display:grid; grid-template-columns:minmax(0,4fr) minmax(0,8fr); gap:clamp(24px,5vw,72px); }
.split > .side h2 { position:sticky; top:104px; }
.ref { text-decoration:underline dashed var(--blue-300); text-decoration-thickness:1.5px; text-underline-offset:4px; }
h2 { font-size:clamp(1.9rem,3.8vw,3rem); line-height:1.05; letter-spacing:-0.025em; }
.intro { max-width:36em; font-size:1.08rem; margin:0; }

/* Callouts */
.callout { margin:4px 0 1.1em; padding:14px 18px 15px; background:var(--accent-soft); border-left:3px solid var(--accent); color:var(--text); max-width:40em; }
.callout .c-label { display:block; font-size:13px; font-weight:600; color:var(--accent-text); margin-bottom:3px; }
.callout p { margin:0; }

/* Fit */
.fit article { display:grid; grid-template-columns:minmax(0,2fr) minmax(0,3fr); column-gap:40px; padding:20px 0; align-items:start; border-top:1px solid var(--line); }
.fit article:first-child { border-top:0; padding-top:4px; }
.fit article.fit-intro { display:block; }
.fit h3 { font-size:1.35rem; letter-spacing:-0.015em; line-height:1.3; margin:0; color:var(--text); }
.fit p { margin:0 0 .6em; }
.fit p:last-child { margin-bottom:0; }
.fit .fit-lead { font-size:clamp(1.3rem,2.2vw,1.65rem); line-height:1.3; letter-spacing:-0.015em; color:var(--text); margin-bottom:16px; }

/* Approach list */
.approach-list { list-style:none; padding:0; margin:14px 0 0; counter-reset:app; }
.approach-list li { counter-increment:app; display:flex; gap:0.8rem; margin-bottom:14px; }
.approach-list li::before { content:counter(app); color:var(--accent-text); flex:none; min-width:1.4rem; padding-top:1px; }
.approach-pkg-link { appearance:none; border:0; background:transparent; font:inherit; font-size:14px; color:var(--accent-text); cursor:pointer; padding:0; text-decoration:underline; text-underline-offset:3px; margin-top:6px; display:inline-block; }
.approach-pkg-link:hover { color:var(--accent-hover); }

/* Scope panels */
.pkg-panel[hidden] { display:none; }
.scope-header { margin-bottom:clamp(32px,5vw,56px); }
.scope-header .pkg-badge { display:inline-flex; align-items:center; gap:8px; font-size:13px; font-weight:600; letter-spacing:.03em; padding:4px 12px 5px; background:var(--accent); color:var(--on-accent); margin-bottom:16px; }
.scope-header h2 { font-size:clamp(1.9rem,3.8vw,3rem); line-height:1.05; letter-spacing:-0.025em; }
.scope-header .pkg-meta { margin-top:8px; font-size:14px; color:var(--text-3); }

/* Work streams */
.scope-sub { margin-top:clamp(28px,4vw,52px); }
.scope-rule { margin-top:clamp(28px,4vw,52px); border-top:1px solid var(--line); padding-top:clamp(28px,4vw,52px); }

/* Steps */
.steps { list-style:none; margin:36px 0 0; padding:0; }
.step { display:grid; grid-template-columns:3.4rem minmax(0,1fr); column-gap:16px; padding:20px 0 24px; border-top:1px solid var(--line); }
#step-1 { border-top:0; }
.step .num { font-size:1.7rem; line-height:1.1; letter-spacing:-0.03em; color:var(--accent-text); font-variant-numeric:tabular-nums; }
.title { font-size:1.4rem; line-height:1.2; letter-spacing:-0.015em; }
.sum { color:var(--text); font-size:1.05rem; margin:6px 0 14px; max-width:40em; }
.s-main .body { max-width:40em; }
.body ul { margin:0 0 1em; padding-left:1.1em; }
.body ul.cols { columns:2; column-gap:32px; }
.body li { margin-bottom:4px; break-inside:avoid; }
.body h4 { font-size:1rem; font-weight:600; color:var(--text); margin:1.4em 0 0.4em; letter-spacing:-0.01em; }
.body h4:first-child { margin-top:0; }

/* Compensation */
.comp-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px; background:var(--line); border:1px solid var(--line); margin-top:clamp(28px,4vw,48px); }
.comp-cell { background:var(--bg); padding:24px 28px; }
.comp-cell dt { font-size:13px; color:var(--text-3); margin-bottom:6px; }
.comp-cell dd { margin:0; font-size:clamp(1.4rem,2.2vw,1.8rem); letter-spacing:-0.025em; color:var(--text); }
.comp-cell dd span { font-size:0.9rem; color:var(--text-3); }
.comp-notes { margin-top:clamp(28px,4vw,48px); max-width:40em; }
.comp-notes ol { padding-left:1.3em; margin:0; }
.comp-notes li { margin-bottom:8px; font-size:15px; color:var(--text-3); }

/* Next */
.next ol { list-style:none; counter-reset:n; padding:0; margin:0 0 36px; }
.next li { counter-increment:n; display:grid; grid-template-columns:2.4rem 1fr; padding:16px 0; border-top:1px solid var(--line); font-size:1.1rem; color:var(--text); }
.next li:first-child { border-top:0; padding-top:4px; }
.next li::before { content:counter(n); color:var(--accent-text); }
.cta { display:inline-flex; align-items:center; text-decoration:none; font-family:var(--font); background:var(--accent); color:var(--paper); padding:18px 32px; border-radius:0; font-size:22px; font-weight:600; transition:background-color .15s ease; }
.cta:hover { background:var(--accent-hover); }
.ctas { display:flex; flex-wrap:wrap; gap:12px; }
.cta.secondary { background:transparent; color:var(--accent-text); box-shadow:inset 0 0 0 1.5px var(--accent); border-radius:0; }
.cta.secondary:hover { background:var(--accent-soft); }
.foot { padding:40px 0 56px; border-top:1px solid var(--line); color:var(--text-3); font-size:14px; }
.foot .wrap { display:flex; justify-content:space-between; gap:20px; flex-wrap:wrap; }

/* Equity visibility */
.equity-only { display:inline; }
.no-equity .equity-only { display:none; }

/* Hero package list */
.pkg-intro-list { margin:20px 0 0; padding-left:1.1em; font-size:clamp(1.05rem,1.6vw,1.22rem); line-height:1.5; max-width:34em; }
.pkg-intro-list li { margin-bottom:8px; }

/* Sticky package bar */
.pricebar { position:fixed; left:0; right:0; bottom:0; z-index:25; background:var(--header-bg); -webkit-backdrop-filter:saturate(1.4) blur(16px); backdrop-filter:saturate(1.4) blur(16px); border-top:1px solid var(--line); padding-bottom:env(safe-area-inset-bottom,0px); }
.pb-row { display:flex; align-items:center; gap:12px 28px; padding-top:12px; }
.pb-pkgs { display:flex; gap:6px; overflow-x:auto; flex:1; min-width:0; scrollbar-width:none; padding:2px; }
.pb-pkgs::-webkit-scrollbar { display:none; }
.pkg { appearance:none; font:inherit; cursor:pointer; text-align:left; white-space:nowrap; border:0; border-radius:0; padding:8px 14px 9px; background:transparent; color:var(--text); box-shadow:inset 0 0 0 1px var(--line); display:flex; flex-direction:column; gap:1px; transition:background-color .15s ease,box-shadow .15s ease; }
.pkg:hover { box-shadow:inset 0 0 0 1px var(--accent-line); }
.pkg[aria-checked="true"] { background:var(--accent); color:var(--on-accent); box-shadow:none; }
.pkg[aria-checked="true"] .p-price { color:var(--on-accent); opacity:.85; }
.pkg .p-name { font-size:15px; line-height:1.2; }
.pkg .p-price { font-size:13px; color:var(--text-3); }
.pkg .p-rec { font-size:10px; font-weight:600; letter-spacing:.07em; text-transform:uppercase; color:var(--accent-text); line-height:1; }
.pkg[aria-checked="true"] .p-rec { color:var(--on-accent); opacity:.75; }
.pb-est { text-align:right; flex:none; }
.pb-est .e-label { font-size:13px; color:var(--text-3); display:block; }
.pb-est .e-price { font-size:clamp(1.4rem,2.6vw,1.9rem); line-height:1.05; letter-spacing:-0.02em; color:var(--text); }
.pb-note { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:4px 32px; font-size:13px; color:var(--text-3); padding-top:8px; padding-bottom:12px; }
.pb-note .pb-disc { grid-column:2; text-align:right; white-space:nowrap; }

/* Timeline */
.legend { display:flex; flex-wrap:wrap; gap:8px 22px; font-size:14px; color:var(--text-3); margin:32px 0 0; padding:0; list-style:none; }
.legend li { display:inline-flex; align-items:center; gap:8px; }
.legend i { width:22px; height:10px; border-radius:3px; display:inline-block; }
.legend .l-firm { background:var(--accent); }
.legend .l-soft { background:var(--bar-soft); }
.legend .l-break { background:var(--surface); box-shadow:inset 0 0 0 1px var(--line); }
.scroll-x { overflow-x:auto; margin-top:8px; padding:34px 0 32px; -webkit-overflow-scrolling:touch; }
.gantt { --lab:220px; min-width:800px; font-size:14px; }
.g-row { display:grid; grid-template-columns:var(--lab) 1fr; align-items:center; height:32px; position:relative; }
.g-head { height:30px; color:var(--text-3); font-size:13px; }
.g-label { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding-right:14px; color:var(--text); }
.g-track { position:relative; height:100%; }
.weeks span { position:absolute; top:6px; white-space:nowrap; padding-left:6px; border-left:1px solid var(--line); line-height:1.2; }
.g-body { position:relative; }
.g-body .g-track { background-image:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 10%); }
.bar { position:absolute; top:9px; height:14px; }
.bar.soft { background:var(--bar-soft); border-radius:7px; }
.bar.firm { background:var(--accent); border-radius:5px; }
.g-marker { position:absolute; top:-4px; bottom:0; pointer-events:none; }
.g-marker > span { position:absolute; bottom:-24px; left:0; white-space:nowrap; font-size:12.5px; color:var(--accent-text); font-weight:600; }
.g-marker.break-band { background:var(--fog); border-left:1px solid var(--line); border-right:1px solid var(--line); }
[data-theme="dark"] .g-marker.break-band { background:rgba(63,63,63,.25); }
.g-marker.start { width:0; border-left:1.5px solid var(--text); }
.g-marker.start > span { color:var(--text); bottom:auto; top:-26px; transform:translateX(-50%); background:var(--bg); padding:0 6px; }
.timeline-notes { margin-top:40px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:24px; }
.timeline-notes h3 { font-size:1.1rem; margin-bottom:6px; letter-spacing:-0.01em; }
.timeline-notes p { font-size:15px; margin:0; }

/* Responsive */
@media (max-width:980px) {
  .pkg-cards { grid-template-columns:1fr; }
  .comp-grid { grid-template-columns:1fr; }
  .timeline-notes { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
@media (max-width:760px) {
  body { font-size:16px; }
  .split { grid-template-columns:1fr; }
  .split > .side h2 { position:static; }
  .fit article { grid-template-columns:1fr; }
  .step { grid-template-columns:2.4rem minmax(0,1fr); }
  .body ul.cols { columns:1; }
  /* Header */
  .lockup { gap:10px; }
  .lockup .x { font-size:14px; }
  .we3-mark { height:16px; }
  .ht-icon { height:16px; }
  .ht-mark span { font-size:16px; }
  /* Pricebar: price above tabs, note stacks */
  .pb-row { flex-wrap:wrap; gap:6px; }
  .pb-pkgs { order:2; flex-basis:100%; }
  .pb-est { order:1; text-align:left; display:flex; align-items:baseline; gap:10px; }
  .pb-note { grid-template-columns:1fr; padding-bottom:16px; }
  .pb-note .pb-disc { grid-column:1; text-align:left; white-space:normal; }
  /* CTAs */
  .cta { font-size:18px; padding:14px 24px; }
  .timeline-notes { grid-template-columns:1fr; }
}
@media (prefers-reduced-motion:reduce) { *,*::before,*::after { transition:none !important; } }
@media print {
  body { padding-bottom:0; }
  .site-head { position:static; }
  .pricebar { position:static; }
  .pkg-panel[hidden] { display:block !important; }
  .step { break-inside:avoid; }
}

/* Password gate */
#pw-gate{position:fixed;inset:0;z-index:200;background:var(--bg);display:flex;align-items:center;justify-content:center;transition:opacity .4s ease;}
#pw-gate.hiding{opacity:0;pointer-events:none;}
.pw-box{display:flex;flex-direction:column;gap:20px;width:100%;max-width:360px;padding:0 clamp(20px,4vw,40px);}
.pw-label{font-size:13px;color:var(--text-3);}
.pw-hed{font-size:clamp(1.4rem,3vw,2rem);letter-spacing:-0.025em;color:var(--text);margin:0;}
.pw-row{display:flex;gap:8px;}
.pw-input{flex:1;min-width:0;font:inherit;font-size:16px;background:var(--bg);color:var(--text);border:1px solid var(--line);padding:11px 14px;outline:none;border-radius:0;transition:border-color .15s;}
.pw-input::placeholder{color:var(--grey);}
.pw-input:focus{border-color:var(--accent);}
.pw-input.pw-err{border-color:#e03;}
.pw-btn{appearance:none;font:inherit;font-size:16px;font-weight:600;background:var(--accent);color:var(--on-accent);border:0;padding:11px 20px;cursor:pointer;white-space:nowrap;transition:background-color .15s;}
.pw-btn:hover{background:var(--accent-hover);}
.pw-msg{font-size:13px;color:#e03;min-height:1em;margin:6px 0 0;}
</style>
</head>
<body>

<div id="pw-gate">
  <div class="pw-box">
    <span class="pw-label">WE3 × HelloTrade · Confidential</span>
    <p class="pw-hed">Enter password to view this proposal</p>
    <div>
      <div class="pw-row">
        <input class="pw-input" type="password" id="pw-in" placeholder="Password" autocomplete="current-password">
        <button class="pw-btn" id="pw-go">Enter →</button>
      </div>
      <p class="pw-msg" id="pw-msg"></p>
    </div>
  </div>
</div>
<script>
(function(){
  var PW='NewInternet';
  var gate=document.getElementById('pw-gate');
  if(sessionStorage.getItem('ht-auth')==='1'){gate.remove();return;}
  var inp=document.getElementById('pw-in');
  var msg=document.getElementById('pw-msg');
  function go(){
    if(inp.value===PW){
      sessionStorage.setItem('ht-auth','1');
      gate.classList.add('hiding');
      setTimeout(function(){gate.remove();},420);
    } else {
      inp.classList.add('pw-err');
      msg.textContent='Incorrect password.';
      inp.select();
    }
  }
  document.getElementById('pw-go').addEventListener('click',go);
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter')go();
    inp.classList.remove('pw-err');
    msg.textContent='';
  });
  inp.focus();
}());
</script>

<header class="site-head">
  <div class="wrap">
    <div class="lockup">
      <a href="https://www.we3.co" aria-label="WE3">
        <svg class="we3-mark" role="img" aria-label="WE3" viewBox="285 193 1984 620" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2127.53 315.241H1658.33V193H2041.79C2075.92 193 2098.44 210.835 2120.94 240.785L2237.14 397.462C2259.65 427.467 2268.37 455.249 2268.37 498.589C2268.37 541.929 2259.65 568.559 2237.14 599.702L2120.94 756.393C2098.44 787.509 2075.92 804.165 2041.79 804.165H1658.33V681.937H2127.53C2156.58 681.937 2181.27 646.376 2181.27 601.925V559.696H1658.38V437.469H2181.27V395.24C2181.27 350.788 2156.58 315.241 2127.53 315.241Z" fill="currentColor"/>
          <path d="M617.557 288.416C609.275 298.188 599.26 303.074 587.513 303.074C599.251 303.074 609.266 308.161 617.557 318.336C625.838 328.485 630.246 341.247 629.994 354.344C630.253 367.446 625.845 380.214 617.557 390.366C609.275 400.549 599.26 405.637 587.513 405.628C599.251 405.628 609.266 410.509 617.557 420.272C625.848 430.035 629.994 441.837 629.994 455.677C630.253 468.779 625.845 481.547 617.557 491.699C609.275 501.882 599.26 506.969 587.513 506.96C599.251 506.96 609.266 512.048 617.557 522.222C625.838 532.372 630.246 545.133 629.994 558.23C629.994 572.079 625.848 583.881 617.557 593.635C609.266 603.389 599.251 608.275 587.513 608.293C599.251 608.293 609.266 613.381 617.557 623.555C625.841 633.708 630.249 646.475 629.994 659.577C629.749 672.76 634.356 685.574 642.938 695.585C651.577 705.769 661.765 710.856 673.502 710.846C685.24 710.837 695.428 705.75 704.067 695.585C712.643 685.571 717.249 672.759 717.011 659.577C716.755 672.675 721.163 685.437 729.448 695.585C737.73 705.769 747.745 710.856 759.492 710.846C747.745 710.846 737.73 715.728 729.448 725.491C721.166 735.254 717.02 747.06 717.011 760.91C717.249 774.092 712.643 786.904 704.067 796.918C695.428 807.111 685.24 812.198 673.502 812.18C661.765 812.161 651.577 807.074 642.938 796.918C634.356 786.907 629.749 774.093 629.994 760.91C629.994 747.069 625.848 735.264 617.557 725.491C609.266 715.719 599.251 710.837 587.513 710.846C575.766 710.846 565.578 715.728 556.949 725.491C548.319 735.254 544.005 747.06 544.005 760.91C544.242 774.092 539.637 786.904 531.06 796.918C522.403 807.111 512.215 812.198 500.496 812.18C488.777 812.161 478.762 807.074 470.453 796.918C462.163 786.773 457.754 774.008 458.016 760.91C458.253 774.092 453.648 786.904 445.071 796.918C436.414 807.111 426.226 812.198 414.507 812.18C402.788 812.161 392.599 807.074 383.942 796.918C375.36 786.907 370.754 774.093 370.998 760.91C370.998 747.069 366.852 735.264 358.561 725.491C350.27 715.719 340.256 710.837 328.518 710.846C316.762 710.846 306.574 705.759 297.953 695.585C289.371 685.574 284.765 672.76 285.009 659.577C284.773 646.391 289.378 633.575 297.953 623.555C306.574 613.381 316.762 608.293 328.518 608.293C316.762 608.293 306.574 603.407 297.953 593.635C289.333 583.863 285.018 572.061 285.009 558.23C284.775 545.048 289.38 532.238 297.953 522.222C306.574 512.048 316.762 506.96 328.518 506.96C316.762 506.96 306.574 501.873 297.953 491.699C289.374 481.681 284.768 468.864 285.009 455.677C285.009 441.855 289.324 430.053 297.953 420.272C306.583 410.491 316.771 405.609 328.518 405.628C316.762 405.628 306.574 400.54 297.953 390.366C289.374 380.348 284.768 367.531 285.009 354.344C284.775 341.162 289.38 328.351 297.953 318.336C306.574 308.161 316.762 303.074 328.518 303.074C316.762 303.074 306.574 298.188 297.953 288.416C289.333 278.644 285.018 266.842 285.009 253.011C284.775 239.829 289.38 227.019 297.953 217.003C306.574 206.828 316.762 201.741 328.518 201.741C340.274 201.741 350.288 206.828 358.561 217.003C366.837 227.156 371.244 239.915 370.998 253.011C370.998 266.86 375.313 278.662 383.942 288.416C392.572 298.17 402.76 303.056 414.507 303.074C402.751 303.074 392.563 308.161 383.942 318.336C375.369 328.351 370.764 341.162 370.998 354.344C370.757 367.531 375.363 380.348 383.942 390.366C392.572 400.549 402.76 405.637 414.507 405.628C402.751 405.628 392.563 410.509 383.942 420.272C375.322 430.035 371.007 441.837 370.998 455.677C370.757 468.864 375.363 481.681 383.942 491.699C392.572 501.882 402.76 506.969 414.507 506.96C402.751 506.96 392.563 512.048 383.942 522.222C375.369 532.238 370.764 545.048 370.998 558.23C370.998 572.079 375.313 583.881 383.942 593.635C392.572 603.389 402.76 608.275 414.507 608.293C402.751 608.293 392.563 613.381 383.942 623.555C375.367 633.575 370.762 646.391 370.998 659.577C370.754 672.76 375.36 685.574 383.942 695.585C392.572 705.769 402.76 710.856 414.507 710.846C426.254 710.837 436.442 705.75 445.071 695.585C453.648 685.571 458.253 672.759 458.016 659.577C457.754 672.676 462.163 685.44 470.453 695.585C478.735 705.769 488.749 710.856 500.496 710.846C512.243 710.837 522.431 705.75 531.06 695.585C539.637 685.571 544.242 672.759 544.005 659.577C544.234 646.392 539.63 633.578 531.06 623.555C522.403 613.381 512.215 608.293 500.496 608.293C512.233 608.293 522.422 603.407 531.06 593.635C539.699 583.863 544.014 572.061 544.005 558.23C544.232 545.049 539.628 532.241 531.06 522.222C522.367 512.057 512.179 506.974 500.496 506.974C512.233 506.974 522.422 501.887 531.06 491.713C539.634 481.692 544.239 468.877 544.005 455.691C544.005 441.869 539.69 430.067 531.06 420.286C522.431 410.504 512.243 405.623 500.496 405.641C512.233 405.641 522.422 400.554 531.06 390.379C539.634 380.359 544.239 367.544 544.005 354.358C544.232 341.177 539.628 328.368 531.06 318.349C522.403 308.175 512.215 303.088 500.496 303.088C512.233 303.088 522.422 298.202 531.06 288.43C539.699 278.657 544.014 266.856 544.005 253.025C543.771 239.843 548.376 227.032 556.949 217.017C565.587 206.842 575.776 201.755 587.513 201.755C599.251 201.755 609.266 206.842 617.557 217.017C625.838 227.166 630.246 239.927 629.994 253.025C629.994 266.865 625.848 278.662 617.557 288.416ZM790.056 725.491C781.417 715.728 771.229 710.846 759.492 710.846C771.229 710.846 781.417 705.759 790.056 695.585C798.632 685.571 803.238 672.759 803 659.577C803.23 646.392 798.625 633.578 790.056 623.555C781.417 613.381 771.229 608.293 759.492 608.293C771.229 608.293 781.417 603.407 790.056 593.635C798.694 583.863 803.009 572.061 803 558.23C803.228 545.049 798.623 532.241 790.056 522.222C781.417 512.048 771.229 506.96 759.492 506.96C771.229 506.96 781.417 501.873 790.056 491.699C798.63 481.678 803.235 468.863 803 455.677C803 441.855 798.685 430.053 790.056 420.272C781.426 410.491 771.238 405.609 759.492 405.628C771.229 405.628 781.417 400.54 790.056 390.366C798.63 380.345 803.235 367.53 803 354.344C803.228 341.163 798.623 328.355 790.056 318.336C781.417 308.161 771.229 303.074 759.492 303.074C771.229 303.074 781.417 298.188 790.056 288.416C798.694 278.644 803.009 266.842 803 253.011C802.765 239.827 807.376 227.014 815.958 217.003C824.578 206.828 834.767 201.741 846.523 201.741C858.279 201.741 868.293 206.828 876.566 217.003C884.838 227.157 889.24 239.916 888.989 253.011C888.989 266.86 884.848 278.662 876.566 288.416C868.284 298.17 858.269 303.056 846.523 303.074C858.242 303.074 868.256 308.161 876.566 318.336C884.838 328.49 889.24 341.249 888.989 354.344C889.247 367.444 884.845 380.21 876.566 390.366C868.265 400.549 858.251 405.637 846.523 405.628C858.242 405.628 868.256 410.509 876.566 420.272C884.875 430.035 889.017 441.837 888.989 455.677C889.247 468.777 884.845 481.543 876.566 491.699C868.265 501.882 858.251 506.969 846.523 506.96C858.242 506.96 868.256 512.048 876.566 522.222C884.838 532.376 889.24 545.135 888.989 558.23C888.989 572.079 884.848 583.881 876.566 593.635C868.284 603.389 858.269 608.275 846.523 608.293C858.242 608.293 868.256 613.381 876.566 623.555C884.84 633.713 889.243 646.478 888.989 659.577C889.249 672.673 884.846 685.435 876.566 695.585C868.265 705.769 858.251 710.856 846.523 710.846C858.242 710.846 868.256 715.728 876.566 725.491C884.875 735.254 889.017 747.06 888.989 760.91C889.249 774.006 884.846 786.768 876.566 796.918C868.265 807.111 858.251 812.198 846.523 812.18C834.794 812.161 824.606 807.074 815.958 796.918C807.367 786.912 802.755 774.096 803 760.91C803 747.069 798.685 735.264 790.056 725.491V725.491Z" fill="currentColor"/>
          <path d="M1583 317.233L988 346.773V222.541L1583 193V317.233ZM1583 376.328V502.5L988 472.945V346.773L1583 376.328ZM1583 628.672L988 658.213V532.124L1583 502.57V628.672ZM1583 812L988 782.445V658.213L1583 687.782V812Z" fill="currentColor"/>
        </svg>
      </a>
      <span class="x" aria-hidden="true">×</span>
      <span class="ht-mark"><svg class="ht-icon" viewBox="0 0 79 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M72.1305 2.45693C66.2473 -1.26108 56.5205 2.86558 47.6351 11.9362C46.7601 12.8272 45.2522 12.1639 45.3397 10.9179C45.6426 6.56349 44.7272 3.32782 42.4453 1.88081C36.3332 -1.97788 22.7763 8.37895 12.161 25.0262C1.53892 41.6668 -2.11619 58.2873 3.99586 62.146C8.80204 65.1807 18.2192 59.4128 27.1921 48.7076C28.0133 47.7295 29.5884 48.3325 29.5615 49.6053C29.4538 55.1522 31.0222 59.4999 34.3811 61.6302C42.2972 66.6344 57.1667 57.4433 67.5935 41.1041C78.0204 24.765 80.0532 7.46117 72.1372 2.45693H72.1305Z" fill="#FD4C00"/></svg><span>hello<em>trade</em></span></span>
    </div>
    <button class="theme-switch" type="button" role="switch" aria-checked="false" id="themeSwitch" aria-label="Night mode">
      <span class="track"><span class="knob">
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>
        <svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>
      </span></span>
    </button>
  </div>
</header>

<main>

  <!-- Hero -->
  <div class="wrap hero">
    <p class="for">A brand evolution proposal from WE3 for HelloTrade · December 2026</p>
    <h1>How we'd evolve the HelloTrade brand</h1>
    <p class="lede">HelloTrade has moved from an early thesis to a live product faster than its brand could keep up. The identity was made for a mainstream retail audience. Your users turned out to be sophisticated Web3 and Web2.5 traders, starting in Asia, with TradFi retail as the next wave. So the brand reads friendlier, cheaper and more "Web3" than the product behind it.</p>
    <p class="lede">We propose three ways forward, depending on how far and how fast you want to go:</p>
    <ul class="pkg-intro-list">
      <li><strong>Core:</strong> an identity evolution with quick wins that get you safely to your Series A.</li>
      <li><strong>Rebrand:</strong> our recommended package — a brand overhaul built on in-depth strategy and narrative, which is what HelloTrade needs to compete, whatever the timing.</li>
      <li><strong>Design Partner:</strong> the patient, Apple-style approach. Design research with traders across Asia, then a brand and product built on what we learn, together with your engineers.</li>
    </ul>
  </div>

  <!-- WE3 -->
  <section id="fit">
    <div class="wrap split">
      <div class="side"><h2>WE3</h2></div>
      <div class="fit">
        <article class="fit-intro">
          <p class="fit-lead">WE3 is a global, community-owned collective of experienced web3 designers. We're experts in the web3 and crypto space, blockchain technology, emerging design patterns and changing brand paradigms.</p>
        </article>
        <article>
          <h3>We know your power users.</h3>
          <div class="a-body">
            <p>We've designed for <span class="ref">Hyperliquid</span> and <span class="ref">Legend.trade</span>, products judged by traders on execution, liquidity and trust. <strong>We won't need onboarding.</strong></p>
          </div>
        </article>
        <article>
          <h3>We make serious products feel clear and premium.</h3>
          <div class="a-body">
            <p>Credible in a sea of degen is most of what we do, for teams like the <span class="ref">Ethereum Foundation</span>, Espresso Systems and Hypernova.</p>
          </div>
        </article>
        <article>
          <h3>Strategy and production in one team.</h3>
          <div class="a-body">
            <p>The people who write your narrative also design the system and animate it, so the brand doesn't drift between hands. That's the problem you've had since the first identity. <strong>We own both.</strong></p>
          </div>
        </article>
        <article>
          <h3>Thought partners, not just hands.</h3>
          <div class="a-body">
            <p>We help founders work out why they care, who they serve and what they stand for, so the brand carries real decisions.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Diagnosis -->
  <section id="diagnosis">
    <div class="wrap split">
      <div class="side"><h2>Our diagnosis</h2></div>
      <div>
        <p class="intro">Your brand makes a good first impression, but it doesn't yet say what makes HelloTrade different — so it's forgettable. For the fundraise, we'll tighten the story investors see first.</p>
        <p class="intro" style="margin-top:1em">Your product has outgrown its brand. In a market where the rails, assets and features are easy to copy, the brand is what makes HelloTrade's real advantages visible and lasting: trust, focus and its founding team.</p>
      </div>
    </div>
  </section>

  <!-- Approach -->
  <section id="approach">
    <div class="wrap split">
      <div class="side"><h2>Our approach</h2></div>
      <div>
        <p class="intro">Your brief, in your words: <strong>credible in a sea of degen, premium for everyone, cutting-edge.</strong> Today the brand is inconsistent across touchpoints, not premium enough, leans on orange and photography, and isn't distinctive. Each package goes one step deeper.</p>
        <ol class="steps" style="margin-top:clamp(28px,4vw,48px)">
          <li class="step" id="step-1">
            <span class="num">I</span>
            <div class="s-main">
              <p class="title">Core – Identity evolution.</p>
              <p class="sum">We refine what you have and focus on the touchpoints investors and users see first, so you reach your Series A looking credible.</p>
              <button class="approach-pkg-link" data-panel="panel-core">View Package I scope →</button>
            </div>
          </li>
          <li class="step">
            <span class="num">II</span>
            <div class="s-main">
              <p class="title">Rebrand – Brand overhaul.</p>
              <p class="sum">We build new brand foundations from strategy and narrative, and carry them into your website, investor story, content and key product screens.</p>
              <button class="approach-pkg-link" data-panel="panel-recommended">View Package II scope →</button>
            </div>
          </li>
          <li class="step">
            <span class="num">III</span>
            <div class="s-main">
              <p class="title">Design Partner – Research-led brand and product.</p>
              <p class="sum">We start with your traders in Asia, then build a brand and product experience on what we learn, working closely with your engineering team.</p>
              <button class="approach-pkg-link" data-panel="panel-partner">View Package III scope →</button>
            </div>
          </li>
        </ol>
        <p style="margin-top:clamp(28px,4vw,48px); font-size:15px; color:var(--text-3); border-top:1px solid var(--line); padding-top:24px;">Whichever you choose, three principles hold: <strong>one narrative, four audiences</strong> — messaging that works for a Web3 power trader and for someone coming from Robinhood or Revolut. <strong>A system, not a set of assets.</strong> <strong>Built global, Asia first.</strong></p>
      </div>
    </div>
  </section>

  <!-- Scope: tabbed packages -->
  <section id="scope">
    <div class="wrap">
      <div class="callout" style="margin-bottom:clamp(28px,4vw,48px)">
        <span class="c-label">Project timing</span>
        <p><strong>Target start:</strong> 14 December 2026 · Week 1 begins with the kickoff<br>
        <strong>Christmas break:</strong> 23 December 2026 – 4 January 2027</p>
      </div>

      <!-- Package I: Core -->
      <div class="pkg-panel" id="panel-core" hidden>
        <div class="scope-header">
          <div class="pkg-badge">Package I ∙ Cash Only</div>
          <h2>Core</h2>
          <p class="pkg-meta">2 Designers · 4 Weeks · Consecutive</p>
        </div>

        <ul class="steps">
          <li class="step" id="step-1">
            <span class="num">01</span>
            <div class="s-main">
              <p class="title">Brand Audit</p>
              <p class="sum">We find out what's working, what hasn't, and decide together how far the brand should move.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Week 1</p>
                <ul>
                  <li>Kickoff brand workshop (remote)</li>
                  <li>Brand audit across website, app, social and internal materials, including your user feedback</li>
                  <li>Competitive scan: perp DEXs, consumer crypto apps and brokerages</li>
                  <li>Focused definition of brand strategy moving forward towards the fundraise</li>
                  <li>Brand direction decision: extent of evolution, including a logo review</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">02</span>
            <div class="s-main">
              <p class="title">Identity evolution</p>
              <p class="sum">We turn the strategy into a flexible visual system that feels premium, distinctive and easy to use.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Week 2</p>
                <ul>
                  <li>Updated brand guidelines
                    <ul style="margin-top:4px">
                      <li>Reviewed colour system: updating the existing palette</li>
                      <li>Reviewed typography system</li>
                      <li>Graphic language: textures, patterns and general brand imagery</li>
                      <li>Imagery definition and art direction</li>
                    </ul>
                  </li>
                  <li>Animated logo intro and outro</li>
                  <li>Brand-to-product handoff: tokens and guidance for your in-house product designer</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">03</span>
            <div class="s-main">
              <p class="title">Launch kit</p>
              <p class="sum">The evolved brand across your front door and key materials.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 3–4</p>
                <h4>1 · Website Re-touch</h4>
                <ul>
                  <li>Waitlist page</li>
                  <li>Landing page — structure and wireframes, design (up to 6 sections, desktop + mobile)</li>
                </ul>
                <h4>2 · Branded materials</h4>
                <ul>
                  <li>In-app campaign moments</li>
                  <li>Socials: profiles (pfp + banner) for X, LinkedIn and Discord; 8 social post templates (Figma)</li>
                  <li>Investor deck template (up to 12 slides) and a general slide template</li>
                  <li>Email header</li>
                  <li>VIP merch designs (up to 3 items)</li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Package II: Recommended -->
      <div class="pkg-panel" id="panel-recommended">
        <div class="scope-header">
          <div class="pkg-badge">Package II · Recommended ∙ Cash Only</div>
          <h2>Rebrand</h2>
          <p class="pkg-meta">Design Team · 6–8 Weeks · Parallel streams</p>
        </div>

        <ul class="steps">
          <li class="step" id="step-1">
            <span class="num">01</span>
            <div class="s-main">
              <p class="title">Audit, positioning &amp; narrative</p>
              <p class="sum">We find out what's working, decide how far the brand should move, and give HelloTrade a story that holds across every audience and touchpoint.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 1–2</p>
                <ul>
                  <li>Kickoff workshop (remote, or in person as an option)</li>
                  <li>Brand audit across website, app, social and internal materials, including your user feedback</li>
                  <li>Competitive scan: perp DEXs, consumer crypto apps and brokerages</li>
                  <li>Brand equity review: what to keep from today's brand and what to leave behind</li>
                  <li>Audience profiles for the four user groups, Asia first</li>
                  <li>Narrative, voice and positioning workshop</li>
                  <li>Brand platform: purpose, values, personality and brand promise</li>
                  <li>Positioning and strategic narrative</li>
                  <li>Messaging framework: core message, proof points and messages per audience</li>
                  <li>Tone of voice guidelines, from crypto-native to mainstream</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">02</span>
            <div class="s-main">
              <p class="title">Brand overhaul</p>
              <p class="sum">We build new brand foundations from the strategy: an identity that is premium, distinctive and made to scale from a social post to the app.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 3–6</p>
                <ul class="cols">
                  <li>Moodboards and visual territories, tested against the brand platform</li>
                  <li>3 creative directions, 1 taken forward and refined</li>
                  <li>New logo: symbol, wordmark, lockups and app icon</li>
                  <li>New colour system, including trading colours that work across markets</li>
                  <li>Typography system</li>
                  <li>Graphic language: textures, patterns, illustration and data-viz style</li>
                  <li>Iconography</li>
                  <li>Imagery and art direction, with less reliance on photography</li>
                  <li>Motion identity: animated logo intro and outro</li>
                  <li>Brand in use: key visuals across web, app, social and events</li>
                  <li>Brand-to-product: design tokens and core UI components, with your in-house product designer</li>
                  <li>3 review rounds with the HelloTrade team</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">03</span>
            <div class="s-main">
              <p class="title">Investor story</p>
              <p class="sum">The story investors see first, ready for your February raise.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 4–7</p>
                <ul>
                  <li>Investor narrative, built on the positioning work</li>
                  <li>Institutional investor deck: copy and full design (up to 20 slides)</li>
                  <li>General slide template</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">04</span>
            <div class="s-main">
              <p class="title">Launch kit</p>
              <p class="sum">One source of truth, your website and content system — so the team can run the brand at scale from day one.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 6–8</p>
                <h4>1 · Brand guide</h4>
                <ul>
                  <li>Brand book: platform, narrative, voice, identity, motion, do's and don'ts</li>
                  <li>Asset library: logos, colours, fonts, graphics and icons</li>
                  <li>Handoff session with your marketing and product team</li>
                </ul>
                <h4>2 · Website</h4>
                <ul>
                  <li>Waitlist page</li>
                  <li>Homepage — structure and wireframes, design (up to 8 sections, desktop + mobile), copy</li>
                  <li>Motion and interaction notes for development</li>
                </ul>
                <h4>3 · Social &amp; content</h4>
                <ul>
                  <li>Profiles (pfp + banner) for X, LinkedIn, Discord and Telegram</li>
                  <li>8 social post templates (Figma): market updates, listings and announcements</li>
                </ul>
                <h4>4 · Branded materials</h4>
                <ul>
                  <li>Email header and CRM template</li>
                  <li>VIP merch designs (up to 3 items)</li>
                </ul>
                <h4>5 · Key product screens</h4>
                <ul>
                  <li>Up to 4 key screens in the new brand: onboarding, markets home, trade, portfolio</li>
                  <li>In-app campaign moments</li>
                  <li>Shareable trade and PnL cards</li>
                  <li>UI component starter kit in Figma</li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Package III: Design Partner -->
      <div class="pkg-panel" id="panel-partner" hidden>
        <div class="scope-header">
          <div class="pkg-badge">Package III ∙ Cash+Equity</div>
          <h2>Design Partner</h2>
          <p class="pkg-meta">Visiting Design Team · 10–12 Weeks · Consecutive streams</p>
        </div>
        <p class="intro" style="margin-bottom:clamp(28px,4vw,48px)">We start by establishing why active traders in Hong Kong and across Asia choose one trading app over another. The findings then drive the full brand overhaul from Package II, and in-depth product design work on the flows and features where trust is decided, together with your engineering team.</p>

        <ul class="steps">
          <li class="step" id="step-1">
            <span class="num">01</span>
            <div class="s-main">
              <p class="title">Asia market research</p>
              <p class="sum">Two rounds of research, 20–30 conversations in total, with changes tested in every cycle.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 1–4</p>
                <ul>
                  <li>A readout after each round, with findings and their implications</li>
                  <li>A resonance map showing what works in each market, and why</li>
                  <li>A voice and message guide, with examples in each market's language</li>
                  <li>A visual code guide covering colour, imagery and motion</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">02</span>
            <div class="s-main">
              <p class="title">Strategic brand overhaul</p>
              <p class="sum">Everything in Package II, built on what the research tells us.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 5–10</p>
                <ul>
                  <li>All Package II work streams: positioning and narrative, brand overhaul, investor story and launch kit</li>
                  <li>A confirmed brand core and Asia expression, ready for the launch work</li>
                </ul>
              </div>
            </div>
          </li>
          <li class="step">
            <span class="num">03</span>
            <div class="s-main">
              <p class="title">Product design</p>
              <p class="sum">We work alongside your product and engineering team on the flows and features where trust is decided, and support them in building it.</p>
              <div class="body">
                <p style="font-size:13px; color:var(--text-3); margin-bottom:8px">Weeks 5–12</p>
                <ul>
                  <li>A redesign of the priority flows: first sign-up and funding, first order, risk and fee disclosures, and the positions view</li>
                  <li>Feature design for upcoming releases, scoped with your product and engineering team</li>
                  <li>Weekly design and engineering syncs</li>
                  <li>A product design system, built from the new brand and ready for development</li>
                  <li>A change log showing what we tested, what changed, and why</li>
                  <li>A build-ready spec for the final flows</li>
                  <li>Build support for HelloTrade's engineers in the final two weeks</li>
                </ul>
                <div class="callout" style="margin-top:16px">
                  <span class="c-label">What HelloTrade provides</span>
                  <p>One decision-maker per readout, with the founders at both readouts. A demo build, and an engineer for weekly syncs and handoff questions. Development is not included.</p>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Timeline -->
  <section id="timeline">
    <div class="wrap">
      <div class="split">
        <div class="side"><h2>Timeline</h2></div>
        <p class="intro">We start 14 December. Work pauses from 23 December to 4 January. <strong>Dates are a guide, not fixed.</strong></p>
      </div>
      <ul class="legend">
        <li><i class="l-firm"></i>Planned</li>
        <li><i class="l-soft"></i>Could move within</li>
        <li><i class="l-break"></i>Holiday break</li>
      </ul>

      <!-- Core: 4 work weeks, Dec 14 → Jan 25 (42 calendar days) -->
      <div class="timeline-panel" id="tl-core" hidden>
        <div class="scroll-x">
          <div class="gantt" role="img" aria-label="Core timeline: 4 weeks from 14 December 2026 to 25 January 2027">
            <div class="g-row g-head">
              <span class="g-label"></span>
              <span class="g-track weeks">
                <span style="left:17%">Dec 21</span>
                <span style="left:33%">Dec 28</span>
                <span style="left:50%">Jan 4</span>
                <span style="left:67%">Jan 11</span>
                <span style="left:83%">Jan 18</span>
              </span>
            </div>
            <div class="g-body">
              <span class="g-marker break-band" style="left:calc(var(--lab) + (100% - var(--lab)) * 0.214);width:calc((100% - var(--lab)) * 0.286)"><span>Holiday break</span></span>
              <span class="g-marker start" style="left:var(--lab)"><span>Start 14 Dec</span></span>
              <div class="g-row">
                <span class="g-label">01 · Audit &amp; brand direction</span>
                <span class="g-track">
                  <span class="bar soft" style="left:0%;width:21%"></span>
                  <span class="bar firm" style="left:0%;width:17%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">02 · Identity evolution</span>
                <span class="g-track">
                  <span class="bar soft" style="left:50%;width:21%"></span>
                  <span class="bar firm" style="left:52%;width:17%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">03 · Launch kit</span>
                <span class="g-track">
                  <span class="bar soft" style="left:64%;width:36%"></span>
                  <span class="bar firm" style="left:67%;width:33%"></span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="timeline-notes">
          <div><h3>Week of 14 Dec</h3><p>Kickoff workshop, brand audit and competitive scan begin.</p></div>
          <div><h3>Dec 23 – Jan 4</h3><p>Holiday break. Async review of audit findings if the team is available.</p></div>
          <div><h3>Week of 5 Jan</h3><p>Identity evolution begins, built on the audit and brand direction locked before the break.</p></div>
          <div><h3>Week of 12 Jan</h3><p>Launch kit in production: website re-touch, socials and investor deck.</p></div>
        </div>
      </div>

      <!-- Recommended: 8 work weeks, Dec 14 → Feb 22 (71 calendar days) -->
      <div class="timeline-panel" id="tl-recommended">
        <div class="scroll-x">
          <div class="gantt" role="img" aria-label="Recommended timeline: 6–8 weeks from 14 December 2026 to 22 February 2027">
            <div class="g-row g-head">
              <span class="g-label"></span>
              <span class="g-track weeks">
                <span style="left:10%">Dec 21</span>
                <span style="left:20%">Dec 28</span>
                <span style="left:30%">Jan 4</span>
                <span style="left:39%">Jan 11</span>
                <span style="left:49%">Jan 18</span>
                <span style="left:59%">Jan 25</span>
                <span style="left:69%">Feb 1</span>
                <span style="left:79%">Feb 8</span>
                <span style="left:89%">Feb 15</span>
              </span>
            </div>
            <div class="g-body">
              <span class="g-marker break-band" style="left:calc(var(--lab) + (100% - var(--lab)) * 0.127);width:calc((100% - var(--lab)) * 0.169)"><span>Holiday break</span></span>
              <span class="g-marker start" style="left:var(--lab)"><span>Start 14 Dec</span></span>
              <div class="g-row">
                <span class="g-label">01 · Audit, positioning &amp; narrative</span>
                <span class="g-track">
                  <span class="bar soft" style="left:0%;width:13%"></span>
                  <span class="bar firm" style="left:0%;width:10%"></span>
                  <span class="bar soft" style="left:28%;width:14%"></span>
                  <span class="bar firm" style="left:31%;width:8%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">02 · Brand overhaul</span>
                <span class="g-track">
                  <span class="bar soft" style="left:36%;width:46%"></span>
                  <span class="bar firm" style="left:39%;width:40%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">03 · Investor story</span>
                <span class="g-track">
                  <span class="bar soft" style="left:46%;width:46%"></span>
                  <span class="bar firm" style="left:49%;width:40%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">04 · Launch kit</span>
                <span class="g-track">
                  <span class="bar soft" style="left:66%;width:34%"></span>
                  <span class="bar firm" style="left:69%;width:30%"></span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="timeline-notes">
          <div><h3>Week of 14 Dec</h3><p>Kickoff, audit and competitive scan begin. Stream 01 fully underway before the break.</p></div>
          <div><h3>Dec 23 – Jan 4</h3><p>Holiday break. Async review of audit findings; no meetings required.</p></div>
          <div><h3>Week of 5 Jan</h3><p>Positioning locked, brand overhaul opens. Identity built on Stream 01 output.</p></div>
          <div><h3>February 2027</h3><p>Investor story and launch kit ready. Investor materials timed for the Feb fundraise.</p></div>
        </div>
      </div>

      <!-- Design Partner: 12 work weeks, Dec 14 → Mar 22 (97 calendar days) -->
      <div class="timeline-panel" id="tl-partner" hidden>
        <div class="scroll-x">
          <div class="gantt" role="img" aria-label="Design Partner timeline: 10–12 weeks from 14 December 2026 to 22 March 2027">
            <div class="g-row g-head">
              <span class="g-label"></span>
              <span class="g-track weeks">
                <span style="left:14%">Dec 28</span>
                <span style="left:29%">Jan 11</span>
                <span style="left:43%">Jan 25</span>
                <span style="left:58%">Feb 8</span>
                <span style="left:72%">Feb 22</span>
                <span style="left:87%">Mar 8</span>
              </span>
            </div>
            <div class="g-body">
              <span class="g-marker break-band" style="left:calc(var(--lab) + (100% - var(--lab)) * 0.093);width:calc((100% - var(--lab)) * 0.124)"><span>Holiday break</span></span>
              <span class="g-marker start" style="left:var(--lab)"><span>Start 14 Dec</span></span>
              <div class="g-row">
                <span class="g-label">01 · Asia market research</span>
                <span class="g-track">
                  <span class="bar soft" style="left:0%;width:10%"></span>
                  <span class="bar firm" style="left:0%;width:7%"></span>
                  <span class="bar soft" style="left:20%;width:27%"></span>
                  <span class="bar firm" style="left:22%;width:21%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">02 · Strategic brand overhaul</span>
                <span class="g-track">
                  <span class="bar soft" style="left:40%;width:50%"></span>
                  <span class="bar firm" style="left:43%;width:44%"></span>
                </span>
              </div>
              <div class="g-row">
                <span class="g-label">03 · Product design</span>
                <span class="g-track">
                  <span class="bar soft" style="left:40%;width:60%"></span>
                  <span class="bar firm" style="left:43%;width:57%"></span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="timeline-notes">
          <div><h3>Week of 14 Dec</h3><p>Kickoff, first round of Asia market research begins.</p></div>
          <div><h3>Dec 23 – Jan 4</h3><p>Holiday break. Research synthesis continues async.</p></div>
          <div><h3>Week of 5 Jan</h3><p>Second research round. Brand strategy and overhaul begin in parallel.</p></div>
          <div><h3>March 2027</h3><p>Brand, product design and launch kit complete. Build support in the final two weeks.</p></div>
        </div>
      </div>

    </div>
  </section>

  <!-- Compensation -->
  <section id="compensation" hidden>
    <div class="wrap split">
      <div class="side"><h2>Project compensation</h2></div>
      <div>
        <div class="callout">
          <span class="c-label">Total fee</span>
          <p>A <strong>cash component</strong> of … €&thinsp;*<br>
          <span class="equity-only">An <strong>equity (SAFE) component</strong> of … €&thinsp;**<br></span>
          Optional add-ons are quoted separately and added to the cash fee if selected.</p>
        </div>
        <div class="callout" style="margin-top:16px">
          <span class="c-label">Payment schedule</span>
          <p><strong>50% of the cash portion</strong> (… €) is due upfront upon contract signature.<br>
          The remaining 50% is due upon project completion.<br>
          <span class="equity-only">The equity (SAFE) is issued under a separate agreement signed together with the contract.</span></p>
        </div>
        <div class="comp-notes">
          <ol>
            <li>Fees cover all design, strategy, copy and motion services listed in the scope, produced by the WE3 project team.</li>
            <li>Any and all outside costs — including font licences (CJK fonts), travel expenses, photography and artwork licences for work not produced by WE3 — will be billed to HelloTrade. WE3 will consult HelloTrade before incurring any such costs.</li>
            <li>Development is not included unless added as an add-on.</li>
          </ol>
        </div>
        <details style="margin-top:clamp(28px,4vw,48px); border-top:1px solid var(--line); padding-top:24px;">
          <summary style="cursor:pointer; color:var(--text-3); font-size:14px; list-style:none">
            * Cash component notes<span class="equity-only"> &amp; ** equity (SAFE) component notes</span>
          </summary>
          <div style="margin-top:16px; font-size:15px; color:var(--text-3); line-height:1.6">
            <p><strong style="color:var(--text)">* Cash component</strong><br>
            The cash portion will be invoiced in Euros (€). It can be paid in cash or in an equivalent value in USD, USDC, or another MiCA-compliant stablecoin. For conversions, Central Bank of Estonia rates will be used at the time of invoicing. If paid in USD or USDC, a surcharge of 1.5% applies. The chosen stablecoin or currency must be mutually agreed upon before payment.</p>
            <p class="equity-only"><strong style="color:var(--text)">** Equity (SAFE) component</strong><br>
            The equity (SAFE) component's terms are set out in a separate agreement between HelloTrade and WE3.</p>
          </div>
        </details>
      </div>
    </div>
  </section>

  <!-- Next steps -->
  <section class="next">
    <div class="wrap split">
      <div class="side"><h2>Next steps</h2></div>
      <div>
        <ol>
          <li>Share existing brand materials, references and pain points with the WE3 team.</li>
          <li>Review the scope for the package you'd like to move forward with and confirm it covers your fundraise timeline.</li>
          <li>Align on the kickoff date — target is 14 December, we can move a few days either way.</li>
          <li>Sign the contract and let's get started.</li>
        </ol>
        <div class="ctas">
          <a href="mailto:gm@we3.co" class="cta">Let's talk →</a>
          <a href="https://www.we3.co" class="cta secondary">we3.co</a>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="foot">
  <div class="wrap">
    <span>WE3, a global collective of designers, strategists and researchers.</span>
    <span>Prices in EUR. Prepared for HelloTrade · December 2026 · v0.2 internal</span>
  </div>
</footer>

<!-- Sticky package switcher -->
<div id="pricebar" class="pricebar" role="region" aria-label="Package selector">
  <div class="wrap">
    <div class="pb-row">
      <div class="pb-pkgs" role="group" aria-label="Select a package">
        <button class="pkg" role="switch" aria-checked="false" data-panel="panel-core" data-price="€32k–38k" data-desc="Core: identity evolution with quick wins that get you safely to your Series A.">
          <span class="p-name">Core</span>
          <span class="p-price">€32k–38k</span>
        </button>
        <button class="pkg" role="switch" aria-checked="true" data-panel="panel-recommended" data-price="€52k–58k" data-desc="Rebrand: brand overhaul built on in-depth strategy and narrative — our recommended package.">
          <span class="p-name">Rebrand</span>
          <span class="p-price">€52k–58k</span>
          <span class="p-rec">Recommended</span>
        </button>
        <button class="pkg" role="switch" aria-checked="false" data-panel="panel-partner" data-price="€89k+" data-desc="Design Partner: research-led brand and product, built alongside your engineers.">
          <span class="p-name">Design Partner</span>
          <span class="p-price">€89k+</span>
        </button>
      </div>
      <div class="pb-est">
        <span class="e-label">Ballpark Estimation:</span>
        <span class="e-price" id="pb-price">… €</span>
      </div>
    </div>
    <div class="pb-note">
      <span id="pb-desc">Rebrand: brand overhaul built on in-depth strategy and narrative — our recommended package.</span>
      <span class="pb-disc">Final calculation after we align on initial project scope.</span>
    </div>
  </div>
</div>

<script>
(function () {
  // Header scroll border
  var head = document.querySelector('.site-head');
  var onScroll = function () {
    head.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Theme switch
  var ts = document.getElementById('themeSwitch');
  var root = document.documentElement;
  ts.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
    ts.setAttribute('aria-checked', dark ? 'false' : 'true');
  });

  // Package switching
  var pkgBtns = Array.from(document.querySelectorAll('.pkg[data-panel]'));
  var panels = Array.from(document.querySelectorAll('.pkg-panel'));
  var approachLinks = Array.from(document.querySelectorAll('.approach-pkg-link[data-panel]'));
  var scopeSection = document.getElementById('scope');

  var tlPanels = Array.from(document.querySelectorAll('.timeline-panel'));
  var pbPrice = document.getElementById('pb-price');
  var pbDesc = document.getElementById('pb-desc');

  function setPackage(panelId) {
    panels.forEach(function (p) { p.hidden = p.id !== panelId; });
    var tlId = panelId.replace('panel-', 'tl-');
    tlPanels.forEach(function (p) { p.hidden = p.id !== tlId; });
    pkgBtns.forEach(function (b) {
      var active = b.dataset.panel === panelId;
      b.setAttribute('aria-checked', active ? 'true' : 'false');
      if (active) {
        if (pbPrice) pbPrice.textContent = b.dataset.price || '… €';
        if (pbDesc) pbDesc.textContent = b.dataset.desc || '';
      }
    });
    document.body.classList.toggle('no-equity', panelId === 'panel-core' || panelId === 'panel-recommended');
  }

  pkgBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { setPackage(btn.dataset.panel); });
  });

  approachLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setPackage(link.dataset.panel);
      scopeSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Default: Recommended active
  setPackage('panel-__ACTIVE_PACKAGE__');

  // Keep --bar-h in sync with actual pricebar height
  var bar = document.getElementById('pricebar');
  function sizeBar() { root.style.setProperty('--bar-h', bar.offsetHeight + 'px'); }
  if (window.ResizeObserver) { new ResizeObserver(sizeBar).observe(bar); }
  sizeBar();
}());
</script>
</body>
</html>
`

// Remap breakpoints for Framer canvas sizes: desktop 1200 / tablet 810 / mobile 390
const FRAMER_HTML = RAW_HTML
  .replace("max-width:980px", "max-width:1024px")
  .replace("max-width:760px", "max-width:480px")

export default function WE3HelloTradeProposal({
  activePackage = "recommended" as Package,
  height = 900,
}: {
  activePackage: Package
  height: number
}) {
  const html = useMemo(() => {
    return FRAMER_HTML.replace("panel-__ACTIVE_PACKAGE__", `panel-${activePackage}`)
  }, [activePackage])

  return (
    <div style={{ width: "100%", height, overflow: "hidden" }}>
      <iframe
        srcDoc={html}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block",
        }}
        title="WE3 × HelloTrade Proposal"
      />
    </div>
  )
}

addPropertyControls(WE3HelloTradeProposal, {
  activePackage: {
    type: ControlType.Enum,
    title: "Package",
    options: ["core", "recommended", "partner"],
    optionTitles: ["Core", "Recommended", "Design Partner"],
    defaultValue: "recommended",
  },
  height: {
    type: ControlType.Number,
    title: "Height",
    min: 400,
    max: 5000,
    step: 50,
    defaultValue: 900,
  },
})
