# Claude Models — Research Notes (as of July 2026)

Researched from official Anthropic/Claude sources (docs.claude.com → now platform.claude.com/docs, anthropic.com/news, claude.com). Today's date for this research: **July 7, 2026**.

**Important correction to initial brief:** the task assumed Opus is Anthropic's most capable model. As of July 2026 that is no longer true. **Claude Fable 5 is Anthropic's most capable widely-released model** — it sits in a new, higher tier ("Mythos-class") above Opus. Opus 4.8 is now the second tier ("for complex agentic coding and enterprise work"). This is confirmed directly on the official model comparison table (platform.claude.com/docs/en/about-claude/models/overview): *"If you're unsure which model to use, start with Claude Opus 4.8 for complex agentic coding and enterprise work. For workloads that need the highest available capability, use Claude Fable 5."*

---

## 1. What each model is for

### Claude Fable 5 (`claude-fable-5`)
- **Official one-line description (models comparison table):** "Next-generation intelligence for long-running agents."
- **Positioning:** Anthropic's most capable widely-released model, as of its June 9, 2026 launch. It is part of a new capability tier Anthropic calls "Mythos-class" — a tier above Opus. Anthropic states its capabilities "exceed those of any model we've ever made generally available" and it is "state-of-the-art on nearly all tested benchmarks of AI capability."
- **Name origin (confirmed):** "Fable is from the Latin *fabula*, 'that which is told,' akin to the Greek *mythos*." The name is **not** a specific signal that it's a "creative writing" model — it is the safety-filtered general-release version of the same underlying model as Claude Mythos 5 (the restricted, safeguards-lifted version used for cyberdefense/bio research under Project Glasswing). The two share the same underlying model; the difference is which safety classifiers are active.
- **Best for (beginner-friendly examples):**
  - Very long, complex, multi-step autonomous work (e.g., a full day of autonomous coding/migration work)
  - The hardest reasoning/analysis tasks — complex spreadsheets, dense financial documents, legal redlining, frontier physics/science research
  - Vision-heavy tasks (reading charts/diagrams, rebuilding an app from screenshots)
  - Long-context work that must stay coherent across millions of tokens
  - Note: some cybersecurity, biology/chemistry, and "distillation"-flagged queries on Fable 5 are automatically routed to Opus 4.8 by safety classifiers (Anthropic says this affects <5% of sessions).
- **Caveat:** Access has been unstable — it was pulled June 12, 2026 ("access unavailable") and redeployed July 1, 2026. As of this research (July 7, 2026) it is available again. A beginner guide should flag that Fable 5's availability was not fully continuous in its first month.
- **Availability nuance:** On subscription plans (Pro/Max/Team/seat-based Enterprise) it was included free only June 9–22, 2026; after that it requires usage credits until Anthropic restores it as a standard included model (timeline not fixed as of this research).

### Claude Opus 4.8 (`claude-opus-4-8`)
- **Official one-line description:** "For complex agentic coding and enterprise work."
- **Positioning:** Second-highest tier below Fable 5/Mythos-class. Launched May 28, 2026 as an upgrade to Opus 4.7, "same price," described as "a modest but tangible improvement on its predecessor."
- **Best for (beginner-friendly examples):**
  - Complex agentic coding tasks, large codebase migrations ("dynamic workflows" feature runs hundreds of parallel subagents in Claude Code)
  - Enterprise/professional knowledge work needing high reliability and judgment (legal analysis, financial document review, investment research)
  - Long-running autonomous agent tasks where consistency over many steps matters
  - Notably strong on honesty/self-correction — Anthropic reports it's "around four times less likely than its predecessor to allow flaws in code it has written to pass unremarked"
  - Also: the model Anthropic explicitly recommends for cybersecurity work needing reduced guardrails (Fable 5's cyber safeguards are stricter)
- **Key feature:** "Fast mode" (research preview) — runs at ~2.5x speed for a premium price ($10/$50 per MTok vs standard $5/$25).

### Claude Sonnet 5 (`claude-sonnet-5`)
- **Official one-line description:** "The best combination of speed and intelligence."
- **Positioning:** The balanced, default workhorse. Launched June 30, 2026. Anthropic's framing: "its performance is close to that of Opus 4.8, but at lower prices" — explicitly built to narrow the Opus/Sonnet capability gap while staying cheap and fast. Default model for Free and Pro plans.
- **Best for (beginner-friendly examples):**
  - Everyday coding, debugging, and multi-step software work (writes tests, implements fixes, verifies its own work unprompted per early-tester quotes)
  - General agentic tasks — browsing, tool use, multi-step office/business workflows (e.g., "update Salesforce, then send an announcement")
  - Legal research/analysis, financial workflows, customer support agents at scale
  - The default choice for most day-to-day work when you don't have a specific reason to reach for Opus or Fable
- **Important tokenizer/pricing note:** Sonnet 5 uses a new tokenizer producing ~30% more tokens for the same text than Sonnet 4.6's older tokenizer, and introductory pricing is calibrated to be "roughly cost-neutral" versus Sonnet 4.6 despite the lower headline per-token price.

### Claude Haiku 4.5 (`claude-haiku-4-5`, API ID `claude-haiku-4-5-20251001`)
- **Official one-line description:** "The fastest model with near-frontier intelligence."
- **Positioning:** Smallest/fastest/cheapest. Launched October 15, 2025 (the oldest of the four models — meaningfully predates the other three). Anthropic's framing: "What was recently at the frontier is now cheaper and faster" — it matches Claude Sonnet 4's (a mid-2025 model) coding performance at roughly a third of the cost and more than double the speed, and even surpasses Sonnet 4 on some tasks like computer use.
- **Best for (beginner-friendly examples):**
  - Real-time, latency-sensitive tasks: chat assistants, customer service agents, pair programming
  - High-volume tasks where cost per call matters (e.g., processing thousands of support tickets)
  - Subagent orchestration — a stronger model (e.g., Sonnet 5) plans and breaks a task down, then dispatches many parallel Haiku 4.5 instances to execute subtasks cheaply
  - Simple, well-scoped tasks: classification, quick lookups, straightforward Q&A
- **Only model of the four with "extended thinking" (manual, budget_tokens-based) rather than adaptive thinking** — see section 3.
- **Note:** knowledge cutoff is notably older than the other three (Feb 2025 reliable / Jul 2025 training data cutoff, vs Jan 2026 for the other three) — worth flagging to a beginner if they need current-events knowledge.

---

## 2. Cost / speed / capability trade-offs

### Official per-token API pricing (as of July 2026, from platform.claude.com/docs/en/about-claude/pricing)

| Model | Input | Output | Notes |
|---|---|---|---|
| Claude Fable 5 | $10 / MTok | $50 / MTok | Same for Claude Mythos 5 (limited access) |
| Claude Opus 4.8 | $5 / MTok | $25 / MTok | Unchanged from Opus 4.7 |
| Claude Sonnet 5 | **$2 / MTok** (intro, through Aug 31 2026) → **$3 / MTok** (from Sep 1 2026) | **$10 / MTok** (intro) → **$15 / MTok** (standard) | Intro pricing framed as "roughly cost-neutral" due to new tokenizer producing ~30% more tokens for same text |
| Claude Haiku 4.5 | $1 / MTok | $5 / MTok | Cheapest of the four |

MTok = per million tokens. All four models get **50% off both input/output on the Batch API**, and **prompt caching** can cut costs further (cache reads cost only 10% of base input price).

**Relative cost ratios (input tokens, at Sonnet 5's post-introductory price):** Haiku ($1) : Sonnet ($3) : Opus ($5) : Fable ($10) — roughly 1 : 3 : 5 : 10. Output tokens follow the same ~1:3:5:10 ratio ($5 : $15 : $25 : $50).

### Relative speed (qualitative, from the official comparison table)
"Comparative latency" column, official ranking from fastest to slowest:
1. **Haiku 4.5** — Fastest
2. **Sonnet 5** — Fast
3. **Opus 4.8** — Moderate
4. **Fable 5** — Slower

Concretely: Haiku 4.5 runs "up to 4–5 times faster than Claude Sonnet 4.5" per Anthropic's Haiku launch post, and matches/beats Sonnet 4's coding performance at roughly one-third the cost.

### How choosing a heavier model burns through usage/tokens faster
- On subscription plans (Pro/Max/Team), usage limits are shared/metered across models — a single Opus or Fable request consumes far more of a rate-limit "budget" than the same request on Haiku, because (a) the per-token price is higher and (b) heavier models tend to generate more output/thinking tokens for the same task.
- The **effort** parameter (see section 3) compounds this: the same model at `xhigh` or `max` effort can use dramatically more tokens than at `low` or `medium` for an identical prompt — so both "which model" and "how much effort" independently drive cost.
- Anthropic explicitly frames the trade-off as a 2D choice: pick the right model, *then* tune effort within that model, rather than reflexively reaching for the biggest model for every task. Their own cost-optimization guidance: "Choose Haiku for simple tasks, Sonnet for most production workloads, and Opus for the most complex reasoning."
- Rate limits were raised across Chat/Cowork/Claude Code/Platform specifically "to accommodate the higher token usage of higher effort levels" — an implicit admission that effort/model choice is the main lever users pull that eats into limits.

---

## 3. "Effort" / extended thinking — how it works

Two related-but-distinct mechanisms are in play across the four models. Source: platform.claude.com/docs/en/build-with-claude/effort and /adaptive-thinking.

### The `effort` parameter (all four current models support it)
- A single dial that controls **how many tokens Claude spends on a response** — not just "thinking" tokens, but *all* tokens: text explanations, tool calls/arguments, and extended thinking together.
- **Levels, low to high:** `low` → `medium` → `high` (default on all four) → `xhigh` (Fable 5, Mythos 5, Opus 4.8, Opus 4.7, Sonnet 5 only) → `max`.
- Setting `effort` to `"high"` is identical to not setting it at all — `high` is the API default for Fable 5, Opus 4.8, and Sonnet 5 across the Claude API, Claude Code, and claude.ai.
- **More effort = more tokens = slower and more expensive**, in exchange for more thorough reasoning, more tool calls, more comprehensive explanations, and generally higher-quality output. Lower effort = fewer tool calls, terser answers, faster/cheaper, with some capability reduction.
- **When it's worth paying for more effort:** Anthropic's own guidance is task-dependent, not blanket "always use max":
  - `low` — simple/high-volume tasks, subagents, quick lookups, latency-sensitive chat
  - `medium` — balanced default for many production/agentic workflows
  - `high` (default) — complex reasoning, difficult coding, most agentic tasks — "quality matters more than speed or cost"
  - `xhigh` — long-running agentic/coding work (30+ minutes, million-token budgets), hardest coding/agentic problems
  - `max` — reserved for "genuinely frontier problems"; Anthropic warns that on most workloads `max` "adds significant cost for relatively small quality gains" and can even cause *overthinking* on structured-output tasks
- Claude Code's "ultracode" mode is **not a separate effort level** — it's `xhigh` effort combined with standing permission to launch multi-agent subagent workflows.

### Extended thinking vs. adaptive thinking (this is where the four models diverge)
- **Haiku 4.5** is the only one of the four using classic **manual extended thinking** (`thinking: {type: "enabled", budget_tokens: N}`) — you set an explicit token budget for its reasoning step, and effort works alongside that budget.
- **Fable 5, Mythos 5, Opus 4.8, and Sonnet 5** all use **adaptive thinking** — thinking is on by default (or, for Fable 5/Mythos 5, "always on" and cannot be disabled), and the model itself decides when and how deeply to think, with `effort` as the main lever controlling depth rather than a manual token budget. At `high`/`xhigh`/`max` effort these models "almost always think deeply"; at lower effort they may skip thinking entirely for simple problems.
- Sonnet 5 does support explicitly turning thinking off (`thinking: {type: "disabled"}`), unlike Fable 5/Mythos 5 where disabling thinking is rejected outright.
- Manual `budget_tokens`-style thinking is deprecated on the newer models (Opus 4.6/4.7, Sonnet 4.6) in favor of the effort + adaptive thinking combination — it's being phased out.

**Beginner-friendly summary:** more "thinking"/effort is like giving the model more time to plan before answering. It costs more tokens (which costs more money and takes longer) but produces more careful, reliable answers — worth it for hard, high-stakes, or long-running tasks; wasteful for a quick question or a huge batch of simple, repetitive tasks.

---

## 4. Anthropic's cost-vs-performance framing (for a designer to recreate as an original diagram)

Anthropic does **not** publish one single unified 4-model scatter chart with all of Fable/Opus/Sonnet/Haiku cost-vs-capability positioned together on the same axes. Instead, the clearest official cost-performance visualization is in the **Claude Sonnet 5 launch post** (anthropic.com/news/claude-sonnet-5), which shows two line charts:

### Shape and axes (described in words, no image needed)
- **Chart type:** cost-performance curve (line chart, not a scatter plot of discrete points) — X and Y axes.
- **X-axis:** cost/token spend (implicitly increasing effort level → increasing token spend → increasing $ cost per task)
- **Y-axis:** capability/benchmark score (on two specific evaluations: **BrowseComp**, an agentic search benchmark, and **OSWorld-Verified**, a computer-use benchmark)
- **Three lines plotted:**
  1. **Sonnet 4.6** (gray line) — the previous-generation Sonnet, plotted across its effort levels. Described as falling "well short of Opus 4.8" — i.e., a lower, flatter curve that plateaus below the other two.
  2. **Sonnet 5** (orange line) — plotted across its effort levels (low → medium → high → xhigh). Described as "a strict improvement over Sonnet 4.6" and covering "a much wider range of cost-performance options than Opus 4.8" — i.e., a longer curve spanning from cheap/lower-capability up through expensive/high-capability, with the high-effort end "in some cases matching Opus 4.8's capability levels."
  3. **Opus 4.8** (yellow line) — shown "for reference," priced higher ($5/$25 per MTok vs Sonnet 5's $3/$15 standard). Occupies a narrower band, generally higher/to-the-right (more expensive) but topping out at a high capability ceiling that Sonnet 5 only reaches at its own highest effort setting.
- **Key visual takeaway Anthropic wants readers to draw:** Sonnet 5's curve is long and stretches from a cheap/low-capability corner up to a point that overlaps with where Opus 4.8's (shorter, pricier) curve sits — i.e., "between Sonnet 5 and Opus 4.8, users can adjust the effort level to find the right balance of cost and performance," and Sonnet 5 now gives you *most* of Opus's ceiling at *less* of Opus's price, if you're willing to pay for higher effort within Sonnet.
- **Labeling detail:** the chart explicitly marks "xhigh = extra high effort level" as a callout on the highest point of each curve.

### For a designer building an ORIGINAL version of this concept
A clean recreation would be a 2D line/scatter chart:
- X-axis: "Cost per task (tokens spent)" — low to high, driven by effort level
- Y-axis: "Capability / benchmark score" — low to high
- 3–4 curves, one per model (Haiku, Sonnet, Opus, Fable), each curve tracing that model's own effort-level range (low/medium/high/xhigh/max where supported)
- Expectation based on official pricing/positioning: Haiku's curve would sit lowest and cheapest/shortest; Sonnet's curve would be the longest, spanning from near-Haiku cost up to near-Opus capability; Opus's curve shorter but higher and further right (pricier); Fable's curve highest and furthest right (most expensive, highest ceiling), an new tier above the other three.
- This overall multi-curve "family of overlapping cost-performance frontiers, each stretched by effort level" is the core visual idea Anthropic uses — not a single dot-per-model scatter. It's worth telling the designer explicitly: don't draw four static dots: draw four curves/ranges, because effort level is the second dimension within each model.

No separate all-four-models scatter chart was found on the Fable 5 or Opus 4.8 launch posts; Fable 5's post instead shows a benchmark **table** (not describable as a chart shape) comparing Fable 5/Mythos 5 against "other leading models" on named benchmarks, and separate bar/line charts specific to safety/alignment (misaligned-behavior rates) and cyber-safeguard evaluation — those are not cost-vs-capability charts and are out of scope for this deliverable.

---

## 5. Which model for which task — quick mapping

| Beginner's task | Recommended model | Why |
|---|---|---|
| "Explain this concept to me" / casual chat | Haiku 4.5 or Sonnet 5 | Fast, cheap, sufficient capability |
| High-volume customer support / ticket triage | Haiku 4.5 | Cheapest, fastest, designed for real-time high-volume |
| Everyday coding, debugging a script | Sonnet 5 | Default workhorse, strong agentic coding at moderate cost |
| Multi-step business workflow (update a CRM, send an email) | Sonnet 5 | Demonstrated end-to-end agentic task completion |
| Large, complex codebase migration | Opus 4.8 (or Fable 5 if available/warranted) | Opus 4.8 built for "complex agentic coding and enterprise work"; dynamic workflows feature |
| Legal/financial document analysis at high stakes | Opus 4.8 | Strong honesty/judgment gains, enterprise-grade reliability |
| The hardest, longest-running, most complex reasoning or research task | Fable 5 | "Highest available capability" per Anthropic's own guidance — but confirm current availability first, it has had access interruptions |
| Orchestrating many parallel subagents | Sonnet 5 or Opus 4.8 as the "planner," Haiku 4.5 as the cheap parallel "workers" | Anthropic explicitly describes this pattern in the Haiku 4.5 launch post |
| Cybersecurity work needing fewer guardrails | Opus 4.8 | Anthropic explicitly recommends Opus 4.8 over Sonnet 5 for this; Fable 5 has the strictest cyber classifiers of the general-release models |

---

## Sources

- [Models overview — Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/models/overview) (primary source for the 4-model comparison table, pricing summary, effort defaults)
- [Pricing — Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/pricing) (authoritative per-token pricing, batch pricing, cache pricing for all models)
- [Effort — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/effort) (effort levels, per-model guidance, effort + thinking interaction)
- [Introducing Claude Fable 5 and Claude Mythos 5 — Anthropic News](https://www.anthropic.com/news/claude-fable-5-mythos-5) (Jun 9, 2026 — capability claims, name etymology, pricing, safeguards, availability history)
- [Introducing Claude Opus 4.8 — Anthropic News](https://www.anthropic.com/news/claude-opus-4-8) (May 28, 2026 — positioning, effort defaults, fast mode, honesty improvements)
- [Introducing Claude Sonnet 5 — Anthropic News](https://www.anthropic.com/news/claude-sonnet-5) (Jun 30, 2026 — positioning, pricing, cost-performance charts, tokenizer note)
- [Introducing Claude Haiku 4.5 — Anthropic News](https://www.anthropic.com/news/claude-haiku-4-5) (Oct 15, 2025 — positioning, speed/cost claims, benchmarks, subagent orchestration pattern)
- Secondary confirmation on Fable 5 relaunch timeline: search results referencing [Redeploying Claude Fable 5 — Anthropic News](https://www.anthropic.com/news/redeploying-fable-5) and [MacRumors coverage of the Jul 1 2026 relaunch](https://www.macrumors.com/2026/07/01/anthropic-fable-5-relaunch/) (not independently fetched in full; flagged as secondary in Open Questions)

---

## Open questions / unconfirmed

1. **Claude Fable 5's current live availability as of July 7, 2026 (today) was not independently re-verified after the July 1, 2026 redeployment announcement.** The Jun 9 launch post's timeline (free through Jun 22, then credits-gated) predates the Jun 12 suspension and Jul 1 redeployment, so the *current* subscription-plan access terms (free vs. credits-gated) were not confirmed live — only that it was "redeployed" Jul 1. Recommend a follow-up check of anthropic.com/news/redeploying-fable-5 before publishing if exact current-day access terms matter to the guide.
2. **Whether "Fable" has any additional creative-writing-specific positioning was explicitly checked and ruled out** — Anthropic's own description is "next-generation intelligence for long-running agents," and the name is confirmed (via footnote in the launch post) to derive from Latin *fabula* ("that which is told"), paired conceptually with "Mythos," not from any creative-writing specialization. Do not present Fable 5 as a "writing model" in the guide — that assumption in the original brief is not supported by sources.
3. **No single official chart shows all four current models (Fable, Opus, Sonnet, Haiku) plotted together on one cost-vs-capability scatter/curve.** The cost-performance curve chart described in Section 4 is specific to the Sonnet 5 launch post and only plots Sonnet 4.6, Sonnet 5, and Opus 4.8 (referenced) — Haiku 4.5 and Fable 5 were not part of that specific chart. The mapping of where Haiku and Fable would sit is my inference from their published pricing/positioning, not a chart Anthropic has published — flagged as such in Section 4.
4. **Exact numeric benchmark scores** (e.g., SWE-bench, BrowseComp, OSWorld percentages) were visible only as chart images on the launch pages, not as extractable text/tables in the fetched HTML — I did not fabricate specific percentage figures for Fable 5, Opus 4.8, or Sonnet 5 benchmark performance beyond what appeared in accessible text (e.g., Haiku 4.5's SWE-bench Verified 73.3% score, which had a text-based methodology footnote). Treat any benchmark percentage not explicitly quoted above as unconfirmed.
5. **Claude Mythos 5 / Claude Mythos Preview** were researched only as context for Fable 5 (they share the same underlying model) — not in scope as one of the four "current" models per the task brief, so not given full separate treatment.
