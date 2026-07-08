# Claude Usage Limits, Explained for Beginners

*Research notes — compiled July 7, 2026. All limit figures are labeled "as of July 2026" because Anthropic changes these frequently (confirmed: at least twice already in 2026 — see Section 5).*

---

## 1. The ~5-hour session/rolling window

**What it is:** Claude (on claude.ai, Claude Desktop, and Claude Code) measures short-term usage in a **rolling 5-hour window**, not a fixed daily reset at midnight.

- The window starts the moment you send your **first message** in a session. If you send your first prompt at 9:00 AM, that session's limit resets at roughly 2:00 PM — five hours later — regardless of the clock.
- This is a "session limit," distinct from the weekly limit (Section 2).
- Anthropic's own Help Center confirms: *"Your session-based usage limit will reset every five hours"* and that this applies across Free, Pro, and Max. <!-- src: support.claude.com/en/articles/8325606, accessed 2026-07-07 -->

**What counts toward it:**
- Message length (including attached files)
- Length/complexity of the ongoing conversation (Claude "re-reads" the whole thread on every turn)
- Which model you're using (heavier models like Opus consume the allowance faster than Sonnet or Haiku)
- The "effort level" / extended thinking setting you've selected
- Tool use — web search, Research, MCP connectors, and Artifacts are all "token-intensive" per Anthropic
- **Usage is pooled across surfaces**: claude.ai, Claude Code, and Claude Desktop all draw from the *same* usage limit — using Claude Code heavily will eat into the same budget as chatting on claude.ai. <!-- src: support.claude.com/en/articles/11647753, accessed 2026-07-07 -->

**Differences by plan:**
- **Free**: Has a session-based limit that resets every 5 hours; message volume also varies with real-time demand. No weekly limit is mentioned for Free. <!-- src: support.claude.com/en/articles/8114491, accessed 2026-07-07 -->
- **Pro** ($20/mo): "At least five times the usage per session compared to our free service," during peak hours. Session limit resets every 5 hours. Also has a weekly limit (see Section 2). <!-- src: support.claude.com/en/articles/8325606, accessed 2026-07-07 -->
- **Max 5x** ($100/mo): 5x more usage per session than Pro.
- **Max 20x** ($200/mo): 20x more usage per session than Pro.
  <!-- src: support.claude.com/en/articles/11049741, accessed 2026-07-07 -->
- Exact message counts are **not published as fixed numbers** — Anthropic explicitly ties them to message length, model, and demand rather than giving a flat "X messages per 5 hours."

**What the user experiences when they hit it:**
- Claude notifies you that you've reached your limit.
- You'll see a "limit reached, resets at [time]" message (this exact phrasing is documented for Claude Code specifically). <!-- src: support.claude.com/en/articles/14552983, accessed 2026-07-07 -->
- You can keep working by: waiting for the reset, switching to a lighter model (e.g., `/model` in Claude Code), upgrading your plan, or buying usage credits/bundles.
- You can check exactly how much of your 5-hour session you've used, and how much time is left, at **Settings > Usage** (claude.ai/settings/usage) — this shows a progress bar for "Current session." <!-- src: support.claude.com/en/articles/9797557, accessed 2026-07-07 -->

---

## 2. Weekly limits

**What they are:** On top of the 5-hour rolling window, Pro and Max plans also have a **weekly usage limit** that resets at a fixed day/time assigned to your account (not tied to when you started your subscription or when you happen to be using Claude). <!-- src: support.claude.com/en/articles/8325606 and 11049741, accessed 2026-07-07 -->

- **Pro**: one weekly limit that applies across all models.
- **Max (5x and 20x)**: **two** weekly limits — one across all models, and a separate one specifically for Sonnet models. (Anthropic's Max plan article calls out "Sonnet models only" as the second cap; other Anthropic/community sources from the original 2025 rollout describe the second weekly cap as being for the top-tier "Opus" model specifically — see Open Questions, this may reflect the limit structure having been revised since 2025.) <!-- src: support.claude.com/en/articles/11049741, accessed 2026-07-07 -->
- You can see your exact reset time for both the all-models cap and the Opus/Sonnet-specific cap under **Settings > Usage**.

**Why they were introduced:** Anthropic first rolled out weekly rate limits for Claude Pro and Max in **late August 2025** (effective August 28, 2025). Anthropic's own public statement (via X/Twitter) said the limits would apply to under 5% of subscribers based on usage at the time. Reporting at the time (TechCrunch, VentureBeat, and others) attributed the move to:
- A small number of users running Claude Code nearly 24/7
- Account sharing
- Unauthorized reselling of access
- General capacity/system-load management amid high demand
  <!-- src: TechCrunch "Anthropic unveils new rate limits to curb Claude Code power users," Jul 28, 2025, accessed 2026-07-07; corroborated by MLQ News and Northflank — NOTE: this rationale is from press coverage, not a verified Anthropic support-article quote, so treat the *reasons* as reported rather than a verbatim Anthropic statement -->

**How they interact with the 5-hour window:** The two are independent caps that both have to be satisfied. The 5-hour window is the short-term "burst" limit; the weekly limit is a longer-term ceiling on total usage across the week. In practice: you can be well within your current 5-hour session limit but still be blocked if you've exhausted your weekly allowance — and vice versa, hitting the 5-hour cap doesn't necessarily mean you're near the weekly cap.

**Differences by plan (from the original 2025 rollout, widely reported but not itself an Anthropic support-article table):**
- Pro: ~40–80 hours of Sonnet-equivalent Claude Code usage per week
- Max 5x ($100/mo): ~140–280 hours Sonnet + ~15–35 hours Opus per week
- Max 20x ($200/mo): ~240–480 hours Sonnet + ~24–40 hours Opus per week
<!-- src: TechCrunch, Jul 28 2025, accessed 2026-07-07 — UNCONFIRMED against a current (July 2026) primary Anthropic page; these were the original 2025 figures and have likely shifted given the May 2026 changes below. Treat as directional/historical, not current. -->

**Recent changes in 2026 (confirmed via Anthropic's own news page):**
- **May 6, 2026** — Anthropic published ["Higher usage limits for Claude and a compute deal with SpaceX"](https://www.anthropic.com/news/higher-limits-spacex), announcing three changes, effective that day:
  1. **Doubling Claude Code's five-hour rate limits** for Pro, Max, Team, and seat-based Enterprise plans.
  2. **Removing the peak-hours limit reduction** on Claude Code for Pro and Max accounts (previously, usage limits were tighter during high-traffic periods).
  3. **Raising API rate limits considerably for Claude Opus models** (a developer/API-tier change, not a consumer-plan change).
  - Anthropic tied this to new compute capacity: a partnership with SpaceX for their Colossus 1 data center (300+ MW, 220,000+ NVIDIA GPUs), plus prior deals with Amazon, Google/Broadcom, Microsoft/NVIDIA, and Fluidstack.
  - This news post does **not** mention the weekly limit specifically — it's scoped to the 5-hour window and API rate limits. <!-- src: anthropic.com/news/higher-limits-spacex, accessed 2026-07-07 -->
- **May 13, 2026 (reported, not verified on an Anthropic primary page in this research pass)** — multiple secondary sources (Verdent, Knightli, Pasquale Pillitteri) report a follow-up **50% increase to weekly limits** across Pro, Max, Team, and seat-based Enterprise, described as temporary and set to expire **July 13, 2026**. This is close to today's date (July 7, 2026), so if true, it may be about to lapse. **This could not be confirmed against a primary Anthropic support or news page in this research pass — flagged as unconfirmed.**
- The **Free plan was not included** in the May 2026 increases, per secondary reporting (also unconfirmed against a primary source).

---

## 3. Token usage — the concept (beginner-friendly)

**What a token is:** A token is the basic unit of text Claude actually reads and writes — smaller than a full word, roughly a chunk of 3.5 English characters on average. Common words are often single tokens; longer or rarer words get split into multiple tokens. Anthropic's own glossary defines it this way. <!-- src: docs.claude.com/en/docs/about-claude/glossary, accessed 2026-07-07 -->

Think of tokens like puzzle pieces: your sentence gets broken into small pieces before Claude processes it, and Claude assembles its answer the same way, piece by piece.

**Both input and output count:**
- Every message you send (**input**) and every reply Claude generates (**output**) consumes tokens.
- On every single turn of a conversation, Claude re-reads the *entire conversation so far* — not just your newest message. That means a long conversation resends all its prior history on every new message, so cost/usage grows as the conversation grows. <!-- src: support.claude.com/en/articles/14552983, accessed 2026-07-07 -->

**What makes usage add up faster:**
- **Longer conversations**: because history is resent every turn, a 50-message conversation costs far more per new message than a 2-message one.
- **Bigger files/attachments**: uploading a large document or pasting a big code file adds many tokens to the context that then gets carried through the rest of the conversation.
- **Heavier models consume the allowance at different rates**: Opus (deepest reasoning) costs meaningfully more per turn than Sonnet (the default, cost-efficient workhorse), which in turn costs more than Haiku (fastest/cheapest, best for simple tasks). <!-- src: support.claude.com/en/articles/14552983, accessed 2026-07-07 -->
- **Effort level / extended thinking**: choosing a higher "effort" setting or turning on extended thinking makes Claude "think" more before answering, which uses more tokens.
- **Tools and connectors**: web search, Research mode, and MCP connectors are explicitly called out by Anthropic as "token-intensive."

**Context window vs. usage limit — an important distinction:**
- The **context window** (200K tokens on all current paid plans, 500K on some Enterprise plans) is how much text Claude can "see" at once — its working memory for a single conversation. This is a *different* limit from usage limits.
- Usage limits control *how much* you can use Claude over time (5-hour/weekly quotas); the context window controls *how long/complex* a single conversation can get before Claude starts losing track of earlier parts.
- Hitting a length/context limit means starting a new conversation or using Projects; hitting a usage limit means waiting for reset, switching models, or upgrading/buying credits.
<!-- src: support.claude.com/en/articles/11647753, accessed 2026-07-07 -->

---

## 4. Practical guidance: what causes you to hit limits faster, and how to stretch usage

**What burns through usage fastest** (per Anthropic's own Claude Code guidance, generalizable to chat use too):

1. **Not clearing/starting fresh between unrelated tasks.** Every prior message in a session is resent on every new turn — a conversation that wandered through three unrelated topics pays for all three on every subsequent message.
2. **Using a heavier model than the task needs.** Opus for routine work is the fastest way to drain a limit; match the model to the job.
3. **Pasting large content instead of referencing it.** Anything pasted into the chat sits in context for the rest of the session. (In Claude Code specifically: referencing a file by path is cheaper than dumping its full contents; the `@`-mention syntax pulls in the *entire* file plus related project files, so a bare path reference is cheaper when trying to save tokens.)
4. **Long project instructions / bloated custom instructions.** Anything "pinned" to a conversation (like a CLAUDE.md-style file or project instructions) gets resent on every turn.
5. **Leaving extended thinking or high effort settings on by default** for tasks that don't need deep reasoning.
6. **Leaving unused tools/connectors enabled** (web search, Research, MCP) when not needed for a given conversation.

**How to stretch usage** (official Anthropic recommendations):

- **Plan before you prompt**: combine related questions into a single message; provide context up front rather than trickling it in over many turns.
- **Be specific and concise** to avoid clarification back-and-forth.
- **Use chat search/memory** (paid plans) instead of re-explaining background info in every new chat.
- **Batch similar requests** into one message.
- **Use Projects**: files uploaded to a Project are cached — referencing them repeatedly costs less than re-uploading/re-pasting each time. Projects also support a Retrieval-Augmented Generation (RAG) mode for larger knowledge bases without consuming full context every time.
- **Match model to task**: Sonnet for most everyday/coding work, Opus only for hard problems (deep debugging, architecture decisions, big refactors), Haiku for quick/simple/high-volume work. A good pattern: plan with Opus, execute with Sonnet.
- **Turn off extended thinking / lower effort level** for routine tasks.
- **Disable unused tools/connectors** (web search, Research, MCP) when not needed.
- **In Claude Code specifically**: use `/clear` when switching to an unrelated task (wipes chat history but keeps project files/CLAUDE.md), and `/compact` to summarize a long in-progress conversation instead of clearing it entirely. Keep CLAUDE.md-style project instruction files lean (rule of thumb: under ~200 lines) since they're resent every turn.
- **Monitor usage proactively**: Settings > Usage shows progress bars for both the current 5-hour session and weekly limits, plus exact reset times, so you can pace yourself rather than being surprised.
<!-- src: support.claude.com/en/articles/9797557 and 14552983, accessed 2026-07-07 -->

---

## Sources

- [How do usage and length limits work? — Claude Help Center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) (updated June 2, 2026)
- [Usage limit best practices — Claude Help Center](https://support.claude.com/en/articles/9797557-usage-limit-best-practices) (updated June 2, 2026)
- [What is the Pro plan? — Claude Help Center](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) (updated ~mid-June 2026)
- [What is the Max plan? — Claude Help Center](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) (updated ~mid-June 2026)
- [Get started with Claude — Claude Help Center](https://support.claude.com/en/articles/8114491-get-started-with-claude) (updated June 2, 2026)
- [Models, usage, and limits in Claude Code — Claude Help Center](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code) (updated April 15, 2026)
- [Glossary — Claude Platform Docs (Tokens definition)](https://docs.claude.com/en/docs/about-claude/glossary)
- [Higher usage limits for Claude and a compute deal with SpaceX — Anthropic News](https://www.anthropic.com/news/higher-limits-spacex) (May 6, 2026) — primary source for the 2026 5-hour-window doubling
- [Anthropic unveils new rate limits to curb Claude Code power users — TechCrunch](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/) (July 28, 2025) — secondary source for original weekly-limit rollout rationale and figures
- Secondary/unverified for the May 13, 2026 "50% weekly increase to July 13" claim: [Verdent](https://www.verdent.ai/guides/claude-code-limits-doubled-may-2026), [Knightli](https://knightli.com/en/2026/05/09/anthropic-claude-code-higher-limits-spacex-compute/), [Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/2494/claude-code-weekly-limits-50-percent-anti-codex-anthropic-2026)

---

## Open questions / unconfirmed

1. **Exact message counts / token counts per plan are not published anywhere by Anthropic.** All official language ("at least five times," "5x," "20x") is relative to the free tier or to Pro, not an absolute number. This is intentional on Anthropic's part — usage varies too much by message length, model, and demand for a fixed number to be meaningful. Any specific "X messages per 5 hours" figure circulating online is an estimate, not an official spec.
2. **The 2025 hour-based weekly figures** (Pro: 40–80 hrs Sonnet/week; Max 5x: 140–280 hrs Sonnet + 15–35 hrs Opus; Max 20x: 240–480 hrs Sonnet + 24–40 hrs Opus) come from TechCrunch's July 2025 reporting at the original launch of weekly limits, not from a current Anthropic page. Given the May 2026 changes (5-hour doubling, peak-hours restriction removed, and the reported-but-unconfirmed 50% weekly bump), these numbers have almost certainly changed and should not be treated as current.
3. **The claimed May 13, 2026 "50% increase to weekly limits, expiring July 13, 2026"** could not be verified against a primary Anthropic support or news page in this research pass — only secondary/blog sources report it. Given today is July 7, 2026, this window (if real) is about to close; worth flagging to the reader that weekly limits may tighten again around July 13, 2026.
4. **Whether the Max plan's second weekly cap is "Sonnet-only" (per the current Max plan support article) or "Opus-only" (per 2025-era reporting and the Usage Settings article's phrasing "resets for Opus only and all other models")** is inconsistent between two current Anthropic-owned pages:
   - The Max plan article (support.claude.com/11049741) says: "two weekly usage limits: one that applies across all models and another for **Sonnet models only**."
   - The Usage limit best practices article (support.claude.com/9797557) says: "Check when your plan's weekly usage limit resets for **Opus only** and all other models."
   These two official pages appear to describe the second weekly cap differently (Sonnet-only vs. Opus-only). This is a real discrepancy between two current Anthropic support pages, not a research gap — flagging explicitly rather than picking one. A beginner should check their own Settings > Usage page for the ground truth on their account.
5. **Free plan weekly limits**: Anthropic's Get Started article mentions only a 5-hour session limit for Free, with no explicit weekly limit stated one way or the other. Could not confirm whether Free has any weekly cap at all.
6. **Exact numeric token-per-word ratio**: Anthropic states "approximately 3.5 English characters" per token, but does not give a precise words-per-token ratio; this varies by language and content type, so any "roughly 750 words = 1000 tokens" style rule of thumb is an approximation, not an Anthropic-stated figure.
