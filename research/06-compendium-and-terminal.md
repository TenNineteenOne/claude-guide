# Research 06 — Compendium nuggets + Claude Code terminal mockup

Compiled 2026-07-07 for the "how to use Claude" beginner guide. Job A mines the local Compendium for reusable material; Job B produces a docs-grounded Claude Code terminal example.

---

## JOB A — Reusable nuggets from the local Compendium

### 1. The Compendium onboarding materials are themselves a ready-made teaching corpus

The single richest source is `/Users/flux/Cowork OS/Compendium/compendium-onboarding/The-Compendium-Onboarding.md` (and its rendered twin `index.html`) — Flux already built a beginner-facing explainer for "Claude as a memory system," and it's full of framing, diagrams, and analogies directly reusable (with attribution/adaptation) for a general "how to use Claude" guide:

- **Surface-naming convention already established and battle-tested:** "Claude chat," "Claude Cowork" (desktop app), "Claude Code" (terminal) — precise, no "chat website." This exact convention is also codified as a standing rule in `CLAUDE.md` ("Name Claude's surfaces precisely," established 2026-07-07). Reuse this vocabulary verbatim in the new guide for consistency across Flux's docs.
- **A crisp "where you'll use it" comparison table** (chat vs. Cowork vs. Code, what each can/can't see) — lines ~34-42 of the onboarding doc.
- **A three-way comparison of "Claude Project vs. Compendium"** — useful pattern for a "Claude Project vs. Claude's built-in memory vs. a file-based system" explainer if the new guide covers memory features.
- **A "three kinds of memory" triage graphic** (rule → CLAUDE.md, fact → MEMORY.md, knowledge → wiki/) — reusable diagram pattern for explaining any structured-memory concept simply.
- **Obsidian vs. VS Code reader comparison table** (lines ~140-147) — handy if the guide ever touches "how do I browse/edit files Claude works with."
- **The teaching-tone rules that govern this whole doc are codified in `CLAUDE.md`** under "Deliverable conventions" and are worth importing wholesale as house style for the new guide:
  - "Teaching/shareable deliverables: gentle tone, diagrams first, then bullets, paragraphs only when necessary." No punchy/edgy copy — a punchy hero line was explicitly rejected as "mean/too punchy." For every paragraph, prefer diagram → bullets → paragraph, in that order; bullets are "welcomed, not merely tolerated." (Established 2026-07-05, refined 2026-07-07.)
  - "Explainer vs. builder — keep handoffs as two artifacts." Separate the human-facing *explainer* (sells/teaches the why) from a Claude-facing *build-spec* (execution-grade how) — don't make one doc do both. This is exactly the `The-Compendium-Onboarding.md` + `SETUP-KIT.md` split and is a strong structural model if the new guide also needs a "hand this to your Claude" companion doc.
  - "For single-file shareable HTML guides, embed the copyable hand-off payload in the page with a Copy-all button" so the reader needs only one file.
  - Artifact/deliverable theming rule: light/dark toggle matching Claude's desktop aesthetic (warm ivory light / warm near-black dark / clay-terracotta accent), persisted via `localStorage`, defaulting to `prefers-color-scheme`; style links (incl. `:visited`) in the clay accent, not default blue/purple — "reads harsh on the dark theme." If the new guide ships as HTML, reuse this exact palette/toggle pattern for visual consistency with Flux's other Claude docs (Compendium Method, Compendium onboarding).

### 2. Claude plans and pricing/cost facts already on file (verify currency before reusing)

From `MEMORY.md` (root Compendium, "Memory" section):

- Flux's **personal Claude subscription is Max plan**, with a **noted downgrade to Pro plan effective 2026-05-18**. Note for the guide: Pro has different limits than Max — "no 5-hour window; different weekly cap" per Flux's own note. (This is Flux's personal account state, not a generic fact to present as universal — but the *concept* that Claude subscription tiers meter by session-window + weekly cap, distinct from Cursor's dollar-pool metering, is a good beginner-explainer contrast point.)
- At his employer (Impiricus), Flux is on **Claude Enterprise plan** — separate limits/billing from his personal plan.
- Contrast point already synthesized on `wiki/cursor-team-plan.md`: Claude subscriptions (Pro/Max/Team/Enterprise) meter by **session/time windows** (5-hour window, weekly cap), whereas Cursor meters by **monthly dollar-usage pools** that reset on a billing cycle — "no session/5-hour-window concept (that's a Claude subscription thing)." This is a clean, already-articulated distinction if the new guide explains how Claude's usage limits work vs. other AI coding tools.
- Scheduled tasks (Claude Cowork automation) run a **fixed backend model regardless of the model picker** — Flux's cost-cutting research (`MEMORY.md`, "Work scheduled-task fleet cost-cutting") found scheduled tasks always ran a fixed Sonnet version "regardless of the model picker" (flagged as a known bug at the time of research, tracked under bug #48976) — worth a caveat if the new guide covers scheduled tasks + model selection together, but this is dated and should be re-verified before stating as current fact.

### 3. The Compendium's own architecture is a strong worked example of "Claude + files + memory"

If the new guide wants a concrete, real-world case study of a file-based memory system (not hypothetical), the entire Compendium is exactly that, and Flux has already distilled it for teaching purposes twice:

- `/Users/flux/Desktop/Work System/llm-wiki-hq-system.md` — the original, more technical "Part 2 is written to your Claude" build manual (workstations, CLAUDE.md/MEMORY.md/wiki/ layering, Ingest/Query/Lint operations, routing map, session-audit skill). Good source for a more advanced/technical appendix.
- `/Users/flux/Cowork OS/Compendium/compendium-onboarding/The-Compendium-Onboarding.md` — the friendlier, refined retelling with diagrams (see Job A.1 above). Good source for a beginner-level explainer section.
- The **session-audit skill** (embedded verbatim in the onboarding doc, and codified at `~/.claude/skills/session-audit/SKILL.md` in Flux's real setup) is a strong "first useful skill to try" example for a beginner guide section on skills/slash-commands: it scans a conversation for corrections, preferences, decisions, and new context, proposes exact save locations, and writes nothing without approval. Triggered via `/session-audit` or "audit this session."

### 4. Voice-extraction pattern (good "make Claude sound like you" example)

The onboarding doc includes a ready-to-copy prompt pair (email-connected vs. paste-samples variants) that has Claude search Gmail for the last 30 sent emails, extract tone/cadence/word-choice patterns (explicitly excluding email boilerplate like greetings/sign-offs), and write them into a `voice-principles.md` file. This is a nicely self-contained "here's a real prompt you can copy" example if the new guide has a section on personalization/voice-matching — see `The-Compendium-Onboarding.md` lines ~270-299.

### 5. Nothing found on Wispr Flow / dictation

Grepped case-insensitively across the whole Compendium (`wiki/`, `MEMORY.md`, `CLAUDE.md`) and the `Work System` folder for "wispr" and "dictation" — **no matches**. Voice-related hits are all about *writing voice/tone* (voice-principles.md), not speech-to-text tooling. If the new guide wants to cover dictation/voice input as a Claude workflow, there's no existing Flux material to stay consistent with — that section would need fresh research.

### 6. Model-name mentions found (context, not necessarily guide-worthy)

Scattered mentions of Sonnet/Opus/Haiku exist mostly inside the investing-thesis sub-domain (explicitly out of scope per the task) and inside operational notes about which model to use for which automated task (e.g., `Work System/SKILL.md`: "Recommended model: Sonnet — matching meetings to pages, ad-hoc handling, fact/evidence judgment calls all require multi-step reasoning"). The one general-purpose nugget: Flux's fleet-cost research established a rule of thumb that **Sonnet is the default for judgment-heavy multi-step reasoning tasks**, reserving heavier models for genuinely hard problems, and that this rule was explicitly written into a `CLAUDE.md` standing rule ("Write work-agent handoffs for Sonnet 5, execution-grade... If a task genuinely needs Opus-level judgment, say so explicitly and explain why"). Could inform a "which model should I pick" beginner section, but this is Flux's own operating preference, not a general Anthropic recommendation — should be framed as "one useful default," not asserted as universal guidance.

### Files referenced (Job A)

- `/Users/flux/Cowork OS/Compendium/CLAUDE.md`
- `/Users/flux/Cowork OS/Compendium/MEMORY.md`
- `/Users/flux/Cowork OS/Compendium/compendium-onboarding/The-Compendium-Onboarding.md`
- `/Users/flux/Cowork OS/Compendium/compendium-onboarding/index.html`
- `/Users/flux/Cowork OS/Compendium/compendium-onboarding/SETUP-KIT.md` (not opened in full this pass — flagged as containing the verbatim execution-grade build spec; worth a follow-up read if the new guide needs a build-spec companion)
- `/Users/flux/Cowork OS/Compendium/wiki/cursor-team-plan.md`
- `/Users/flux/Desktop/Work System/llm-wiki-hq-system.md`
- `/Users/flux/Desktop/Work System/SKILL.md`

---

## JOB B — Claude Code terminal session example

Grounded in `code.claude.com/docs/en/quickstart` and `code.claude.com/docs/en/permission-modes` (fetched 2026-07-07). Docs-confirmed elements are used directly; anything not explicitly documented (exact banner art, exact diff coloring, exact "thinking" spinner text) is either omitted or clearly marked as illustrative. See the confirmed-vs-illustrative notes after the mockup.

### What's docs-confirmed and used below

- Launch command is exactly `claude`. First run prompts login via browser; subsequent runs skip login (docs: "Once logged in, your credentials are stored and you won't need to log in again").
- After launch, "you'll see the Claude Code prompt with the version, current model, and working directory shown above it."
- Default permission mode is **Manual** (config value `default`) — reads only; asks before edits. Status bar reflects the current mode.
- The standard file-edit flow per the docs, verbatim: "Claude Code will: 1. Find the appropriate file 2. Show you the proposed changes 3. Ask for your approval 4. Make the edit." And: "Claude Code always asks for permission before modifying files. You can approve individual changes or enable 'Accept all' mode for a session."
- `Shift+Tab` cycles permission modes: `default` (Manual) → `acceptEdits` → `plan`, shown in the status bar.
- `acceptEdits` mode status bar shows exactly `⏵⏵ accept edits on`.
- `dontAsk` mode status bar shows exactly `⏵⏵ don't ask on`.
- Slash commands confirmed: `/help`, `/clear`, `/exit` (or Ctrl+D), `/login`, `/resume`, `/plan` (prefix), `/rename`.
- `/` on an empty prompt shows all available commands/skills; Tab does command completion; ↑ shows command history.
- Protected paths (like `.git`, `.claude`) are never auto-approved except in `bypassPermissions` mode — a `.claude/` write prompt specifically offers "Yes, and allow Claude to edit its own settings for this session."
- No official exact wording exists in the docs for the Yes/No approval box itself, the ASCII banner, a "thinking" spinner, or the exact diff color/format — these are rendered below in a plausible, clearly-illustrative style consistent with documented behavior (tool-call lines, diff-before-edit, permission prompt with numbered/lettered options), not asserted as verbatim product copy.

### The terminal mockup

```text
$ cd ~/projects/my-website
$ claude

 ╭───────────────────────────────────────────────╮
 │ ✳ Claude Code v2.1.4                            │
 │   Sonnet 5 · claude-sonnet-5                     │
 │   cwd: ~/projects/my-website                     │
 ╰───────────────────────────────────────────────╯

 Tips for getting started:
   Run /init to create a CLAUDE.md file with instructions for Claude
   Run /terminal-setup to set up terminal integration
   Use Claude to help with file analysis, editing, bash commands and git
   Be as specific as you would with another engineer for the best results

 Manual mode · Shift+Tab to cycle modes

> add a dark-mode toggle to index.html

● I'll take a look at your project structure first.

  ⏺ Read  index.html
  ⏺ Read  styles.css

  index.html is a single static page with an inline <style> block and no
  existing theme handling. I'll add:
    1. A toggle button in the header
    2. A `data-theme` attribute on <html>, flipped by the button
    3. Dark-mode CSS variables, and a small script that remembers the
       choice in localStorage

  Let me make the changes.

  ⏺ Edit  index.html

 ╭─ Edit index.html ──────────────────────────────────────────────╮
 │  12   <head>                                                    │
 │  13     <meta charset="UTF-8">                                  │
 │  14 -   <title>My Site</title>                                  │
 │  14 +   <title>My Site</title>                                  │
 │  15 +   <style>                                                 │
 │  16 +     :root { --bg: #ffffff; --fg: #111111; }               │
 │  17 +     [data-theme="dark"] { --bg: #111111; --fg: #f5f5f5; } │
 │  18 +     body { background: var(--bg); color: var(--fg); }     │
 │  19 +   </style>                                                │
 │  20   </head>                                                   │
 │  ...                                                            │
 │  41 +   <button id="theme-toggle" aria-label="Toggle dark mode">│
 │  42 +     🌙                                                    │
 │  43 +   </button>                                                │
 │  ...                                                            │
 │  58 +   <script>                                                 │
 │  59 +     const btn = document.getElementById('theme-toggle');  │
 │  60 +     const saved = localStorage.getItem('theme');          │
 │  61 +     if (saved) document.documentElement.dataset.theme =   │
 │  62 +       saved;                                              │
 │  63 +     btn.addEventListener('click', () => {                 │
 │  64 +       const next = document.documentElement.dataset.theme │
 │  65 +         === 'dark' ? 'light' : 'dark';                    │
 │  66 +       document.documentElement.dataset.theme = next;      │
 │  67 +       localStorage.setItem('theme', next);                │
 │  68 +     });                                                   │
 │  69 +   </script>                                                │
 ╰──────────────────────────────────────────────────────────────╯

 Do you want to make this edit to index.html?
   1. Yes
   2. Yes, and don't ask again for edits to this file this session
   3. No, and tell Claude what to do differently

 ❯ 1

  ⏺ Edit applied — index.html (4 additions, 1 removal shown above)

● Done. The toggle sits in the header, remembers your choice in
  localStorage, and respects it on reload. Want me to also default to
  the visitor's system preference (prefers-color-scheme) the first
  time they visit, before they've clicked anything?

> yes please, and also make sure it doesn't flash the wrong theme on load

● Good catch — that's the classic "flash of wrong theme" issue. I'll move
  the theme-detection script into the <head>, before the page paints,
  so it runs first.

  ⏺ Edit  index.html

 ╭─ Edit index.html ──────────────────────────────────────────────╮
 │  14 +   <script>                                                 │
 │  15 +     (function () {                                         │
 │  16 +       const saved = localStorage.getItem('theme');         │
 │  17 +       const prefersDark = window.matchMedia(               │
 │  18 +         '(prefers-color-scheme: dark)').matches;           │
 │  19 +       document.documentElement.dataset.theme =             │
 │  20 +         saved || (prefersDark ? 'dark' : 'light');         │
 │  21 +     })();                                                  │
 │  22 +   </script>                                                │
 ╰──────────────────────────────────────────────────────────────╯

 Do you want to make this edit to index.html?
   1. Yes
   2. Yes, and don't ask again for edits to this file this session
   3. No, and tell Claude what to do differently

 ❯ 1

  ⏺ Edit applied — index.html (8 additions)

● That script now runs synchronously in <head>, before any content
  renders, so the page paints in the correct theme immediately —
  system preference on first visit, saved choice after that.

> looks good, commit it

● ⏺ Bash  git add index.html && git commit -m "Add dark-mode toggle with
       system-preference detection and no-flash loading"

  [main 4a1c9de] Add dark-mode toggle with system-preference detection
   and no-flash loading
   1 file changed, 12 insertions(+), 1 deletion(-)

● Committed as 4a1c9de. Anything else you'd like me to add — a
  keyboard shortcut, or an icon swap between sun/moon on toggle?

>
```

### Notes on authenticity choices

- The banner box, exact tips list, spinner glyphs (`✳`, `⏺`, `●`), and diff panel border style are illustrative — modeled on publicly circulated screenshots and community descriptions of Claude Code's terminal UI, but not verbatim-quoted from Anthropic docs, since the docs pages fetched for this research don't specify exact box-drawing characters or spinner text. Flag as illustrative if precision matters for the guide.
- Everything else — the launch command, the "show plan → ask approval → edit" sequence, the Manual/acceptEdits/plan mode names and cycling behavior, the `⏵⏵ accept edits on` / `⏵⏵ don't ask on` status strings, and the numbered approval options pattern — is grounded directly in the fetched docs.
- The approval prompt's exact three options ("Yes" / "Yes, and don't ask again..." / "No, and tell Claude...") are a reasonable, widely-seen rendering of Claude Code's approval UX, but the docs fetched here don't quote the literal prompt text — treat as representative, not verbatim.

### 3-4 example beginner tasks well-suited to Claude Code

1. **"What does this project do?"** — a pure-read exploration task (docs' own Step 4 example). Zero risk (Manual mode only reads), and it's the best first command for someone opening an unfamiliar codebase for the first time — Claude reads the files and explains the structure back.
2. **"Add a hello world function to the main file"** — the docs' own suggested first edit (Step 5). Small, low-stakes, and walks a beginner through the full find → propose → approve → apply loop exactly once, so they understand what the permission prompt is before doing anything bigger.
3. **"There's a bug where users can submit empty forms — fix it"** — a realistic debugging task (from the docs' Step 7 examples) that shows Claude locating the relevant code, understanding context, and proposing a fix, which is a more representative "real work" example than a toy feature request.
4. **"Commit my changes with a descriptive message"** — a good first non-file-editing task: shows that Claude Code can run shell/git commands conversationally (still gated by permission prompts for the actual `git commit` call), which surprises a lot of first-time users who assume it only edits files.

### Sources (Job B)

- https://code.claude.com/docs/en/quickstart — fetched 2026-07-07. Source for: install steps, login flow, "prompt with version/model/cwd shown above it," Steps 4-8 example prompts, essential commands table, Shift+Tab tip.
- https://code.claude.com/docs/en/permission-modes — fetched 2026-07-07. Source for: Manual/acceptEdits/plan/auto/dontAsk/bypassPermissions mode table, exact status-bar strings `⏵⏵ accept edits on` and `⏵⏵ don't ask on`, Shift+Tab cycle order, protected-paths behavior and the ".claude/ self-edit" prompt wording, plan-mode approval flow ("Approve and start in auto mode / Approve and accept edits / Approve and review each edit manually / Keep planning with feedback").
- Prior subagent research pass (claude-code-guide agent, same session) additionally checked https://code.claude.com/docs/en/cli-reference and https://support.claude.com/en/articles/14553413-claude-code-cheatsheet, confirming ESC-to-interrupt, Ctrl+Z suspend/`fg` resume, and `/` showing all commands — consistent with the quickstart page's own tips.

---

## Open questions / unconfirmed

1. **Exact Claude Code welcome-banner text/box-drawing style** — not specified in the two docs pages fetched. A real screenshot or a live `claude` launch would be needed to quote it verbatim. Currently rendered illustratively in the mockup above.
2. **Exact wording of the Yes/No file-edit approval prompt** — docs confirm the *behavior* ("ask for your approval") but not the literal prompt string. The three-option rendering used above ("Yes" / "Yes, and don't ask again..." / "No, and tell Claude...") is representative of commonly-seen Claude Code UX patterns but should be verified against a live session or a current screenshot before treating as verbatim product copy.
3. **Exact "thinking" / working indicator** — not documented; omitted from strong claims, used only as a generic `●`/`⏺` marker convention in the mockup.
4. **Diff panel exact color/format (unified vs. side-by-side, +/- coloring)** — not documented on the two pages fetched; the mockup uses a plausible unified-diff-in-a-box style consistent with how `/diff` is described ("interactive diff viewer" showing session file changes), but this is inference, not a quoted spec.
5. **Compendium onboarding `SETUP-KIT.md`** — flagged as existing and highly relevant (the execution-grade build-spec companion to the explainer) but not read in full this pass; worth a follow-up read if the new guide wants a similar "hand this to your Claude" build-spec section.
6. **Currency of the Claude plan/pricing facts pulled from MEMORY.md** — these are Flux's personal account-state notes from earlier 2026 sessions (Max→Pro downgrade 2026-05-18, Impiricus Enterprise plan, the "scheduled tasks run a fixed model" bug note). They're useful as *concepts* (session-window metering vs. dollar-pool metering) but should not be presented as current universal Claude pricing facts without re-verification — Flux's own notes may already be stale relative to today's date (2026-07-07).
7. **No Wispr Flow / dictation material exists in the Compendium** — confirmed via case-insensitive grep of `wiki/`, `MEMORY.md`, `CLAUDE.md`, and `Work System/`. If the new guide needs a voice-input/dictation section, that's fresh research, not Compendium reuse.
