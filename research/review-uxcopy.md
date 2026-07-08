# UX Copy Review — "Claude, from Zero to Expert"

Scope: microcopy only (chapter titles/subtitles, headings, kickers, callout labels, nav/CTA text, pull-quotes, captions, diagram/widget labels). No body-content rewrites, no tone changes. Pages reviewed: `index.html`, `01-landscape.html`, `03-plans-limits.html`, `04-models.html`, `06-working-well.html`, `08-compendium.html`.

Format per issue: **CURRENT → SUGGESTED** — why.

---

## Terminology inconsistencies (cross-page — fix these first)

These are the highest-value fixes because they're the kind of thing a careful reader notices and loses a little trust over.

1. **"Cowork" vs "Claude Cowork."** The product name used consistently everywhere else in the guide is "Claude Cowork." `index.html` line 37 drops the "Claude": *"web chat, the desktop app, Cowork, or Claude Code."*
   → **SUGGESTED:** "...the desktop app, Claude Cowork, or Claude Code."
   → Why: same page, two lines apart (line 60), gets it right — "Claude Cowork." Naming the product inconsistently in its own onboarding guide is the exact kind of thing this review exists to catch.

2. **"web chat" vs "Claude chat."** Every chapter (02, 03, 04, 05, 06, 07) uses "Claude chat" as the proper name for the chat surface. `index.html` line 37 is the lone outlier: *"web chat, the desktop app, Cowork, or Claude Code."*
   → **SUGGESTED:** "Claude chat, the desktop app, Claude Cowork, or Claude Code."
   → Why: "Claude chat" is the term a beginner will see reinforced in every later chapter; introducing it as "web chat" first and never again creates a mismatch between the landing page's promise and what the course actually calls it.

3. **"Claude Desktop" vs "the desktop app" / "Claude Desktop app."** `03-plans-limits.html` line 125 (a diagram/flow-step label) reads: *"Claude chat, Claude Desktop, and Claude Code all draw from the same 5-hour allowance."* Elsewhere the guide consistently says "the desktop app" (lowercase, generic) or "Claude Desktop app" (01-landscape, 02-surfaces).
   → **SUGGESTED:** "Claude chat, the desktop app, and Claude Code all draw from the same 5-hour allowance."
   → Why: "Claude Desktop" reads like a fourth product name alongside Claude chat/Cowork/Code, but it isn't one — it's the same "desktop app" already established in Ch. 1–2. Matching the established term avoids implying a fifth surface exists.

**Net effect of fixes 1–3:** the guide's four "surfaces" — Claude chat, the desktop app, Claude Cowork, Claude Code — are named consistently everywhere except the index.html hero list and one diagram label in Chapter 3. Both are easy, contained fixes.

---

## index.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | "Walk away able to do" step 1 | *"...which 'surface' — web chat, the desktop app, Cowork, or Claude Code — fits what you're doing."* | *"...which 'surface' — Claude chat, the desktop app, Claude Cowork, or Claude Code — fits what you're doing."* | Terminology fix (see above, items 1–2). |
| 2 | Hero CTA | `Start with Chapter 1 →` | *(keep as-is)* | Already clear, verb-first-adjacent, matches the "Start →" nav label below it. No change needed. |
| 3 | Callout label | `New to all of this?` | *(keep as-is)* | Friendly, on-voice, scannable. Fine. |
| 4 | Chapter 3 map-card description | *"Free to Enterprise, the 5-hour and weekly limits, tokens, and why company API billing works differently."* | *(keep as-is, flagging only)* | "API" is used with zero orientation this early — a true beginner hasn't been told what it means yet. Not a UI-label fix per se (it's card body text, arguably borderline in-scope), so flagging rather than rewriting. If touched, the fix would be a 2–3 word gloss like "...and how company billing (API) works differently," but that edges toward body-copy rewriting — leave to the client's discretion. |
| 5 | Chapter 8 map-card label | `Advanced · the bridge` | *(keep as-is)* | Nice, consistent with "the bridge" language used again in 02-surfaces.html for the desktop app — intentional callback, not a conflict since context (Chapter 8 vs. desktop app) makes each usage clear. No actual collision; noting only because "the bridge" is reused across two different concepts in the guide (desktop app = bridge to your machine; Ch. 8 = bridge to Compendium). Consider whether that's deliberate; if so, no action needed. |
| 6 | Footer disclaimer | *"An independent, plain-English explainer..."* | *(keep as-is)* | Clear, appropriately hedged. Fine. |

**No other index.html microcopy issues found** — nav labels, level tags ("Beginner," "Intermediate," "Advanced · the bridge"), and the theme toggle are all clear and consistent.

---

## 01-landscape.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | Chapter subtitle | `Who makes Claude, what it's for, and how it stacks up against ChatGPT and Gemini.` | *(keep as-is)* | Clear, scannable, no jargon. Fine. |
| 2 | Section 03 heading | `How they're generally seen to differ` | `How reviewers see them differ` | Tighter (7 words → 6), and "generally seen to differ" is a slightly awkward passive construction for a heading. "Reviewers" also previews the very next line ("independent comparisons"), so the heading orients the reader faster. |
| 3 | Callout label | `The honest headline` | *(keep as-is)* | Good — vivid without breaking voice, and earns its place since the body genuinely delivers a blunt take. |
| 4 | Section 05 heading | `Don't fixate on version numbers` | *(keep as-is)* | Clear, actionable, on-voice. Fine. |
| 5 | Callout label | `Facts that move fast — as of July 2026` | *(keep as-is)* | Good pattern — consistent "as of [date]" framing used elsewhere. Fine. |
| 6 | Section 06 heading | `Next: where you actually use Claude` | *(keep as-is)* | Consistent "Next: ..." pattern, sets expectation. Fine. |
| 7 | Nav | `← Home` / `Course home` | *(keep as-is)* | Clear. |
| 8 | Nav | `Next →` / `Where you use Claude` | *(keep as-is)* | Matches Ch. 2's actual title. Good — verified consistent. |

**No jargon-orientation issues** — "large language model" is defined inline on first use (section 01), which is the right move for a true beginner.

---

## 03-plans-limits.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | Diagram label (flow step) | `Claude chat, Claude Desktop, and Claude Code all draw from the same 5-hour allowance.` | `Claude chat, the desktop app, and Claude Code all draw from the same 5-hour allowance.` | Terminology fix — see cross-page item 3 above. |
| 2 | Section 01 heading | `Five plans, one ladder` | *(keep as-is)* | Good — short, sets up the metaphor used in the body ("unlocks more than the plan below it"). Fine. |
| 3 | Tab labels | `Free / Pro / Max / Team / Enterprise` | *(keep as-is)* | Correct product names, standard tab pattern. Fine. |
| 4 | Plan panel — Free | `Anyone trying Claude for the first time.` | *(keep as-is)* | Good, human, plain. Fine. |
| 5 | Plan panel — Pro bullet | `Access to Research and Claude for Microsoft 365` | *(keep as-is, flagging)* | "Research" is capitalized as a feature name with zero gloss anywhere in this chapter or before it — a beginner can't tell if it's a proper noun (a specific Claude feature) or the common noun. Since this is a bullet inside body content, it's borderline out of scope for a tighten-only pass — flagging for the client's judgment rather than proposing a rewrite. |
| 6 | Callout label | `Verify before you decide` | *(keep as-is)* | Strong, action-oriented, consistent pattern used again in section 04. Good. |
| 7 | Pull-quote | `Each plan unlocks more than the plan below it — more usage, more surfaces, more admin controls.` | *(keep as-is)* | Restates the section-01 lede almost verbatim, which is exactly what a pull-quote should do. Fine. |
| 8 | Section 02 heading | `The 5-hour session window` | *(keep as-is)* | Clear. Fine. |
| 9 | Flow-diagram labels | `Starts / Pooled / Resets` | *(keep as-is)* | Excellent — three single-word labels, maximally scannable, each is immediately explained by the adjacent sentence. This is a model for the rest of the guide's diagram labels. |
| 10 | Sub-heading | `Weekly limits, on top of the session window` | *(keep as-is)* | Clear. Fine. |
| 11 | Tile labels | `Pro / Max (5x / 20x) / Free` | *(keep as-is)* | Fine, matches tab names. |
| 12 | Callout label | `Anthropic's own pages disagree here` | *(keep as-is)* | Good, sets up the contradiction clearly and honestly — strong trust-building label. Fine. |
| 13 | Section 03 heading | `What's actually a "token"` | *(keep as-is)* | Good — the scare-quotes on "token" signal "we're about to define this," which is the right move for a beginner. Fine. |
| 14 | Diagram caption inside `.pre` block | `"Claude reads in pieces"` | *(keep as-is)* | Clear, friendly framing for the tokenization diagram. Fine. |
| 15 | Callout label | `Practical takeaway` | *(keep as-is)* | Good, plain, does its job. Fine. |
| 16 | Section 04 heading | `Subscription vs. API — two different bills` | *(keep as-is)* | Clear parallel structure. Fine. |
| 17 | Compare-column labels | `What you're using` / `What companies use` | *(keep as-is)* | Nice "you" vs. "companies" framing that immediately tells the reader which column applies to them. Good pattern. |
| 18 | Figure caption | `API price per million tokens (input / output), as of July 2026. Sonnet 5 rises to $3 / $15 on Sep 1, 2026.` | `Price per million tokens (input / output), API rates, as of July 2026. Sonnet 5 rises to $3 / $15 on Sep 1, 2026.` | Minor tightening only if consistency with Ch. 4's near-identical caption ("Prices are per million tokens (input / output), as of July 2026...") is desired — currently the two guide's price captions are phrased slightly differently for the same chart type. Low priority; flagging for consistency, not urgency. |
| 19 | Callout label | `Verify before you quote a number` | *(keep as-is)* | Strong, specific, matches the "Verify before..." pattern from section 01. Good repeated pattern across the chapter. |
| 20 | Nav | `← Previous` / `Where you use Claude` — `Next →` / `The four models` | *(keep as-is)* | Correct chapter titles, consistent pattern. Fine. |

---

## 04-models.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | Chapter subtitle | `Fable, Opus, Sonnet, Haiku — what each is best at, and how to choose.` | *(keep as-is)* | Clear, sets expectation. Fine. |
| 2 | Section 01 heading | `Four models, one clear order` | *(keep as-is)* | Good parallel to Ch. 3's "Five plans, one ladder" — consistent heading pattern across chapters. Nice. |
| 3 | Callout label | `Correcting a common assumption — as of July 2026` | *(keep as-is)* | Strong, specific, sets up the Opus/Fable correction well. Fine. |
| 4 | Pull-quote | `Model rankings shift with every release — don't assume the "best" model is the one you remember.` | *(keep as-is)* | Good, punchy, restates the callout's point concisely. Fine. |
| 5 | Section 02 heading | `The four, side by side` | *(keep as-is)* | Clear, sets up the comparison table. Fine. |
| 6 | Table column header | `Price per Mtok (in / out)` | `Price per million tokens (in / out)` | "Mtok" is never defined before this table — the guide only spells out "Mtok" *after* the table, in the muted caption below it ("Prices are per million tokens (Mtok)..."). A true beginner hits the abbreviation in the table header before the gloss. Since table headers are load-bearing UI labels (not body prose), spelling it out here — or at minimum moving the "Mtok = million tokens" gloss above the table instead of below it — would orient before jargon, per the guide's own house style (Ch. 3 defines "token" before using it as a unit). |
| 7 | Callout label | `One nuance worth knowing` | *(keep as-is)* | Good, humble, sets up a genuinely subtle exception (chat vs. API context windows). Fine. |
| 8 | Section 03 heading | `Why the heavier models cost more` | *(keep as-is)* | Clear. Fine. |
| 9 | Chart caption | `Prices are per million tokens (input / output), as of July 2026. Sonnet 5's intro pricing rises to $3 / $15 on Sep 1, 2026.` | *(keep as-is)* | Clear, matches the pattern used for the same chart in Ch. 3 (see Ch. 3 item 18 — minor phrasing drift between the two, not urgent). |
| 10 | Section 04 heading | `Which model for your task?` | *(keep as-is)* | Clear, direct question — good heading for an interactive picker. Fine. |
| 11 | Picker prompt | `What are you trying to do? Tap one:` | `What are you trying to do?` | "Tap one:" is redundant once four clearly-clickable buttons are right below the sentence — the buttons themselves communicate "pick one." Dropping it tightens the microcopy without losing meaning. (Minor — keep if the client wants the explicit affordance hint for less experienced web users.) |
| 12 | Picker option button | `Quick everyday questions` | *(keep as-is)* | Clear, task-framed (not model-named), which is the right pattern — lets the user self-identify by task rather than needing to already know model names. Good. |
| 13 | Picker option button | `Most real work & writing` | *(keep as-is)* | Clear. Fine. |
| 14 | Picker option button | `Hard coding / deep reasoning` | *(keep as-is)* | Clear. Fine. |
| 15 | Picker option button | `The hardest, longest tasks` | *(keep as-is)* | Clear, consistent "hardest" language with the table's "Best for" column. Fine. |
| 16 | Picker empty state | `Tap a task to see a recommendation.` | *(keep as-is)* | Textbook empty-state copy — states what to do and what will happen. Good. |
| 17 | Section 05 heading | `Practical guidance` | *(keep as-is)* | Clear, plain. Fine. |
| 18 | Callout label | `Next` | *(keep as-is)* | Consistent with the "Next:" pattern used as section headings elsewhere (e.g., 01-landscape §06, 06-working-well §05) — though note it's a bare "Next" here vs. "Next: [topic]" as a full heading elsewhere. Very minor — see note below. |
| 19 | Nav | `← Previous` / `Plans, limits & billing` — `Next →` / `Talking to Claude well` | *(keep as-is)* | Correct, consistent. Fine. |

**Minor pattern note (not a fix, just an observation):** the guide alternates between "Next: [full sentence]" as an `<h2>` section heading (used in 01-landscape §06, 06-working-well §05) and a bare "Next" callout label with the forward-look folded into the paragraph (used in 04-models §05's closing callout, and 08-compendium §05's "Next step"). Both patterns work and read fine in context; flagging only in case the client wants one pattern used everywhere. Not a clarity problem as-is.

---

## 06-working-well.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | Chapter subtitle | `The habits that separate casual users from power users.` | *(keep as-is)* | Clear, motivating. Fine. |
| 2 | Section 01 heading | `The context window` | *(keep as-is)* | Clear, matches Ch. 4's "context window" mentions. Fine. |
| 3 | Callout label | `Rough sizes — as of July 2026` | *(keep as-is)* | Good, consistent "as of [date]" framing. Fine. |
| 4 | Section 02 heading | `Conversation hygiene` | *(keep as-is)* | Good — vivid, memorable metaphor that a beginner can still parse from context. Fine. |
| 5 | Flow-diagram labels | `Rule of thumb / Same task, running long / Watch for the symptom` | `Rule of thumb / Task running long / Watch for the signal` | Tightening only: "Same task, running long" (4 words) and "Watch for the symptom" both run longer than the crisp one-or-two-word labels used in the equivalent Ch. 3 flow diagram ("Starts / Pooled / Resets"). Shortening keeps the visual rhythm of the three-step flow consistent with that established diagram-label pattern elsewhere in the guide. ("Signal" also avoids repeating "symptom," a slightly clinical word choice next to the guide's otherwise plain voice.) |
| 6 | Sub-heading | `In Claude Code: /clear vs /compact` | *(keep as-is)* | Clear, correctly scoped to Claude Code (doesn't overclaim these commands exist elsewhere). Fine. |
| 7 | Table headers | `Command / What it does / Use it when` | *(keep as-is)* | Clear, scannable. Fine. |
| 8 | Section 03 heading | `Voice and dictation` | *(keep as-is)* | Clear. Fine. |
| 9 | Tile labels | `Free to try first / What built-in dictation lacks / Wispr Flow (paid, third party)` | *(keep as-is)* | Clear, honest framing (✓/✕/✓ pattern reads correctly since the middle tile is a real caveat). Fine. |
| 10 | Callout label | `Vendor claims — treat as marketing, not fact` | *(keep as-is)* | Excellent — direct, sets exactly the right skeptical frame before self-reported vendor stats. Strong label, keep. |
| 11 | Section 04 heading | `Sub-agents` | *(keep as-is)* | Clear, matches later usage. Fine. |
| 12 | Step labels | `Keeps your main chat clean / Parallelism / Specialization` | *(keep as-is, flagging one)* | "Parallelism" is a jargon word dropped with no gloss in the label itself — though to be fair, the very next sentence defines it in plain terms ("run several sub-agents at once"). Since the label is a short heading and the definition follows immediately, this is a borderline call — a beginner isn't left hanging for more than one sentence. Flagging only; could tighten to "Runs things in parallel" if the client wants the label itself to carry the meaning without relying on the follow-on sentence. |
| 13 | Sub-heading | `A concrete example` | *(keep as-is)* | Good, sets expectation for a worked example. Fine. |
| 14 | Callout label | `A nice touch` | *(keep as-is)* | Warm, on-voice, low-key aside label. Fine. |
| 15 | Pull-quote | `A sub-agent does the messy work off in its own space, then reports back just a summary.` | *(keep as-is)* | Clear, restates the section's core idea well. Fine. |
| 16 | Section 05 heading | `Next: giving Claude a memory` | *(keep as-is)* | Consistent "Next: [topic]" pattern (matches 01-landscape §06). Good. |
| 17 | Nav | `← Previous` / `Talking to Claude well` — `Next →` / `Extending Claude` | *(keep as-is)* | Correct, consistent. Fine. |

---

## 08-compendium.html

| # | Element | CURRENT | SUGGESTED | Why |
|---|---|---|---|---|
| 1 | Chapter subtitle | `You know how to use Claude. Now give it a memory.` | *(keep as-is)* | Strong — short, confident, marks the tonal shift into the "payoff" chapter well. Fine. |
| 2 | Section 01 heading | `The one problem left` | *(keep as-is)* | Good hook, plain language. Fine. |
| 3 | Section 02 heading | `The fix, in brief` | *(keep as-is)* | Clear. Fine. |
| 4 | Card tag/label | `rules` / `facts` / `knowledge` | *(keep as-is)* | Excellent — three one-word tags that map cleanly onto CLAUDE.md / MEMORY.md / wiki, and are reinforced by each card's "role" line ("how to behave" / "current state" / "everything else"). This is a model pattern for the guide's card-label style. |
| 5 | Card role labels | `how to behave` / `current state` / `everything else` | *(keep as-is)* | Same as above — tight, plain, no jargon. Fine. |
| 6 | Pull-quote | `Claude forgets between chats — that's not a limitation you fix by picking a better model, it's a gap files can fill.` | *(keep as-is)* | Strong, matches body copy in section 01 closely (appropriate for a pull-quote). Fine. |
| 7 | Section 03 heading | `Why this is the natural next step` | *(keep as-is)* | Clear. Fine. |
| 8 | Flow-diagram labels | `Ch 1–4 / Ch 5 / Ch 6` | `Ch. 1–4 / Ch. 5 / Ch. 6` | Minor punctuation-consistency nit: "Ch" without a period here, vs. "Chapter 1," "Chapter 3," etc. spelled out in full everywhere else in the guide (map cards, breadcrumbs, nav). If abbreviating, "Ch." (with period) is the more standard abbreviation; but consider spelling out "Chapters 1–4" / "Chapter 5" / "Chapter 6" instead to match the guide's own established style, since "Ch 1–4" is the only place in the whole guide that abbreviates chapter numbers this way. |
| 8b | *(same element — content note, not a copy fix)* | Labels say "Ch 5" and "Ch 6" | — | Flagging for the client's awareness only, not proposing a text change since it touches numbering logic: this diagram is inside **Chapter 8**, and the surrounding breadcrumb/nav correctly says "Chapter 8 of 8," but the diagram's own labels stop at "Ch 6" and skip straight to introducing the Compendium — worth a glance to confirm the diagram's step labels ("Ch 1–4," "Ch 5," "Ch 6") were intentionally left unrenumbered after the chapter reordering mentioned in the project's build history, since Chapter 6 in the diagram doesn't obviously connect to "Chapter 8" in the breadcrumb above it without the reader doing the math. This is a content/logic flag, not a wording suggestion — leaving the actual fix to whoever owns the chapter map. |
| 9 | Tile labels | `Without a memory system` / `With a memory system` | *(keep as-is)* | Clean, parallel, immediately scannable ✕/✓ contrast. Good. |
| 10 | Section 05 heading | `Try it` | *(keep as-is)* | Short, action-oriented, good CTA-adjacent heading. Fine. |
| 11 | Callout label | `Next step` | *(keep as-is)* | Clear. Fine. |
| 12 | Closing CTA link | `the Compendium guide` (inline text link) | *(keep as-is, flagging)* | Functionally fine, but it's an inline text link rather than a button — inconsistent with how every other "next chapter" transition in the guide is handled via the `.chapnav` Prev/Next bar. Since this is the *last* chapter and the destination is a different guide entirely (not the next numbered chapter), a distinct treatment is reasonable; just flagging that a reader skimming only for "what do I click next" may miss it since it's mid-paragraph rather than a standalone button like the nav bar below it repeats the same link a few lines later. Low priority — the nav bar redundantly offers the same link as a proper button, which mitigates this. |
| 13 | Nav | `← Previous` / `Extending Claude` — `Next →` / `The Compendium guide` | *(keep as-is)* | Clear, correctly signals this leaves the current guide for a different one. Good closing nav label — "The Compendium guide" (not just "Compendium") makes clear it's a separate resource. Fine. |
| 14 | Closing line | `That's the whole course. Thanks for reading this far — go give Claude something to remember.` | *(keep as-is)* | Warm, on-voice closing line, good sign-off CTA energy without being a literal button. Fine. |

---

## Summary of proposed changes (ranked by value)

**High value — fix these:**
1. `index.html` line 37: "web chat" → "Claude chat"; "Cowork" → "Claude Cowork" (terminology consistency, hero-adjacent copy).
2. `03-plans-limits.html` line 125 diagram label: "Claude Desktop" → "the desktop app" (terminology consistency, avoids implying a 4th/5th named surface).
3. `04-models.html` table header: `Price per Mtok (in / out)` → spell out "Mtok" (jargon appears before its gloss, which is a beginner-orientation problem in a load-bearing table header).

**Medium value — consider:**
4. `01-landscape.html` §03 heading: "How they're generally seen to differ" → "How reviewers see them differ" (tighter, previews next sentence).
5. `06-working-well.html` §02 flow labels: shorten "Same task, running long" / "Watch for the symptom" to match the crisper 1–2 word rhythm of Ch. 3's "Starts / Pooled / Resets" pattern.
6. `04-models.html` picker prompt: drop redundant "Tap one:" since the buttons self-evidently invite tapping.

**Low value / flag-only, no action needed unless client wants full polish:**
7. `08-compendium.html` flow-diagram: "Ch 1–4 / Ch 5 / Ch 6" — inconsistent abbreviation style vs. rest of guide, and worth confirming the step labels were intentionally left as-is after the chapter renumbering (content/logic flag, not a copy fix).
8. Minor price-caption phrasing drift between `03-plans-limits.html` and `04-models.html` for structurally identical charts.
9. "Research" (Pro-plan feature) and "Mtok" appear without inline glosses in a couple of spots — both are body-copy adjacent, flagged rather than rewritten per the tighten-only, no-content-rewrite constraint.

**No issues found:** CTA button copy (`Start with Chapter 1 →`, chapter nav Prev/Next, theme toggle) is already clear, verb-forward where appropriate, and consistent across all six pages. Callout labels ("Verify before you decide," "The honest headline," "Vendor claims — treat as marketing, not fact," etc.) are a genuine strength of this guide — specific, on-voice, and doing real communicative work rather than being generic ("Note," "Warning"). The "rules / facts / knowledge" three-card labeling in Chapter 8 is the single best microcopy pattern in the guide and worth treating as the house style for any future card-label work.
