# Design critique — Claude, Zero to Expert guide

Reviewed: `styles.css`, `index.html`, `01-landscape.html`, `03-plans-limits.html`, `04-models.html`, `06-working-well.html`
Method: `design-critique` heuristics (first impression, hierarchy, consistency, a11y) applied to warm-minimal editorial system.

## Overall impression

The bones are good — warm palette, a real type scale, chapter-numeral watermarks, pull-quotes, icon chips. But the client's "nicely typeset markdown" reaction is accurate, and it's diagnosable, not vibes:

1. **One real bug** (bars render empty) is doing a lot of the damage — it's the most visually prominent custom component on two of five reviewed pages and it looks broken.
2. **Every content block uses the same rhythm**: h2 → paragraph → one boxed component → callout → pullquote, repeated chapter after chapter. Nothing escalates or varies in scale, so nothing feels like a "moment."
3. **Color is used as a label, not a signal.** Clay shows up identically on every icon, badge, and accent — it never gets reserved for something that means "pay attention here specifically," so nothing pops relative to anything else.
4. **The two flagged interactive widgets (plans tabs, model picker) hide 80% of the content behind clicks**, which is exactly wrong for a printable/skimmable reference guide — and static replacements are also the highest-leverage place to add real signature visual design, not just a bug fix.

Ranked fixes follow. P0 = do first, high impact for the effort; P1 = next; P2 = polish/nice-to-have.

---

## P0 — Fix now (bug + the two flagged interactions)

### P0.1 — The bars bug: `.bf` is a `span`, so `width` is being ignored

**Root cause, verified in `styles.css` lines 297–302:**

```css
.bars .bar { display: grid; grid-template-columns: 132px 1fr auto; align-items: center; gap: 14px; }
.bars .bt { height: 13px; border-radius: 7px; background: var(--surface-2); overflow: hidden; border: 1px solid var(--line); }
.bars .bf { height: 100%; border-radius: 7px; background: linear-gradient(90deg, var(--clay-soft), var(--clay)); }
```

`.bf` is markup'd as `<span class="bf" style="width:20%">` (see `03-plans-limits.html` line 213, `04-models.html` line 94, `06-working-well.html` line 45). A `<span>` is `display: inline` by default. **`width` on an inline element is a no-op in CSS** — that's the entire bug. The track (`.bt`) is sized correctly by the grid column; the fill inside it is invisibly collapsed to its content width (zero, since it's empty).

**Fix — one line:**

```css
.bars .bf { display: block; height: 100%; border-radius: 7px; background: linear-gradient(90deg, var(--clay-soft), var(--clay)); }
```

Add `display: block` (or `inline-block`). That alone makes every existing bar on the site render correctly with zero markup changes.

**But also reconsider whether bars are the best chart here** (this is a legitimate second question, not just a bug fix):

- Bars work well for **cost-per-token** (`03-plans-limits.html` API pricing, `04-models.html` price table) — it's a genuine linear quantity comparison, 4 items, one dimension. Keep bars there, but upgrade them (see P1.3).
- Bars are **the wrong chart for context-window size** in `06-working-well.html` — three of four models tie at 1M tokens, so three bars render at identical 100% width and visually say nothing ("these are all the same, but so what?"). A **capacity/fill metaphor** (four stacked "token tanks," or a single annotated horizontal scale with tick marks at 200K/1M) would actually communicate the *200K vs. 1M cliff*, which is the one fact worth remembering. Minimum fix: cap the max bar at meaningfully-less-than-100% and add a "1M" gridline so the three tied bars read as "all hit the ceiling" rather than "identical, unremarkable."

**Add real labels/ticks while touching this component** (currently a bar has only a text value at the end, no scale reference):
- Add a thin vertical gridline + tick label at a meaningful reference point (e.g., the Sonnet-5 $ column, or the 1M-token ceiling) so a reader can eyeball relative scale without doing mental math.
- Add `aria-label` or a visually-hidden `<span>` per bar stating "Haiku 4.5, $1 per million tokens input" — currently the value is sighted-only inside a flex/grid layout with no semantic table underneath, so a screen reader gets three disconnected `<span>`s per row.

---

### P0.2 — Replace the plans tab widget with a static stepped "ladder"

Client's own words: the section is titled "**Five plans, one ladder**" but is built as a tabbed accordion that shows one plan at a time — the metaphor in the copy (ladder = ascending, visible-all-at-once) directly contradicts the interaction pattern (tabs = hidden, one-at-a-time). That mismatch is very fixable and is probably the single biggest "feels like markdown" tell on the page, because it's the one place the guide promises a diagram and delivers a form control instead.

**Recommended replacement: a 5-rung vertical step-ladder, static, all rungs visible.**

Structure (new CSS component, e.g. `.ladder`):
- A vertical spine (a 2–3px clay-tinted line) running down the left side, like a timeline.
- Five **rungs**, each a horizontal card anchored to the spine via a numbered/dot marker (reuse the existing `.steprow .n` circle-badge pattern already established in `06-working-well.html` — don't invent a new marker style).
- Each rung's card width or left-indent **increases as the tier goes up** (Free narrower/left-most, Enterprise widest/right-most) — this is what actually sells "ladder": rising physical position, not just a number.
- Inside each rung: plan name + price (reuse `.tierbox .panel .price` typography — 26px/700), a one-line "for" description, and a **short capped bullet list (3–4 items max, not the full 5-6 currently in each tab panel)** — "Unlocks vs. previous tier" only. Move the exhaustive feature lists into a companion comparison table below (see next) rather than cramming everything into the ladder card.
- Highlight the **Pro** or **Max** rung (whichever the guide wants to nudge toward, likely Pro as the "everyday" tier) with the existing `.card.featured` left-edge clay gradient treatment — that's already a defined pattern, reuse it instead of a new visual language.

**Pair the ladder with a compact comparison matrix** underneath (a real `<table class="tbl">`, which the system already supports well) for the "which plan has X" lookups people actually scan for: rows = Claude Code / Cowork / Projects / Research / SSO / spend limits, columns = the 5 plans, cells = ✓/–. This offloads the detail so the ladder card copy can stay short. Reuse `.tbl .accent` for cells worth calling out.

**Markup/CSS delta is small:**
```css
.ladder { position: relative; margin: 28px 0; padding-left: 26px; }
.ladder::before { content:""; position:absolute; left:9px; top:6px; bottom:6px; width:2px; background: linear-gradient(180deg, var(--line-strong), var(--clay) 90%); }
.ladder .rung { position: relative; margin: 0 0 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 18px 20px; box-shadow: var(--shadow); }
.ladder .rung::before { content:""; position:absolute; left:-26px; top:22px; width:11px; height:11px; border-radius:50%; background:var(--clay); border:3px solid var(--bg); }
/* progressive indent = "climbing" the ladder */
.ladder .rung:nth-child(1){margin-left:0}
.ladder .rung:nth-child(2){margin-left:16px}
.ladder .rung:nth-child(3){margin-left:32px}
.ladder .rung:nth-child(4){margin-left:48px}
.ladder .rung:nth-child(5){margin-left:64px}
```
(Collapse the indent on mobile via the existing `@media (max-width:720px)` block — set all `margin-left:0` there.)

**Delete:** the `.tierbox`/`.tabs`/`.tab`/`.panel` JS wiring in `app.js` (lines 59–80) becomes dead code once this ships — remove it, don't leave orphaned interaction logic.

---

### P0.3 — Replace the model picker with a static 2-axis map + task table

The current `.picker` hides 3 of 4 recommendations behind clicks, on a page whose entire point is "compare the four models." Two complementary static replacements, both cheap given components you already have:

**(a) Reuse the existing capability/cost scatter plot** (`04-models.html` lines 108–118, the `<svg>` in `.chartwrap`) as the map, but **relabel its axes as decision-relevant** rather than just cost/capability, and **add task-type annotations** near each dot (e.g., small mono-font tags like "bulk lookups," "everyday work," "hard coding," "frontier work" positioned near Haiku/Sonnet/Opus/Fable respectively). This single chart already exists and already does 90% of what a "2-axis map" should do — it just isn't currently doing double duty as the task-picker. Point 04's redundant bar chart (lines 93–98, repeating the same 4 numbers already in the table above it) can be **deleted entirely** once the scatter plot is pulling its weight — that's a duplicate visualization of identical data three times on one page (table, bars, scatter).

**(b) Add a static task → model lookup table** directly below, replacing the click-to-reveal `.picker`:

```html
<table class="tbl">
  <thead><tr><th>Your task</th><th>Reach for</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Quick everyday questions</td><td class="accent">Haiku 4.5</td><td>Fast and cheap — built for high-volume, simple tasks.</td></tr>
    <tr><td>Most real work &amp; writing</td><td class="accent">Sonnet 5</td><td>Balanced default — strong reasoning, fraction of Opus's cost/latency.</td></tr>
    <tr><td>Hard coding / deep reasoning</td><td class="accent">Opus 4.8</td><td>More depth for hard, multi-step tasks.</td></tr>
    <tr><td>The hardest, longest tasks</td><td class="accent">Fable 5</td><td>Most capable — for frontier problems, not routine ones.</td></tr>
  </tbody>
</table>
```

This is literally the same four data points currently locked behind `data-pick`/`data-why` attributes in the JS-only `.picker` markup — promoting them to visible `<table>` rows loses nothing and is scannable at a glance, print-friendly, and screen-reader-native (the current picker's result region is empty until JS fires, which also fails silently with JS disabled).

**Delete:** the `.picker` JS wiring in `app.js` (lines 33–57) and the `.picker`/`.opt`/`.result` CSS (styles.css 203–213) once retired.

---

## P1 — Structural fixes for "flat" (do after P0)

### P1.1 — Vary section rhythm; stop repeating the identical block pattern

Every `<section>` across all four chapters follows: `h2` → `p` → one boxed widget → `.blist` → `.callout` → (sometimes) `.pullquote`. Once a reader has seen this shape twice, the third instance reads as template filler — this is a big contributor to the "typeset markdown" feeling even though each individual component is fine.

Concrete fix: **establish 2–3 distinct section "layouts" and alternate them deliberately per chapter**, e.g.:
- **Type A — Concept intro**: kicker + prose + one diagram, no card grid. (Current default — keep for ~40% of sections.)
- **Type B — Comparison**: lead with the visual (table/matrix/ladder) *before* the prose, prose becomes a caption-length gloss underneath rather than a lead-in. Flip the current prose-first-diagram-second order sometimes.
- **Type C — Tinted band**: `section.band` already exists in CSS (line 320, `background: var(--bg-soft)`) but isn't used anywhere in the four reviewed chapters. Use it on ~1 section per chapter — e.g. the "honest headline" callout section in ch1, or the token-economics section in ch3 — to break the visual monotony of identical `--bg` all the way down every page. This is a zero-cost, already-built fix; it's just unused.

### P1.2 — Color is under-deployed as a signal

Clay appears on: every `.num` badge, every `.ico`, every `.tag`, every `.kicker`, every table `.accent` cell, every callout left-border, the pullquote left-border, the CTA button, the active tab. It is visually everywhere, at roughly the same weight, so nothing reads as "the one important thing on this page." Two fixes:

- **Reserve full-saturation clay for exactly one thing per page** — the single most important callout, number, or decision point — and shift everything else (badges, icons, kickers) to `--ink-soft` or a desaturated clay via `color-mix(in srgb, var(--clay) 55%, var(--ink-soft))`. Right now a section-number badge and a "this fact might be wrong" warning callout carry identical visual weight (same clay, same wash background), which is backwards — the warning should outrank the ambient chrome.
- **Give `.callout.verify` (the "facts that move fast" boxes) more visual distinction from the standard `.callout`.** Currently they differ only by border-color (`--ink-faint` vs `--clay`) — both still sit on a light wash background with the same padding and icon treatment. These "verify before you trust this" boxes are a distinctive, recurring voice in this specific guide (nobody else's Claude explainer has this) and deserve to look unmistakably different at a glance, e.g. a dashed border, a subtly different icon (already using a warning-triangle-ish circle-i, keep) plus a slightly desaturated/grayer wash instead of reusing `--surface-2` (which is also the table-header background — currently these boxes look like an inert data block, not a "heads up" moment).

### P1.3 — Upgrade the (now-fixed) bars into a genuinely good chart, not just a working one

Once P0.1's `display:block` fix lands, the bars are functional but still plain. Cheap upgrades, in order of effort:
1. **Add a value label inside/at the end of the fill itself** for the longest bar (Fable, 100%) so the "$10/$50" isn't only in a separate tabular-nums column — right now the eye has to travel from bar to far-right text every time, doubling the scan work for four rows.
2. **Add one annotated reference line** (see P0.1) so relative scale is legible without reading every number.
3. Consider a **stepped/staircase bar variant** for the model-price bars specifically (each bar sits at a different baseline height, like ascending stair-steps) since the underlying story ("each model costs ~2x-2.5x the one before it, in a clean progression") is literally a staircase, and the guide already has a ladder-shaped visual vocabulary being introduced in P0.2 — reusing that motif across plans-as-ladder and models-as-staircase would start to feel like *a designed system*, not two unrelated widgets that happen to share a color.

### P1.4 — The bignum watermark and mesh wash are the only truly "designed" moments — extend that idea

The chapter-header numeral watermark + mesh gradient (`styles.css` 98–117) is genuinely the best asset in the system — it's the one place the guide doesn't look like every other markdown-to-HTML export. Right now it appears exactly once per chapter (top of page) and then the page reverts to flat `--bg` for its entire remaining length. Extend the motif at low cost:
- Repeat a **much smaller, fainter version of the numeral** (e.g. `opacity: .04`, `font-size: 60px`) as a watermark behind the `.pullquote` element, since that's already the one other "moment" component per chapter — this ties the chapter-identity device to the chapter's single most quotable line.
- Consider applying the same mesh-wash gradient (not the numeral, just the radial wash) behind `section.band` once P1.1 puts that class to use, so tinted sections don't look like a flat gray box dropped into an otherwise-textured page.

---

## P2 — Polish (lower impact, do once P0/P1 land)

- **`.tile.no` (used for "Free: no weekly limit documented" and "What built-in dictation lacks") relies on `opacity: .7` alone to signal "negative/absent."** That's a contrast-reduction technique, which actively hurts readability for exactly the users who need to read the caveat most carefully. Replace/supplement with a muted icon (✕ already used) plus keep full-opacity text; use a subtler background tint (`var(--surface-2)`) instead of opacity to signal "less relevant" while staying legible.
- **`.mcard`, `.tile`, `.card` all hover-lift identically** (`transform: translateY(-2px)`) — fine, but on static (non-clickable) cards like the `.mcard`s in ch1's "three big ones" grid, a hover-lift with no click target is a false affordance (it signals "this does something" when it doesn't). Either make those cards actually link somewhere (e.g. to the vendor's site, already cited in the footer) or drop the hover treatment from non-interactive cards specifically so lift is reserved for real navigation (`.mapcard`, `.chapnav a`).
- **Pull-quotes are always plain prose restatements of a nearby sentence** (e.g. ch1's pull-quote is a near-verbatim copy of the callout text two lines above it). A pull-quote should earn its "one per chapter" budget by surfacing something not already stated nearby, or it reads as padding dressed as emphasis.
- **The `.pre` ASCII-art blocks** (e.g. the token-explainer in ch3, model-order in ch4) are a nice change of texture from prose, but they're currently unstyled monospace with no visual connection to the rest of the palette beyond color — consider a very subtle dotted/graph-paper background (`background-image` with a tiny repeating dot pattern at ~3% opacity) to make them feel like an intentional "diagram" register rather than a stray code block.
- **Footer source-links are a dense inline paragraph of 4–6 links** on every chapter — fine functionally, but visually inert. A small `.chip`-style pill per source link (reusing the existing chip component) would make "here's where this came from" feel like a designed citation strip instead of a wall of blue-ish text.

---

## Summary table

| # | Fix | Tier | Effort | Files |
|---|---|---|---|---|
| 1 | `display:block` on `.bf` — bars currently render empty | P0 | 1 line | styles.css |
| 2 | Replace plans tab widget with static stepped ladder + comparison table | P0 | New component + markup swap | styles.css, 03-plans-limits.html, app.js (remove tierbox JS) |
| 3 | Replace model picker with static task→model table + repurposed scatter plot | P0 | Markup swap, delete duplicate bar chart | 04-models.html, app.js (remove picker JS) |
| 4 | Vary section layout rhythm (3 alternating types); use unused `section.band` | P1 | Restructure per chapter | all chapter HTML |
| 5 | Reserve full-saturation clay for one signal per page; differentiate `.callout.verify` visually | P1 | CSS + selective markup | styles.css |
| 6 | Upgrade bars: reference line, inline value label, consider staircase variant for model pricing | P1 | CSS + minor markup | styles.css |
| 7 | Extend bignum/mesh-wash motif beyond the single chapter-top instance | P1 | CSS | styles.css |
| 8 | Fix `.tile.no` opacity-only contrast; drop false-affordance hover on non-clickable cards; make pull-quotes non-redundant; texture `.pre` blocks; chip-ify footer citations | P2 | Small CSS/copy tweaks | styles.css, all chapters |

**Not touched by this critique** (out of scope / not reviewed): `02-surfaces.html`, `05-prompting.html`, `07-extending.html`, `08-compendium.html` — the same P1/P2 patterns almost certainly recur there since they share the identical component library; worth a follow-up pass once P0 lands on the reviewed pages, to confirm consistency.
