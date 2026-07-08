# Using Claude Well: Context, Conversation Hygiene, Sub-Agents, and Voice Input

Research notes for the beginner-to-intermediate/advanced guide. All facts labeled "as of July 2026" unless a fact is explicitly historical. Compiled 2026-07-07.

---

## 1. The context window

### What it is

The context window is the total amount of text (measured in tokens) that Claude can "see" and reference at once when generating a response — the model's working memory for that conversation. It is different from the much larger corpus of data Claude was trained on. [Official definition, Claude Platform Docs — Context windows]

- **Everything in a request counts toward it**: the system prompt, every message (user and assistant turns), tool results, images, documents, and even the tool *definitions* themselves. Claude's own output for the current turn (including any extended/"thinking" reasoning) counts too.
- **A bigger window isn't automatically better.** As token count grows, accuracy and recall degrade — Anthropic calls this **"context rot."** This is precisely why curating *what* is in context matters as much as how much room is available. [Claude Platform Docs — Context windows, "How the context window works"]
- Progressive accumulation: each turn's input = all previous conversation history + the new user message; the output becomes part of the input for the next turn. Previous turns are preserved completely (not summarized) until you hit a context-management strategy (compaction, clearing, etc.) or the window's rolling limit.
- Claude.ai chat interfaces (as opposed to raw API use) can manage the window on a rolling "first in, first out" basis — meaning very old turns can silently drop off as new ones are added, separate from the compaction feature described in Section 2.

### Current context window sizes by model (as of July 2026)

Per the official model comparison table (platform.claude.com/docs/en/about-claude/models/overview):

| Model | Context window | Max output | Notes |
|---|---|---|---|
| Claude Fable 5 | 1,000,000 tokens | 128,000 tokens | Anthropic's most capable widely-released model; always-on adaptive thinking; GA since June 9, 2026 |
| Claude Opus 4.8 | 1,000,000 tokens | 128,000 tokens | Best for complex agentic coding / enterprise work |
| Claude Sonnet 5 | 1,000,000 tokens | 128,000 tokens | "Best combination of speed and intelligence" |
| Claude Haiku 4.5 | 200,000 tokens | 64,000 tokens | Fastest model, near-frontier intelligence |

Notes and caveats:
- On the **API**, the 1M-token window is the default for the models above — no special beta header required — and is billed at standard pricing (long-context requests use standard rates now, not a surcharge tier).
- On **claude.ai (paid chat plans)**, the window sizes differ from the raw API number: per the Claude Help Center, "Claude Sonnet 5 supports a 1M token context window on all paid plans when chatting with Claude. Claude Opus 4.8, Opus 4.7, Opus 4.6, and Sonnet 4.6 support a 500K token context window on all paid plans." Models outside this list get 200K. [support.claude.com/en/articles/8606394]
- On **Claude Code**, Sonnet 5, Fable 5, and the Opus 4.6/4.7/4.8 line support the full 1M-token window on Pro/Max/Team/Enterprise plans — but Pro users need to enable "usage credits" to unlock the 1M window for Opus models, and Sonnet 4.6 needs usage credits enabled too (except on usage-based Enterprise plans).
- A single API request can include up to 600 images/PDF pages on 1M-context models (100 on 200K-context models).

### What happens as the window fills

- **Context rot**: quality/accuracy of responses degrades as more tokens accumulate, even before the hard limit is hit — this is a real phenomenon Anthropic names explicitly, not just a beginner intuition.
- **Cost**: token costs scale directly with how much context is processed on every single turn — a long conversation means every new message re-processes (or re-reads from cache) the entire accumulated history, so per-message cost rises as the conversation grows. [Claude Code Docs — Manage costs effectively]
- **Hard limits**: if input alone exceeds the model's context window, the API returns a 400 error ("prompt is too long"). On Claude 4.5+ models, if input + requested output would exceed the window, generation can proceed but stops early with `stop_reason: "model_context_window_exceeded"` if it hits the ceiling mid-generation.
- **Context awareness (newer models)**: Claude Sonnet 5, Sonnet 4.6, Sonnet 4.5, and Haiku 4.5 can track their own remaining "token budget" during a conversation via an automatically-injected system tag (`<budget:token_budget>`) and post-tool-call usage updates — this lets the model self-manage long tasks against its remaining space rather than guessing. This is automatic; there's nothing to enable.

**Source**: [Context windows — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/context-windows) (primary source for this whole section)

---

## 2. Conversation hygiene

### Why conversations get "heavier"

Every new message in a long conversation has to reprocess the *entire* accumulated history as input — so token cost and latency both climb as a conversation grows, even if your new message is short. Combined with context rot (Section 1), long-running single conversations become both slower/pricier AND lower quality over time. [Claude Code Docs — costs; Claude Platform Docs — context windows]

### The general principle: keep context lean

Official guidance is consistently: **curate context aggressively rather than just relying on window size.** Concrete tactics documented by Anthropic:
- Write **specific prompts** — vague requests ("improve this codebase") trigger broad exploratory scanning that burns context; specific requests ("add input validation to the login function in auth.ts") don't.
- Keep CLAUDE.md (project instructions) under ~200 lines — anything highly specialized should live in an on-demand **skill** instead, since skills only load into context when actually invoked, whereas CLAUDE.md loads at every session start regardless of relevance.
- Prefer CLI tools (`gh`, `aws`, `gcloud`) over MCP servers when possible — CLI tools don't add a permanent per-tool listing to context; disable unused MCP servers via `/mcp`.
- Delegate high-volume/verbose operations (test runs, log processing, documentation fetches) to **sub-agents** so the raw noisy output stays in the sub-agent's separate context and only a clean summary returns to the main conversation (see Section 3).
- Use hooks to pre-filter noisy tool output (e.g., grep a log for `ERROR` before it ever reaches Claude) rather than dumping the whole file into context.

### When to start a new conversation

**Rule of thumb from Anthropic's own guidance: new unrelated task = new chat / new session.** Specifically:
> "**Clear between tasks**: Use `/clear` to start fresh when switching to unrelated work. Stale context wastes tokens on every subsequent message." — [Claude Code Docs, Manage costs effectively]

Practical tip from the same doc: run `/rename` before `/clear` so you can find the old session again, then `/resume` to return to it later if needed.

### Clearing vs. compacting — what's the difference

These solve different problems:

| | `/clear` | `/compact` (and auto-compact) |
|---|---|---|
| What it does | Wipes conversation history entirely — a genuinely fresh start | Summarizes older parts of the conversation into a condensed form, preserving continuity |
| Context freed | Nearly all of it | Frees up space while keeping a compressed memory of what happened |
| When to use | Switching to a completely unrelated task | Same task/project is still ongoing but has run long and is approaching the limit |
| Manual or automatic | Manual only | Both — you can run `/compact` manually, or Claude Code auto-triggers it as you approach the context ceiling |

**`/compact` specifics (Claude Code):**
- Running `/compact` with no arguments lets Claude decide what to keep, using its own judgment.
- You can append specific preservation instructions directly to the command, e.g. `/compact Focus on code samples and API usage`, to steer what gets kept.
- You can also set default compaction behavior permanently via a "Compact instructions" section in CLAUDE.md, e.g.:
  ```markdown
  # Compact instructions
  When you are using compact, please focus on test output and code changes
  ```
  [Claude Code Docs — Manage costs effectively]

**Auto-compact**: Claude Code automatically triggers compaction as a session nears the context ceiling, without requiring you to type anything — this is built-in behavior. (Third-party sources — ClaudeLog, MindStudio — describe this in more color: it summarizes key decisions/changes and replaces old raw messages with the summary; one third-party source claims compaction became "instant" as of Claude Code v2.0.64 in Feb 2026 — **this specific version/date claim is from a third-party blog, not an official Anthropic source, and is unconfirmed.**)

**claude.ai chat (not Claude Code) also has automatic context management**: for paid-plan users with code execution enabled, Claude automatically summarizes earlier messages as a conversation approaches its context limit, allowing it to continue "indefinitely in most cases." Your full chat history remains available for Claude to reference even after being summarized. This requires code execution to be turned on; without it, you may hit hard limits on very long chats. [support.claude.com/en/articles/8606394]

**API-level compaction (developer feature, different from either of the above)**: Anthropic also offers **server-side compaction** as a beta API feature (`compact-2026-01-12` beta header, `compact_20260112` strategy) for developers building on the Claude API directly. It auto-summarizes when input tokens cross a configurable threshold (default trigger 150,000 tokens, minimum 50,000) and returns a "compaction block" that replaces older content going forward. This is the same underlying concept as Claude Code's compaction but is a distinct, directly-configurable API primitive — relevant mainly if Flux is building his own tools against the API, not for everyday claude.ai/Claude Code use. [platform.claude.com/docs/en/build-with-claude/compaction]

### Bottom line for a beginner

- One conversation thread = one coherent task. When the task changes, `/clear` (Claude Code) or start a new chat (claude.ai).
- Long-running work on the *same* task benefits from compaction (automatic in both claude.ai and Claude Code) — you generally don't have to manage this yourself, but you can steer it with instructions if quality starts slipping.
- Watch for the practical symptom of context rot: if Claude starts forgetting earlier instructions, repeating itself, or getting sloppy in a very long thread, that's the signal to clear/compact/restart rather than push through.

**Sources**: [Manage costs effectively — Claude Code Docs](https://code.claude.com/docs/en/costs) · [How large is the context window on paid Claude plans? — Claude Help Center](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans) · [Compaction — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/compaction) · [Context windows — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/context-windows)

---

## 3. Sub-agents

### What they are

A sub-agent is a **separate Claude instance with its own independent context window**, spawned by your main conversation to handle a specific side task. It works independently, then returns only a result/summary to the main conversation — the verbose work it did along the way (file reads, search results, logs, web fetches) stays contained in its own context and never floods yours. [Claude Code Docs — Create custom subagents]

Official framing: "Use one when a side task would flood your main conversation with search results, logs, or file contents you won't reference again: the subagent does that work in its own context and returns only the summary."

### Why they help

1. **Preserve your main context** — exploration/research/verbose tool output happens "off to the side," so your main conversation stays lean and focused on the actual task and decisions.
2. **Parallelism** — Claude Code can run multiple sub-agents concurrently (commonly cited as up to ~7 at once) to do independent read-only work (searching, reading files, fetching docs) much faster than doing it serially in the main thread.
3. **Specialization** — a custom sub-agent can be given a focused system prompt, a restricted tool set, and its own model choice (e.g., routing simple lookup tasks to a cheaper/faster model like Haiku instead of Opus/Sonnet).
4. **Cost control** — because sub-agents isolate high-volume operations (test runs, log processing, doc fetches) into a disposable context, you avoid paying to re-process that noise on every subsequent turn of the main conversation. [Claude Code Docs — Manage costs effectively, "Delegate verbose operations to subagents"]
5. **Enforce constraints / reuse configs** — a defined sub-agent can be limited to certain tools, and reused across projects (user-level sub-agents) rather than re-specified every time.

### How they show up in Claude Code

- **Built-in sub-agents** ship with Claude Code, including a general-purpose agent and an **Explore** agent — Explore is read-only, optimized for fast/cheap codebase search and understanding (often runs on a faster/cheaper model by default), used for "where is X" or "find files matching Y" type questions.
- **The Task tool** is the mechanism the main Claude Code agent uses to delegate to a sub-agent — when Claude Code decides a task matches what a sub-agent is good at, it invokes the Task tool, which spins up an independent agent in its own context window.
- **Execution modes**: sub-agents can run in the **foreground** (blocks the main conversation until finished, and any permission prompts pass through to you) or in the **background** (runs concurrently while you keep working in the main thread, but uses only permissions already granted — it can't newly prompt you).
- **Custom sub-agents**: you define your own by creating a markdown file in `.claude/agents/` with YAML frontmatter (name, description, allowed tools, model) plus a system prompt body. Once defined, it's invokable via `@agent-name` or automatically triggered when Claude judges a task matches its description. Define a custom one when you find yourself repeatedly spawning "the same kind of worker with the same instructions."
- Related but distinct concepts: **background agents** (many independent full sessions monitored from one place) and **agent teams** (multiple sessions that communicate with each other) — sub-agents specifically are scoped to *within a single session*.

### Concrete beginner-friendly example

Imagine asking Claude Code: *"Find every place in this codebase that calls the old `sendEmail()` function and tell me if any of them need updating for the new API."*

- **Without sub-agents**: Claude would grep the whole repo, read every matching file in full, and all of that raw file content sits in your main conversation's context forever — even though you only actually care about the final list of "needs updating / doesn't."
- **With a sub-agent**: Claude delegates the search-and-read work to an Explore (or general-purpose) sub-agent. That sub-agent does all the grepping and reading in its *own* context, then reports back a clean summary: "12 call sites found; 3 use the old signature and need updating (files X, Y, Z); 9 are already compatible." Only that summary enters your main conversation — the dozens of file reads never did.

This is also exactly the pattern this research task itself used: this task was launched as a sub-agent so that all the raw webpage fetches, HTML, and search results stay contained here rather than bloating the main session's context.

### Cost note

Sub-agents are not free — each one runs its own context window and consumes tokens independently. Anthropic's guidance: for simple sub-agent tasks, specify a cheaper model (e.g., `model: haiku`) in the sub-agent's configuration; keep spawn prompts focused since sub-agents auto-load CLAUDE.md/MCP servers/skills, which itself adds to their starting context; and shut down long-running sub-agents (in agent-team contexts) once their work is done, since each active one keeps consuming tokens until it exits.

**Sources**: [Create custom subagents — Claude Code Docs](https://code.claude.com/docs/en/sub-agents) · [Manage costs effectively — Claude Code Docs](https://code.claude.com/docs/en/costs) (subagent cost guidance, agent team costs) · [Subagents in the SDK — Claude API Docs](https://platform.claude.com/docs/en/agent-sdk/subagents) (not fully fetched this pass — flagged below) · Third-party corroboration/color (not official, used only for the illustrative parallel-agent framing, not for hard facts): [ClaudeLog — Task/Agent Tools](https://claudelog.com/mechanics/task-agent-tools/)

---

## 4. Voice / dictation input

### The core idea

Typing is a bottleneck relative to how fast people can think and talk. Dictating to Claude — literally speaking your context, instructions, or a "brain dump" out loud instead of typing it — lets you give Claude much richer, more detailed context, much faster, because people naturally provide more detail and nuance when speaking than when typing (self-editing while typing tends to compress what you say). This is explicitly called out by voice-tool vendors as a reason dictation pairs well with AI tools specifically: you can "ramble" a lot of raw context and let software clean it up, rather than trying to compose a tidy prompt from scratch.

### Wispr Flow — what it is

Wispr Flow ("Flow") is a voice-to-text app, described on its own site as: "The voice-to-text AI that turns speech into clear, polished writing in every app." It is made by Wispr AI. [wisprflow.ai, accessed 2026-07-07]

**How it works / why people like it for dictating to AI, per the vendor's own claims:**
- It's not raw transcription — it does AI post-processing on top of speech-to-text: removing filler words ("um," "uh"), adding punctuation/capitalization automatically (you don't need to speak punctuation), and restructuring rambling/run-on speech into clean paragraphs, lists, or formatted text.
- It explicitly **catches and applies mid-sentence self-corrections** — e.g., saying "let's meet at 5... actually 6pm" produces just "Let's meet at 6pm," rather than transcribing the correction verbatim and leaving you to edit it out. This directly supports the "ramble and let it clean up" workflow.
- Vendor-reported "zero-edit rate" (text usable with no manual fixes) benchmark: **Wispr Flow 90%**, OpenAI (voice mode) 71%, ElevenLabs 63%, Siri 52%. **This is a vendor-published benchmark ("Wispr Zero-Edit Rate Benchmark") — self-reported, not independently verified; treat as a marketing claim, not confirmed fact.**
- It works **system-wide, across virtually any app and text box** (not just inside one AI product) — explicitly including **Claude** in the vendor's own app-integration logo list on their homepage, alongside ChatGPT, Cursor, Slack, Gmail, Notion, VS Code, etc.
- Personal dictionary: it learns and remembers uncommon proper nouns, technical terms, and jargon specific to the user over time.
- Snippet library: voice-triggered shortcuts for frequently repeated blocks of text.
- Supports 100+ languages with auto-detection.
- Platforms: Mac, Windows, iPhone, and Android (Android is noted elsewhere as more recently added / waitlist-adjacent for some features — confirm current Android maturity if it matters for Flux's setup).
- Claimed speed: "4x faster than typing" (220 wpm dictation vs. 45 wpm typing example shown on their site) — again a vendor claim, directionally plausible (speaking is well-established to be faster than typing) but the specific multiplier is marketing framing, not an independent benchmark.

**Pricing (as of July 2026, from web search results, not independently re-verified against the live pricing page in this pass):** approximately $15/month for Wispr Flow Pro; a 14-day free trial with no card required is advertised on the homepage. **Flag: pricing should be re-verified at wisprflow.ai/pricing before quoting to Flux, since this was pulled from search snippets rather than a direct fetch of the pricing page.**

**Company/traction context (as of July 2026, useful for "is this a serious/stable tool" framing, sourced from web search — not an Anthropic/official source, treat as background color, not load-bearing fact):** reports (e.g., Bloomberg, May 2026) describe Wispr AI in talks to raise ~$260M at a ~$2B valuation, led by Menlo Ventures; other secondary sources cite adoption figures (270+ Fortune 500 companies, 2.5M downloads) — **these figures are unconfirmed against a primary/official source and should be treated as directional, not precise.**

### Built-in dictation options (the free alternative)

Wispr Flow's own marketing explicitly positions itself *against* built-in OS/app dictation (macOS dictation, Windows voice typing, ChatGPT/Cursor's native voice modes, Siri), arguing built-in options:
- transcribe literally everything including filler words and self-corrections, requiring manual cleanup afterward ("5+ manual edits needed" in their own comparison example);
- barely format text (maybe a period at the end of a sentence, no automatic lists/paragraphs/email structure);
- are locked to a single app/platform rather than working everywhere.

This is Wispr Flow's own comparative framing (a competitor's self-serving comparison), so it should be presented to Flux as "here's the vendor's pitch for why a paid tool beats free built-in dictation," not as neutral fact. That said, the underlying practical point — built-in dictation gives you a rawer, less-formatted transcript that typically needs more manual editing — is a reasonably well-established general characteristic of basic OS dictation vs. purpose-built AI dictation tools, independent of this specific vendor.

**Practical takeaway for the guide**: for a beginner who wants to try voice input into Claude cheaply/free first, built-in OS dictation (macOS Dictation, Windows Voice Typing) is a zero-cost way to test whether talking-to-Claude fits their workflow before paying for a dedicated tool like Wispr Flow, Superwhisper, or similar. Wispr Flow's value-add is specifically the AI cleanup/formatting/correction-handling layer on top of raw transcription, plus working consistently across every app rather than per-app.

**Sources**: [Wispr Flow homepage](https://wisprflow.ai/) · [Why Wispr Flow over built-in voice mode](https://wisprflow.ai/why-flow) — both accessed 2026-07-07, primary vendor source. Pricing/funding/adoption figures sourced from WebSearch snippets of secondary coverage (efficient.app, weesperneonflow.ai blog, willowvoice.com) — **not independently fetched/confirmed in this pass; flagged as such above.**

---

## Sources

- [Context windows — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Models overview — Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Compaction — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/compaction)
- [How large is the context window on paid Claude plans? — Claude Help Center](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)
- [Manage costs effectively — Claude Code Docs](https://code.claude.com/docs/en/costs)
- [Create custom subagents — Claude Code Docs](https://code.claude.com/docs/en/sub-agents)
- [Wispr Flow homepage](https://wisprflow.ai/)
- [Why Wispr Flow over built-in voice mode](https://wisprflow.ai/why-flow)
- Secondary/unofficial (used only for color, flagged inline where relied upon): [ClaudeLog — Task/Agent Tools](https://claudelog.com/mechanics/task-agent-tools/), [ClaudeLog — Auto Compact FAQ](https://claudelog.com/faqs/what-is-claude-code-auto-compact/), [MindStudio — /compact command](https://www.mindstudio.ai/blog/claude-code-compact-command-context-management), [efficient.app — Wispr Flow Review 2026](https://efficient.app/apps/wispr-flow), [Weesper Neon Flow blog — Wispr Flow $2B valuation](https://weesperneonflow.ai/en/blog/2026-05-19-wispr-flow-2-billion-valuation-voice-ai-market-2026/), [Weesper Neon Flow blog — dictation pricing comparison](https://weesperneonflow.ai/en/blog/2026-04-04-ai-dictation-pricing-per-hour-vs-monthly-subscription-2026/)

---

## Open questions / unconfirmed

1. **Claude Code `/compact` v2.0.64 "instant compaction" claim (Feb 2026)** — sourced only from a third-party blog (MindStudio via search snippet), not confirmed against official Claude Code release notes in this pass. Worth verifying via `code.claude.com` release notes or `/changelog` if the guide wants to cite a specific version/date.
2. **Exact `/compact` trigger threshold in Claude Code (the "60% not 95%" guidance)** — this specific numeric recommendation came from a third-party blog, not an official Anthropic source. Official docs describe *that* auto-compact exists and *how* to give it instructions, but I did not find an official-source numeric threshold recommendation for Claude Code specifically (the 150,000-token / 50,000-minimum figures I did confirm are for the separate **API-level** compaction beta, not Claude Code's interactive `/compact`).
3. **Wispr Flow pricing ($15/mo Pro tier) and company funding/valuation/adoption figures** — pulled from WebSearch result snippets of secondary press coverage, not independently fetched and confirmed against wisprflow.ai/pricing or a primary funding announcement in this research pass. Recommend a live check before quoting exact numbers to Flux.
4. **Wispr Flow's "90% zero-edit rate" and "4x faster than typing" claims** — these are vendor-published/self-reported benchmarks from wisprflow.ai itself, not third-party verified. Should be presented as marketing claims in the guide, not neutral facts.
5. **Sub-agent concurrency limit ("up to 7 agents simultaneously")** — this specific number came from a third-party source (ClaudeLog), not from the official Claude Code sub-agents documentation, which describes foreground/background execution modes and delegation mechanics but did not explicitly state a hard concurrency ceiling in the content successfully fetched during this pass. Flag as unconfirmed against an official source.
6. **Claude API "Subagents in the SDK" page** (platform.claude.com/docs/en/agent-sdk/subagents) was identified as a relevant official source but not fetched in this pass due to research scope/time — could add SDK-level (as opposed to Claude Code interactive) sub-agent details if the guide later needs that distinction.
7. **Android maturity for Wispr Flow** — search results show conflicting signals (App available on Android per homepage icons, but also an "Android Waitlist" nav link suggesting some features are still early-access). Should clarify directly with wisprflow.ai before telling Flux Android support is fully mature.
