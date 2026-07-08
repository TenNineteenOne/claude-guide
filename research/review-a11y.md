# Accessibility Audit — Claude, from Zero to Expert
**Standard:** WCAG 2.1 AA | **Date:** 2026-07-07 | **Scope:** `styles.css`, `app.js`, `index.html`, `03-plans-limits.html`, `04-models.html` (shared CSS/JS applies site-wide across all 8 chapters + index)

## Summary
**Issues found:** 14 | **Critical:** 4 | **Major:** 6 | **Minor:** 4

All computed contrast ratios below use the WCAG relative-luminance formula against the exact hex values in `:root` / `:root[data-theme="dark"]`.

---

## Color Contrast Check

| Element | Foreground | Background | Ratio | Required | Pass? |
|---|---|---|---|---|---|
| Body text `--ink` on `--bg` (light) | `#2c2620` | `#f7f2e9` | 13.40:1 | 4.5:1 | ✅ |
| Body text `--ink` on `--bg` (dark) | `#ece3d5` | `#16120e` | 14.65:1 | 4.5:1 | ✅ |
| `.muted` / `--ink-soft` on `--bg` (light) | `#5c5347` | `#f7f2e9` | 6.77:1 | 4.5:1 | ✅ |
| `.muted` / `--ink-soft` on `--bg` (dark) | `#b8ac9a` | `#16120e` | 8.35:1 | 4.5:1 | ✅ |
| `--ink-faint` on `--bg` (light) — `.crumb`, `.chartwrap .cap`, `.figure .cap` | `#8a7f70` | `#f7f2e9` | 3.52:1 | 4.5:1 | ❌ **FAIL** |
| `--ink-faint` on `--surface` (light) — `.mapcard .lvl`, `.chapnav .dir`, `.compare .ct` | `#8a7f70` | `#fffdf8` | 3.86:1 | 4.5:1 | ❌ **FAIL** |
| `--ink-faint` on `--surface-2` (light) — `.picker .opt` idle text, `.tierbox .tab` idle text | `#8a7f70` | `#f2ead9` | 3.28:1 | 4.5:1 | ❌ **FAIL** |
| `--ink-faint` on `--bg` (dark) | `#8b8071` | `#16120e` | 4.81:1 | 4.5:1 | ✅ (barely) |
| `--ink-faint` on `--surface` (dark) | `#8b8071` | `#201a14` | 4.45:1 | 4.5:1 | ❌ **FAIL (marginal)** |
| `--ink-faint` on `--surface-2` (dark) | `#8b8071` | `#262019` | 4.16:1 | 4.5:1 | ❌ **FAIL (marginal)** |
| `--clay` link text on `--bg` (light) | `#b4553a` | `#f7f2e9` | 4.38:1 | 4.5:1 | ❌ **FAIL (marginal)** |
| `--clay` on `--surface` (light, `.mcard .tag`, code color) | `#b4553a` | `#fffdf8` | 4.80:1 | 4.5:1 | ✅ |
| `--clay` on `--clay-wash` (light) — `.callout .k`, `.chip` | `#b4553a` | `#f3e2d8` | 3.88:1 | 4.5:1 | ❌ **FAIL** |
| `--clay` on `--bg` (dark) | `#d98a68` | `#16120e` | 6.91:1 | 4.5:1 | ✅ |
| `--clay` on `--clay-wash` (dark) | `#d98a68` | `#2c211a` | 5.81:1 | 4.5:1 | ✅ |
| `--bg` text on `--clay` fill — `.cta`, `.picker .opt.active`, `.tierbox .tab.active` (light) | `#f7f2e9` | `#b4553a` | 4.38:1 | 4.5:1 | ❌ **FAIL (marginal, large-text-only safe)** |
| `--bg` text on `--clay` fill (dark) | `#16120e` | `#d98a68` | 6.91:1 | 4.5:1 | ✅ |
| `.steprow .n` — `--bg` on `--clay` circle, 14px mono bold | same as above | | 4.38:1 (light) | 4.5:1 | ❌ **FAIL** (small text, not "large") |
| `.tile.no` — `.td` text at `opacity:.7` (light), effective ink-soft≈70%→surface | ~`#7f776c` effective | `#fffdf8` | ≈3.54:1 | 4.5:1 | ❌ **FAIL** |
| `.tile.no .mk` at `opacity:.7` (light), effective ink-faint≈70%→surface | ~`#a89e91` effective | `#fffdf8` | ≈2.40:1 | 3:1 (large, mono 15px bold ~ not quite "large text" at 15px) | ❌ **FAIL** |
| `.tile.no .mk` at `opacity:.7` (dark) | effective ≈`#948a7c` | `#201a14` | ≈2.85:1 | 3:1 | ❌ **FAIL** |
| `.bignum` chapter watermark, `--clay` at `opacity:.09` | n/a — decorative | `--bg` | ≈1.1:1 | n/a (decorative) | ✅ purely decorative, but see note below |
| Term mockup dim text `.term .d` (`#8a7c66`) on term bg `#16120e` | `#8a7c66` | `#16120e` | 4.57:1 | 4.5:1 | ✅ (just passes) |
| `.tbl thead th` — `--ink-soft` on `--surface-2` (light) | `#5c5347` | `#f2ead9` | 6.30:1 | 4.5:1 | ✅ |

### Contrast findings, explained

1. **`--ink-faint` (#8a7f70 light) fails against every light-theme background it's used on** (3.28–3.86:1, needs 4.5:1). This token is used for real, readable UI copy, not just decoration:
   - `.crumb` ("Chapter 3 of 8") — 13px on `--bg` → 3.52:1
   - `.mapcard .lvl` ("Beginner", "Advanced") — 11.5px on `--surface` → 3.86:1
   - `.chapnav .dir` ("← Previous" / "Next →") — 11.5px on `--surface` → 3.86:1
   - `.chartwrap .cap` / `.figure .cap` (chart/figure captions, e.g. "API price per million tokens…") — 13px on `--surface` → 3.86:1
   - `.compare .ct` (column eyebrow labels) — 11.5px on `--surface` → 3.86:1
   - `.picker .opt` / `.tierbox .tab` idle (unselected) button text — 14px on `--surface-2` → 3.28:1
   - `.tile.no .td` / `.mk` (Free-tier "no weekly limit" tile in Ch.3) — compounds with `opacity:.7`, dropping to ~2.4–3.5:1
   
   None of these qualify as "large text" (≥18.66px bold or ≥24px regular) except arguably `.tierbox .panel .price small` — most are 11.5–15px. **All must hit 4.5:1.**

   **Fix:** darken `--ink-faint` in light mode. Recommend **`#6e6355`** (a darker ink-faint), which gives:
   - vs `--bg` (#f7f2e9): 5.02:1 ✅
   - vs `--surface` (#fffdf8): 5.51:1 ✅
   - vs `--surface-2` (#f2ead9): 4.68:1 ✅
   
   This one token swap fixes `.crumb`, `.mapcard .lvl`, `.chapnav .dir`, `.chartwrap .cap`, `.figure .cap`, `.compare .ct`, and the idle `.picker .opt`/`.tierbox .tab` text simultaneously, since they all inherit `--ink-faint`.

2. **`--ink-faint` in dark mode is marginal** (4.45–4.81:1) — passes against `--bg` but fails against `--surface`/`--surface-2` by a hair. Recommend lightening dark-mode `--ink-faint` from `#8b8071` to **`#968b7b`**:
   - vs `--bg` (#16120e): 5.35:1 ✅
   - vs `--surface` (#201a14): 4.94:1 ✅
   - vs `--surface-2` (#262019): 4.62:1 ✅

3. **`--clay` link/label text fails at 4.38:1 on `--bg` in light mode** (needs 4.5:1) — this affects plain-text `<a>` links sitting directly on page background (not inside a card), the `.callout .k` labels on `--clay-wash`, and `.chip` badges. It's a near-miss but still a fail under strict AA.

   **Fix:** darken light-mode `--clay` slightly to **`#a8492f`** (or `#a44c33`):
   - `#a8492f` vs `--bg` (#f7f2e9): 4.97:1 ✅
   - `#a8492f` vs `--clay-wash` (#f3e2d8): 4.38:1 → still short; clay-wash itself is very light. Recommend *either* darkening clay further to **`#9c4329`** (5.5:1 vs bg, 4.86:1 vs clay-wash) *or* darkening `--clay-wash` toward `#efd9ca`. Simplest single fix: set `--clay: #9c4329` in light mode only; leave dark mode `--clay` (#d98a68) unchanged, since it already passes everywhere (6.39–6.91:1).
   
   Verify this darker clay still reads as the intended accent — it shifts slightly toward brick/rust. If Flux prefers preserving the exact hue, an alternative is to reserve `--clay` for large text/icons/borders (3:1 threshold, which `#b4553a` already clears at 4.38:1... actually still under 4.5, but non-text UI components only need 3:1) and introduce a separate darker `--clay-text` token (`#9c4329`) specifically for body-sized clay-colored text and links.

4. **`.cta` and active `.opt`/`.tab` pills: `--bg` text on `--clay` fill fails in light mode** (4.38:1, needs 4.5:1 since button label text at 14–16px is not "large text"). This is the single most visible interactive-affordance failure — the primary "Start with Chapter 1 →" CTA button and every selected pill (tier tabs, model picker) are below AA in light mode.

   **Fix:** Same clay adjustment as above — darkening `--clay` to `#9c4329` for light mode fixes this pairing too: `#f7f2e9` on `#9c4329` = 5.66:1 ✅. Dark mode already passes (6.91:1) since `--bg` #16120e on `--clay` #d98a68 has more contrast headroom — no change needed there.

5. **`.steprow .n` step-number circles** (index.html "1/2/3" walkthrough) use the same `--bg`-on-`--clay` pairing at small size (14px mono bold) — same fix as #4 resolves this.

6. **`.tile.no`** (the "Free — no weekly limit" tile in Chapter 3) applies `opacity:.7` to the whole tile, which multiplies through to its already-borderline `--ink-soft`/`--ink-faint` text, pushing `.td` body copy to ~3.54:1 and the `.mk` mark to ~2.4–2.85:1 in both themes. Opacity-based dimming is risky specifically because it compounds with already-thin margins.

   **Fix:** Don't use `opacity` for `.tile.no`. Instead keep full-opacity text colors and dim only the border/background, e.g.:
   ```css
   .tile.no { opacity: 1; background: var(--surface-2); }
   .tile.no .mk { color: var(--ink-faint); } /* after ink-faint fix above, this alone clears 4.5:1 on --surface-2 */
   ```
   If a visually "muted" look is still wanted, apply opacity only to non-text decorative elements (e.g. a background icon), never to a container that includes body text.

7. **`.bignum` watermark** (`opacity:.09` clay numeral, e.g. "03", "04") is purely decorative background texture, not conveying information — no contrast requirement applies (1.4.3 exempts decorative/incidental text). No fix needed, but confirm it's not the *only* indicator of chapter number anywhere (it isn't — `.kicker` "Chapter 3" text is the accessible source, per markup reviewed). Fine as-is.

---

## Focus Visibility

**Finding (Critical):** `styles.css` contains **zero** `:focus`, `:focus-visible`, or `outline` rules anywhere in the file. That means:

- No `outline: none` / `outline: 0` resets exist — so browser default focus rings are *not actively suppressed*, which is good.
- But there is also **no custom, guaranteed-visible focus style**, so visibility depends entirely on each browser's default `:focus` ring rendering correctly against these custom pill/card shapes. Default outlines are frequently:
  - Clipped or invisible on `border-radius: 999px` pills (`.toggle`, `.opt`, `.tab`) if the outline color/offset isn't set explicitly — Safari and Chrome defaults can look fine, but there's no guarantee across browsers, and default blue outlines will clash with this warm ivory/near-black palette without an explicit design.
  - Insufficient against colored fills — the active `.opt.active`/`.tab.active` clay-filled state needs an outline color that has 3:1 non-text contrast (1.4.11) against **both** the clay fill and the surrounding page background, which the browser default cannot guarantee.
  - Missing entirely inside `.mapcard`, `.cta`, and `.chapnav a` link-cards on some browser/OS combos when `text-decoration:none` + block-level anchor styling is used.

**Fix — add an explicit, consistent `:focus-visible` treatment** (keeps mouse-click focus rings absent per modern UX convention, but guarantees keyboard focus is always visible):

```css
:focus-visible {
  outline: 2px solid var(--clay);
  outline-offset: 2px;
  border-radius: 4px;
}
/* Pills / fully-rounded controls need a bit more offset so the ring doesn't hug the curve */
.toggle:focus-visible,
.picker .opt:focus-visible,
.tierbox .tab:focus-visible {
  outline-offset: 3px;
}
/* Active clay-filled pills: use a light ring so it reads against both the clay fill and the page bg */
.picker .opt.active:focus-visible,
.tierbox .tab.active:focus-visible,
.cta:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
}
```
Check: `var(--clay)` outline against `var(--bg)` — light mode 4.38:1 pre-fix / 5.66:1 post-clay-fix (both exceed the 3:1 non-text minimum). `var(--ink)` outline against `--clay` fill — light: ink `#2c2620` vs clay `#9c4329` ≈ 3.4:1, comfortably over 3:1. Recommend verifying visually once the clay-token change lands.

Also confirm `html { scroll-behavior: smooth }` doesn't interfere with focus jump position — not a violation, just worth a manual keyboard pass after the fix.

---

## Keyboard / Semantics

| Component | Issue | WCAG | Severity | Fix |
|---|---|---|---|---|
| `.tierbox` tab widget (`03-plans-limits.html`) | Built from real `<button>` elements — keyboard-operable by default (Tab + Enter/Space) via `app.js` click handler. **However**, it has no ARIA tab semantics** (`role="tablist"`/`role="tab"`/`role="tabpanel"`, `aria-selected`, `aria-controls`), so screen readers announce it as a flat list of 5 buttons with no indication of which is selected or that panels are tab panels. | 4.1.2 Name, Role, Value | 🟡 Major | Add `role="tablist"` to `.tabs`, `role="tab"` + `aria-selected="true/false"` + `aria-controls="t-free"` (etc.) to each `.tab`, and `role="tabpanel"` + `aria-labelledby` to each `.panel`. Update `app.js`'s click handler to toggle `aria-selected` alongside `.active`. Also supports arrow-key navigation per the ARIA APG tabs pattern if you want full conformance (not AA-required, but recommended UX polish). |
| `.picker` model-picker widget (`04-models.html`) | Also real `<button>`s, keyboard-operable. No grouping semantics — screen reader has no way to know the 4 buttons are mutually exclusive choices for one question, and the live-updating `.result` div is not announced (no `aria-live`). | 4.1.2, 4.1.3 (Status Messages, AA-adjacent) | 🟡 Major | Wrap `.opts` with `role="radiogroup"` and `aria-labelledby` pointing at `.q`, mark each `.opt` `role="radio"` + `aria-checked`, OR simpler: leave as buttons but add `aria-pressed="true/false"` toggled in `app.js`. Add `aria-live="polite"` to `.result` so the recommendation is announced when a screen-reader user picks an option. |
| Chapter/heading structure | h1 → h2 → h3 → h4 order is sane in all 3 sampled files (`index.html`, `03-plans-limits.html`, `04-models.html`) — no skipped levels. | 1.3.1 | ✅ Pass | No fix needed. |
| Landmarks | **No `<main>` element anywhere.** Only landmark present is `<nav class="chapnav">` (prev/next chapter links) — the topbar, hero/chaphead, and all `<section>`s are unlabeled generic containers. Screen-reader users lose the "skip to main content" / landmark-navigation shortcut entirely. | 1.3.1, 2.4.1 (Bypass Blocks) | 🔴 Critical | Wrap the primary content (everything between `.topbar` and `footer.foot`) in `<main>`. Also consider giving `.topbar` an implicit `<header>`/nav role and adding a "Skip to content" link as the first focusable element, since the topbar (with theme toggle) currently sits before all page content in tab order on every page. |
| Decorative SVGs | The `.ico` inline SVGs inside `.callout .k` labels (warning triangle, lightbulb, etc. — e.g. `04-models.html` line 46, `03-plans-limits.html` lines 146/172/221) have **no `aria-hidden="true"`**, and no `<title>`/accessible name. They're purely decorative (the adjacent text already conveys the meaning: "Correcting a common assumption," "Practical takeaway"). Screen readers may announce them as unlabeled images/graphics, adding noise. | 1.1.1 | 🟢 Minor | Add `aria-hidden="true" focusable="false"` to every decorative `.ico` SVG. |
| Meaningful SVG | `04-models.html` line 108 chart SVG already correctly uses `role="img"` + descriptive `aria-label` summarizing the chart's content ("Price versus capability for the four Claude models…"). | 1.1.1 | ✅ Pass | No fix needed — good pattern, reuse it for any other data-bearing SVG/chart added later. |
| Theme toggle button | `<button id="themeBtn" aria-label="Toggle light/dark theme">` — has an accessible name, but the label is static ("Toggle...") while the *state* (light vs dark) is only conveyed visually via the icon swap and the `#tLabel` text node. `#tLabel` text ("Light"/"Dark") is inside the button so it **is** included in the accessible name via child text — acceptable, but the button's role/state isn't exposed as a toggle (`aria-pressed`). | 4.1.2 | 🟢 Minor | Add `aria-pressed` reflecting current theme, toggled in `app.js`'s `applyTheme()`: `btn.setAttribute("aria-pressed", t === "dark")`. Optional polish, not a hard AA blocker since the text label already updates. |
| `.mapcard` (index.html course-map links) | Whole card is one `<a>` wrapping heading + paragraph + level tag — fine for keyboard (single tab stop, Enter activates) and passes 4.1.2. Only issue is the `.lvl` contrast noted above. | 2.1.1 | ✅ Pass (pending contrast fix) | — |

---

## Touch Targets

Checked against WCAG 2.5.5 (AA is actually a AAA criterion for 2.5.5, but flagging per the audit brief's explicit ask; treat as best-practice, not a hard AA blocker):

| Element | Computed size | Meets 44×44? | Meets 24×24 (2.5.8 AA)? |
|---|---|---|---|
| `.toggle` theme button | `padding: 6px 13px` + 13px text + icon ≈ height ~30px | ❌ | ✅ (>24px) |
| `.picker .opt` | `padding: 8px 14px` + 14px text ≈ height ~34px | ❌ | ✅ |
| `.tierbox .tab` | `padding: 8px 14px` + 14px text ≈ height ~34px | ❌ | ✅ |
| `.cta` | `padding: 13px 24px` + 16px text ≈ height ~44px | ✅ (borderline) | ✅ |
| `.chapnav a` (prev/next) | `padding: 16px 18px`, block-level, well over 44px tall | ✅ | ✅ |
| `.mapcard` | Full card padding 22px, large hit area | ✅ | ✅ |

**Finding (Minor):** `.toggle`, `.picker .opt`, and `.tierbox .tab` land around 30–34px tall — they clear the **AA** 24×24px minimum (2.5.8, WCAG 2.2, commonly checked alongside 2.1 AA audits) but fall short of the 44×44px AAA target. Not a required AA fix, but flagging since these are frequently-used interactive controls on a guide aimed at beginners (who may include less precise pointer users). **Suggested fix if prioritized:** bump `.toggle`/`.opt`/`.tab` vertical padding from `6–8px` to `10–11px`, or set an explicit `min-height: 40px` with `display:inline-flex; align-items:center`.

---

## Reduced Motion

**Already handled correctly.** `styles.css` line 323: `@media (hover: hover) and (prefers-reduced-motion: no-preference) { .mcard, .tile, .card { transition... } .mcard:hover... { transform: translateY(-2px)...} }` — the only transform/hover-lift animation is explicitly gated behind `prefers-reduced-motion: no-preference`, so users with reduced-motion preference get none of it. The `.tierbox .panel.active { animation: fade .25s ease }` keyframe (line 222/226) is **not** gated by `prefers-reduced-motion` — it's a small 4px translateY + opacity fade, low-risk, but for full conformance wrap it too:

```css
@media (prefers-reduced-motion: no-preference) {
  .tierbox .panel.active { animation: fade .25s ease; }
}
@media (prefers-reduced-motion: reduce) {
  .tierbox .panel.active { animation: none; }
}
```
🟢 Minor — low risk given the small magnitude, but easy to close out for full 2.3.3-adjacent hygiene.

---

## Priority Fixes (ranked)

1. **🔴 Critical — Contrast: fix `--ink-faint` and `--clay` tokens.** Two token edits fix the majority of findings at once:
   - Light mode: `--ink-faint: #8a7f70` → **`#6e6355`**
   - Light mode: `--clay: #b4553a` → **`#9c4329`** (fixes `.cta`, active pills, `.steprow .n`, clay links on bg, `.callout .k` on clay-wash, `.chip`)
   - Dark mode: `--ink-faint: #8b8071` → **`#968b7b`** (marginal fix for `--surface`/`--surface-2` cases)
   - Dark-mode `--clay` (#d98a68) needs no change — already ≥6.39:1 everywhere tested.

2. **🔴 Critical — Add a `<main>` landmark** wrapping page content on every page (index + all 8 chapters), and consider a "skip to content" link before `.topbar`.

3. **🔴 Critical — Fix `.tile.no` opacity-based dimming**, which compounds with already-thin text contrast down to ~2.4–3.5:1. Replace `opacity:.7` on the container with full-opacity text + a muted background/border only.

4. **🔴 Critical — Add explicit `:focus-visible` styling** site-wide (2px `var(--clay)` outline, 2–3px offset; swap to `var(--ink)` outline on clay-filled active pills/CTA) so keyboard focus is guaranteed visible and has adequate contrast against every background it can appear on.

5. **🟡 Major — Add ARIA tab semantics to `.tierbox`** (`role="tablist"/"tab"/"tabpanel"`, `aria-selected`, `aria-controls`) and wire the state through in `app.js`.

6. **🟡 Major — Add grouping + live-region semantics to `.picker`** (`role="radiogroup"` or `aria-pressed` on options, `aria-live="polite"` on `.result`).

7. **🟢 Minor — Add `aria-hidden="true" focusable="false"`** to every decorative `.ico` SVG inside `.callout .k` labels.

8. **🟢 Minor — Add `aria-pressed`** to the theme toggle button, reflecting light/dark state.

9. **🟢 Minor — Gate `.tierbox .panel.active` fade animation** behind `prefers-reduced-motion: no-preference`.

10. **🟢 Minor (AAA-adjacent, optional) — Grow touch targets** on `.toggle`, `.picker .opt`, `.tierbox .tab` from ~30–34px to ≥40–44px tall if beginner-friendliness is a priority.
