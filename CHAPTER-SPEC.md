# Chapter build spec — "Claude, from Zero to Expert"

You are building **one chapter page** of a multi-page HTML course. Consistency across pages is critical. Read this whole spec, read your chapter's research file, then write the HTML file. Do not invent CSS classes or facts.

## Global rules

- **Link the shared assets, don't inline styles.** Every page uses `styles.css` and `app.js` (already built, in this folder). Use ONLY the classes documented below.
- **Diagram → bullets → paragraph.** For each idea, prefer a diagram/card/table, then bullets, and use a plain paragraph only when neither serves. Keep a healthy mix; short framing sentences are fine. Minimize long prose.
- **Tone:** warm, plain-English, beginner-first. Assume the reader has barely used AI. Orient before you teach. No hype, no punchy/edgy copy. Never condescend.
- **Facts:** use ONLY the numbers in your research file's verified cheat-sheet (`research/00-verification.md`) and your chapter's research file. Label money/limits/model facts **"as of July 2026"** and, where a fact changes, add a small `callout verify` pointing to the live source. Never fabricate a number — if it's flagged UNCERTAIN in research, hedge it exactly as the research says.
- **Cite sources** at the bottom of the page in a small footer list (the official Anthropic URLs from your research file).
- **Names:** always "Claude chat," "Claude Cowork" (desktop app), "Claude Code" (terminal) — never "chat website."
- **Length:** aim for a focused, scannable chapter — think 5–9 sections. Better tight and clear than exhaustive.

## Page skeleton — start from this exact shell

Replace `{N}`, `{TITLE}`, `{SUB}`, `{PREV_*}`, `{NEXT_*}` and fill `<!-- BODY -->`. Keep the topbar, chaphead, chapnav, footer structure identical to every other page.

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{TITLE} — Claude, Zero to Expert</title>
<link rel="stylesheet" href="styles.css">
<script src="app.js" defer></script>
</head>
<body>
<div class="topbar">
  <div class="wrap">
    <a class="brand" href="index.html">Claude&nbsp;·&nbsp;<b>Zero to Expert</b></a>
    <div class="topbar-right">
      <span class="crumb">Chapter {N} of 6</span>
      <button class="toggle" id="themeBtn" aria-label="Toggle light/dark theme">
        <svg id="tIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></svg>
        <span id="tLabel">Light</span>
      </button>
    </div>
  </div>
</div>

<header class="chaphead">
  <div class="wrap">
    <div class="kicker">Chapter {N}</div>
    <h1>{TITLE}</h1>
    <p class="sub">{SUB}</p>
  </div>
</header>

<!-- BODY: a series of <section><div class="wrap">…</div></section> blocks -->

<section><div class="wrap">
  <nav class="chapnav">
    <a class="prev" href="{PREV_HREF}"><span class="dir">← Previous</span><span class="t">{PREV_TITLE}</span></a>
    <a class="next" href="{NEXT_HREF}"><span class="dir">Next →</span><span class="t">{NEXT_TITLE}</span></a>
  </nav>
</div></section>

<footer class="foot"><div class="wrap">
  <p><strong>Sources (accessed July 2026):</strong> {inline list of official Anthropic URLs used}. Prices, plans, and limits change — check the live pages for current details.</p>
</div></footer>
</body>
</html>
```

For Chapter 1, the `prev` link should be `index.html` with dir "← Home" / title "Course home". For Chapter 6, the `next` link points to the Compendium guide: `../compendium-onboarding/index.html`, title "The Compendium guide".

## Component library (use these; don't invent)

- **Section:** `<section><div class="wrap"> … </div></section>`. Headings: `<h2>` (optionally `<span class="num">01</span>Title`), `<h3>` for subsections.
- **Bullets:** `<ul class="blist"><li>…</li></ul>` (add class `sm` for smaller). Use `<strong>` to lead a bullet.
- **Callout:** `<div class="callout"><span class="k">LABEL</span><p>…</p></div>`. Variant `class="callout verify"` for "this changes — verify" notes.
- **Three cards:** `<div class="triple"><div class="mcard"><span class="tag">tag</span><h4>Name</h4><div class="role">role</div><p>…</p><span class="ex">example</span></div>…×3</div>`
- **Compact tiles (✓/✕ compare):** `<div class="tiles"><div class="tile yes"><span class="mk">✓</span><div class="ti">Name</div><div class="td">…</div></div><div class="tile no"><span class="mk">✕</span>…</div></div>`
- **Two-column compare:** `<div class="compare"><div class="col"><span class="ct">A</span><h4>…</h4><ul><li>…</li></ul></div><div class="col you"><span class="ct">B</span>…</div></div>` (`col you` = clay-accented / the favored side).
- **Flow strip:** `<div class="flow"><div class="step"><span class="lab">label</span><p>…</p></div><div class="conn">↓</div>…</div>`
- **Numbered steps:** `<div class="steps"><div class="steprow"><div class="n">1</div><div><div class="b">Title</div><p>…</p></div></div>…</div>`
- **Chip:** `<span class="chip">label</span>` (e.g., next to an h2).
- **Table:** `<table class="tbl"><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td><td class="accent">…</td></tr></tbody></table>`. Add `class="num"` to numeric cells.
- **ASCII/pre diagram:** `<div class="pre"> … </div>` (whitespace preserved; good for simple diagrams).

### Terminal mockup (Chapter 2)
```html
<div class="term">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ttl">— zsh — claude</span></div>
  <pre><span class="d">~/my-site $</span> <span class="u">claude</span>
<span class="c">✻ Welcome to Claude Code</span>
<span class="d">…</span>
<span class="d">&gt;</span> <span class="u">add a dark-mode toggle to index.html</span>
<span class="c">I'll add a toggle…</span>
<span class="g">✔ Edited index.html</span>
<span class="p">Do you want to make this edit? (y/n)</span></pre>
</div>
```
Use classes: `.u` user input (clay), `.c` Claude (blue), `.g` success (green), `.d` dim, `.p` prompt/warn (amber). Base the content on your research file's terminal example. Escape `<`, `>`, `&` inside `<pre>`.

### "Which model for my task" picker (Chapter 4) — app.js wires it automatically
```html
<div class="picker">
  <p class="q">What are you trying to do? Tap one:</p>
  <div class="opts">
    <button class="opt" data-pick="Claude Haiku 4.5" data-why="Fast and cheap — perfect for quick, high-volume, or simple tasks.">Quick everyday questions</button>
    <button class="opt" data-pick="Claude Sonnet 5" data-why="The balanced default: strong reasoning at a fraction of Opus's cost and latency.">Most real work &amp; writing</button>
    <button class="opt" data-pick="Claude Opus 4.8" data-why="Reach for Opus when a hard, multi-step coding or reasoning task needs more depth.">Hard coding / deep reasoning</button>
    <button class="opt" data-pick="Claude Fable 5" data-why="The most capable model — for the very hardest, longest-running agentic work, when cost is worth it.">The hardest, longest tasks</button>
  </div>
  <div class="result"><span class="none">Tap a task to see a recommendation.</span></div>
</div>
```

### Tier toggle (Chapter 3) — app.js wires it automatically
```html
<div class="tierbox">
  <div class="tabs">
    <button class="tab active" data-target="t-free">Free</button>
    <button class="tab" data-target="t-pro">Pro</button>
    <button class="tab" data-target="t-max">Max</button>
    <button class="tab" data-target="t-team">Team</button>
    <button class="tab" data-target="t-ent">Enterprise</button>
  </div>
  <div class="panel active" id="t-free"><div class="price">$0</div><div class="for">Who it's for…</div><ul class="blist sm"><li>…</li></ul></div>
  <div class="panel" id="t-pro">…</div>
  … one panel per tab (ids must match data-target) …
</div>
```

## Interactive cost-vs-effort chart (Chapter 4 only)
Paste this SVG inside a `<div class="chartwrap"> … <div class="cap">caption</div></div>`. It's an ORIGINAL diagram (not Anthropic's image): four points showing price vs. capability, with the idea that "more effort/heavier model = more cost." Use it and explain it in words + bullets.
```html
<div class="chartwrap">
  <svg viewBox="0 0 720 360" role="img" aria-label="Price versus capability for the four Claude models: Haiku cheapest, then Sonnet, Opus, Fable most capable and most expensive.">
    <line class="axl" x1="70" y1="315" x2="690" y2="315"/><line class="axl" x1="70" y1="40" x2="70" y2="315"/>
    <text class="axt" x="78" y="34">capability →</text><text class="axt" x="600" y="338">cost per token →</text>
    <line class="grid" x1="70" y1="240" x2="690" y2="240"/><line class="grid" x1="70" y1="165" x2="690" y2="165"/><line class="grid" x1="70" y1="90" x2="690" y2="90"/>
    <circle class="dot" cx="150" cy="285" r="9"/><text class="lbl" x="150" y="270" text-anchor="middle">Haiku 4.5</text><text class="sub2" x="150" y="304" text-anchor="middle">$1 / $5</text>
    <circle class="dot" cx="320" cy="205" r="9"/><text class="lbl" x="320" y="190" text-anchor="middle">Sonnet 5</text><text class="sub2" x="320" y="224" text-anchor="middle">$2 / $10</text>
    <circle class="dot" cx="480" cy="135" r="9"/><text class="lbl" x="480" y="120" text-anchor="middle">Opus 4.8</text><text class="sub2" x="480" y="154" text-anchor="middle">$5 / $25</text>
    <circle class="dot big" cx="620" cy="72" r="11"/><text class="lbl" x="620" y="56" text-anchor="middle">Fable 5</text><text class="sub2" x="620" y="92" text-anchor="middle">$10 / $50</text>
  </svg>
  <div class="cap">Prices are per million tokens (input / output), as of July 2026. Sonnet 5's intro pricing rises to $3 / $15 on Sep 1, 2026.</div>
</div>
```
And add these classes to the page via a small inline `<style>` in the chapter head OR ask to include them — actually they are NOT in styles.css, so add this inline `<style>` block in Chapter 4's `<head>`:
```html
<style>
.axl{stroke:var(--line-strong);stroke-width:1.5}.grid{stroke:var(--line);stroke-dasharray:3 4}
.axt{fill:var(--ink-faint);font-family:var(--mono);font-size:12px}
.dot{fill:var(--clay)}.dot.big{fill:var(--clay);stroke:var(--clay-wash);stroke-width:4}
.lbl{fill:var(--ink);font-family:var(--sans);font-size:13px;font-weight:600}
.sub2{fill:var(--ink-faint);font-family:var(--mono);font-size:11px}
</style>
```

## Per-chapter briefs

Each builder: read `research/00-verification.md` (the cheat-sheet — source of truth for all numbers) PLUS your chapter's research file. Prev/next wiring uses these filenames: index.html, 01-landscape.html, 02-surfaces.html, 03-plans-limits.html, 04-models.html, 05-working-well.html, 06-compendium.html.

**Chapter 1 — 01-landscape.html · "The AI landscape"** · research: 01-landscape-surfaces.md
Sub: "Who makes Claude, what it's for, and how it stacks up against ChatGPT and Gemini." Cover: what an AI assistant/chatbot is (one gentle paragraph); the three big ones — Claude (Anthropic), ChatGPT (OpenAI), Gemini (Google) — as a `triple` or `compare`, fair and factual, noting the frontier gap is small and it comes down to fit/price/ecosystem; an honest "why people pick Claude" (writing, reasoning, coding, safety posture); a note that models change fast so don't fixate on version numbers. End by teeing up "next: where you actually use Claude."

**Chapter 2 — 02-surfaces.html · "Where you use Claude"** · research: 01-landscape-surfaces.md + 06-compendium-and-terminal.md
Sub: "The same Claude shows up in a few different places — here's what each is for." Cover: a `tiles`/`compare` of the surfaces — Claude chat (web/browser: quick Q&A, no local files), the desktop app (adds connectors, and is the bridge Cowork needs), Claude Cowork (desktop; for non-developers; works with your files, connectors, skills, scheduled tasks; research preview), Claude Code (terminal; for developers). Which can see your files vs not. A short bit on where "Projects" fit. Include the **terminal mockup** (from research 06) with 3–4 beginner Claude Code task examples. End teeing up plans/limits.

**Chapter 3 — 03-plans-limits.html · "Plans, limits & billing"** · research: 02-plans-billing.md + 03-limits.md + cheat-sheet
Sub: "What you're paying for, what the limits mean, and why a company's bill looks different." Cover: the **tier toggle** widget (Free/Pro/Max/Team/Enterprise with the confirmed prices + what each unlocks; hedge exact per-tier model availability per research item #6). A clear explainer of the **5-hour rolling session window** (pooled across surfaces) and **weekly limits** (Pro one cap; Max two — and note Anthropic's own pages disagree on whether the 2nd is "Sonnet-only" or "Opus-only," so tell readers to check Settings → Usage). A gentle **tokens** explainer (~3.5 chars/token; input+output count; long chats/big files cost more). A `compare` of **subscription vs API/Console billing** (flat price + caps vs pay-per-token, why companies use the API). Add `callout verify` notes on prices/limits. Do NOT state the unverified "+50% until July 13" promo.

**Chapter 4 — 04-models.html · "The four models"** · research: 04-models.md + cheat-sheet
Sub: "Fable, Opus, Sonnet, Haiku — what each is best at, and how to choose." Cover: the tier order **Fable 5 > Opus 4.8 > Sonnet 5 > Haiku 4.5** (correct the common assumption that Opus is the top — Fable 5 is now the most capable). A `triple`+one or a `tbl` of the four (best-for, relative price, speed, context window — use cheat-sheet numbers). The **cost-vs-effort chart** (SVG above) + a bullets explanation that heavier model or higher "effort"/extended thinking = more tokens = more cost/slower, and Anthropic warns max effort often isn't worth it. The **model picker** widget. Practical guidance: default to Sonnet; drop to Haiku for simple/bulk; step up to Opus/Fable for the hardest work. End teeing up "working well."

**Chapter 5 — 05-working-well.html · "Working well"** · research: 05-working-well.md
Sub: "The habits that separate casual users from power users." Cover: the **context window** (what it is; everything in the chat fills it; "context rot" as it grows; rough sizes — Sonnet 5 up to 1M, Haiku 200K — as of July 2026). **Conversation hygiene** (new task = new chat; `/clear` vs `/compact` in Claude Code; keep context lean) — a `flow` or `steps`. **Voice / dictation** (speaking lets you "ramble" richer context; name **Wispr Flow** and note free built-in OS dictation exists; vendor claims are vendor claims). **Sub-agents** (delegate a subtask to a separate agent with its own context; parallelism + keeps the main chat clean; a concrete example — note this very guide was built with sub-agents). End teeing up the Compendium.

**Chapter 6 — 06-compendium.html · "Into the Compendium"** · research: 06-compendium-and-terminal.md (Compendium framing)
Sub: "You know how to use Claude. Now give it a memory." Cover: the one-paragraph problem (Claude forgets between chats); the fix in brief (plain files Claude reads at the start of every session and writes back to — rules in CLAUDE.md, facts in MEMORY.md, knowledge in a wiki); why it's the natural next step after everything in this course; a `steps` or `compare` teaser of what changes. Then a clear **call to action** linking to the Compendium guide at `../compendium-onboarding/index.html` (and mention the SETUP-KIT hand-off). Keep it short — it's a bridge, not a full re-teach. The `next` chapnav link goes to that Compendium guide.

---

# v2 — visual upgrade + two new chapters (course grows to 8)

## New course order (8 chapters) — filenames, numbers, crumbs, nav

Crumb text on EVERY page is now "Chapter N of 8". Renumbered/added:

| # | File | Title | prev → | next → |
|---|------|-------|--------|--------|
| 1 | 01-landscape.html | The AI landscape | index.html "Course home" | 02-surfaces.html |
| 2 | 02-surfaces.html | Where you use Claude | 01-landscape.html | 03-plans-limits.html |
| 3 | 03-plans-limits.html | Plans, limits & billing | 02-surfaces.html | 04-models.html |
| 4 | 04-models.html | The four models | 03-plans-limits.html | **05-prompting.html "Talking to Claude well"** |
| 5 | **05-prompting.html (NEW)** | Talking to Claude well | 04-models.html "The four models" | 06-working-well.html "Working well" |
| 6 | **06-working-well.html (renamed from 05-working-well.html)** | Working well | 05-prompting.html "Talking to Claude well" | 07-extending.html "Extending Claude" |
| 7 | **07-extending.html (NEW)** | Extending Claude | 06-working-well.html "Working well" | 08-compendium.html "Into the Compendium" |
| 8 | **08-compendium.html (renamed from 06-compendium.html)** | Into the Compendium | 07-extending.html "Extending Claude" | ../compendium-onboarding/index.html "The Compendium guide" |

Landing `index.html` course map updates to 8 cards in this order. Trust/judgment is a SECTION inside Chapter 5 (not its own chapter).

## v2 visual components (use these to enrich pages; keep tone & flow unchanged)

- **Big chapter numeral (every chapter):** inside `<header class="chaphead"><div class="wrap">`, add as the FIRST child: `<div class="bignum">05</div>`. Pure decoration; CSS places it as a watermark. (Hero mesh wash + kicker tick + section-number badges are already automatic via CSS.)
- **Icon on a card / callout label:** inline SVG with `class="ico"` (line style, `stroke="currentColor"` `stroke-width="1.8"` `fill="none"`). On card headers use an `<span class="ichip">…svg…</span>` above the title. On a `callout` label: `<span class="k"><svg class="ico">…</svg> LABEL</span>`. **Icons go on section/card headers, NEVER per bullet.** Keep stroke widths consistent. Example glyphs you can inline: check, bolt, chat bubble, plug/connector, puzzle (skill), layers (artifact), file, globe (web), shield (trust), sparkle (memory), gauge (limits), coins (cost).
- **Pull-quote (MAX ONE per chapter):** `<div class="pullquote"><p>The one sentence a skimmer should remember.</p><span class="who">optional attribution</span></div>`
- **Comparison bars (for prices / limits / context sizes):** `<div class="bars"><div class="bar"><span class="bl">Label</span><span class="bt"><span class="bf" style="width:20%"></span></span><span class="bv">value</span></div> …</div>` — set `width:%` proportional to magnitude. Great for the model prices, context windows, or plan usage.
- **Figure wrapper:** `<div class="figure"> …diagram/svg… <div class="cap">caption</div></div>`
- **Featured card:** add class `featured` to a `.card`/`.mcard` for a clay accent edge (use sparingly, for the key card).
- **Decorative divider:** `<div class="rule"><i></i></div>` between major beats (use a few, not every section).
- **Intentional tinted band:** `<section class="band">…</section>` to set a section apart.

Usage discipline (from design research): one pull-quote per chapter max; icons on headers not bullets; one strong signature diagram beats six generic ones; respect the restrained palette (no third accent). Every chapter should now open with the `bignum`, use at least one `ichip`-headed card group or icon-led callouts, and include one `pullquote`. Where a section lists numbers (prices, limits, context sizes), prefer `bars` or a `figure` over a plain paragraph.

## New chapter briefs

**Chapter 5 — 05-prompting.html · "Talking to Claude well"** · research: 07-prompting-trust.md (+ verification 00-verification-2.md for cutoff/privacy)
Sub: "How to ask so you get great answers — and how to trust what you get." Kicker "Chapter 5", crumb "Chapter 5 of 8", bignum "05".
Cover, in two parts:
- **Prompting fundamentals** (the durable techniques, plain-English): be clear & specific; give context + the goal; show examples (few-shot); ask for step-by-step; assign a role/audience; specify format & length; break big tasks into steps; iterate; **put long reference material at the top, the ask at the bottom** (Anthropic cites ~30% quality lift). Use a `steps` list for the techniques, and at least one **before/after** example (use the `compare` component: "bland prompt" vs "strong prompt" — e.g., the landlord email or trip-research example from research). One `pullquote` (e.g., "A good prompt is just clear delegation.").
- **Trust & judgment** (a clearly-marked section): hallucinations (Claude can be confidently wrong — ask for sources, let it say "I don't know," verify anything high-stakes); the **knowledge cutoff + web search** (use a small `tbl` or `bars`/figure of cutoffs — Sonnet 5/Fable 5/Opus 4.8/4.7 = Jan 2026; Sonnet 4.6/Opus 4.6 = Aug 2025; Haiku 4.5 = Jul 2025 — labelled "as of July 2026, verify"); privacy (training only if you opt in via the **"Help Improve Claude"** setting; incognito/temporary chats aren't trained on or saved to history; you can view/edit what Claude remembers); a brief, non-scary note that Claude declines genuinely harmful requests. Use a `callout` (shield icon) for the key trust rule.
nav: prev 04-models.html "The four models"; next 06-working-well.html "Working well". Footer sources from research 07 + verification-2.

**Chapter 7 — 07-extending.html · "Extending Claude"** · research: 08-extending-a.md + 08-extending-b.md (+ 00-verification-2.md)
Sub: "The features that turn Claude from a chatbot into a capable assistant." Kicker "Chapter 7", crumb "Chapter 7 of 8", bignum "07".
Cover each as its own short section, ideally an `ichip`-headed `triple`/cards or icon-led callouts:
- **Skills** — reusable named routines Claude loads when relevant; run by `/name` (e.g., `/session-audit`) or auto-triggered; live in Cowork (Customize → Skills, needs code execution), Claude Code (`~/.claude/skills`), and plugins; you can make your own; open standard (agentskills.io). Tie forward: the Compendium uses one.
- **Connectors / MCP** — plain-English: MCP is Anthropic's open standard for letting Claude connect to your tools (Gmail, Drive, Slack, Notion, GitHub, Calendar…). Add via the Connectors Directory; Claude acts with YOUR permissions and asks before actions; custom connectors are beta and route through Anthropic's cloud.
- **Artifacts** — a side panel where Claude builds standalone things you can see, edit, iterate, publish, even turn into mini-apps (docs, code, HTML, React, SVG). Needs "code execution & file creation" enabled; Free→Enterprise.
- **Files & images** — upload PDFs/docs/sheets/screenshots (chat: up to 500 MB/file, 20 files; images to 8000px; PDFs <100 pages get full visual analysis, 100–1000 text-only). Web chat is upload-only; Cowork/Code work with local files.
- **Web search & Research** — Claude can search the web (cited, toggle on) for current info; **Research** mode runs many searches across the web + your connected apps and returns a cited report (paid plans; uses more usage).
- **Projects & memory** — Projects: a shared knowledge + custom-instructions workspace across chats (Free capped at 5; RAG extends capacity — note Anthropic's pages currently disagree on which plans get RAG, so hedge). Claude's **built-in memory** auto-summarizes your chats across sessions (view/edit at Settings → Capabilities → memory; incognito skips it; note it doesn't carry into Cowork). Point forward: this is the native memory the Compendium *upgrades* with something structured and yours.
Use `bars`/`tbl` for the file limits. One `pullquote`. nav: prev 06-working-well.html "Working well"; next 08-compendium.html "Into the Compendium". Footer sources from research 08-a/08-b.

When renaming 05-working-well→06 and 06-compendium→08: update the crumb ("of 8" + new number), the kicker ("Chapter 6"/"Chapter 8"), add the `bignum`, and fix prev/next per the table above.
