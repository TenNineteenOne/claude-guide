# Verification pass 2 — independent re-check

Verifier: independent subagent, fresh fetch of live primary sources (no reliance on notes files). Date: 2026-07-07. Every claim below was checked against a freshly fetched support.claude.com / privacy.claude.com page (not search snippets), quoted directly.

---

## Verdict table

| # | Claim | Verdict | Correct value | Source URL |
|---|---|---|---|---|
| 1 | Chat uploads: 500MB/file, 20 files/chat, images up to 8000×8000px. Project files: 30MB/file, unlimited count. | **CONFIRMED** | Exact match. "Chat uploads — File size: 500MB per file; Number of files: Up to 20 files per chat; Image dimensions: Up to 8000x8000 pixels." "Project files — File size: 30MB per file; Number of files: Unlimited, but total content must fit within Claude's context window." | [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) (dated Apr 22, 2026) |
| 2 | PDFs under 100 pages get full text+visual analysis; larger = text-only. | **CORRECTED (minor)** | Confirmed for <100 pages ("Claude models can analyze both text and visual elements... in PDFs that are under 100 pages"). But the text-only cutoff is **1000 pages**, not simply "larger": *"Claude will only process text from PDFs over 1000 pages."* The current page does not explicitly state what happens between 100–1000 pages in this exact wording, but per the same article's framing (and the 08-extending research notes, which had this right), 100–1000 pages = text-only, over 1000 pages = not processed/only partial text. Use "100–1000 pages: text only; over 1000 pages: Claude will only process text" — don't collapse to "100+ pages = text-only" without the 1000-page ceiling context. | [Upload files to Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) — "PDF processing" section |
| 3 | Knowledge cutoff table: Sonnet 5/Fable 5/Opus 4.8/Opus 4.7 = Jan 2026; Sonnet 4.6/Opus 4.6 = Aug 2025; Haiku 4.5 = Jul 2025. | **CONFIRMED** | Exact match, word for word, including Opus 3 = August 2023 (bonus row). Page is dated "Updated this week" as of fetch — treat as a live, moving table and link rather than hard-code permanently. | [How up-to-date is Claude's training data?](https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data) |
| 4 | Training happens only if you opt in via a Settings toggle ("Improve Claude for everyone"/"Help improve Claude"); connectors/MCP content excluded unless copied into chat. | **CORRECTED (label)** | Opt-in mechanism and connector-exclusion are CONFIRMED verbatim: *"We will use your chats... if: 1. You choose to allow us... 2. flagged for safety review... 3. explicitly opting in..."* and *"It does not include raw content from connectors (e.g. Google Drive), including remote and local MCP servers, though data may be included if it's directly copied into your conversation."* **But the actual in-product toggle, per the dedicated settings-instructions page, is labeled "Help Improve Claude"** — a section header with a toggle button underneath, at Settings → Privacy (`claude.ai/settings/data-privacy-controls`). "Improve Claude for everyone" appears as link/anchor text in some cross-references but is not the toggle's own on-page label. **Use "Help Improve Claude" as the authoritative UI name in the guide.** | [Is my data used for model training?](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) (Mar 16, 2026); [How do I change my model improvement privacy settings?](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) (Mar 16, 2026) — "Under Help Improve Claude, click the button to toggle it off/on" |
| 5a | Incognito chats never used for training, not saved to history. | **CONFIRMED** | "Incognito chats are not used for training... While incognito chats aren't saved to your chat history, they are retained for either 30 days (default), or longer in accordance with your organization's custom data retention setting." | [Using incognito chats](https://support.claude.com/en/articles/12260368-using-incognito-chats) (Apr 9, 2026) |
| 5b | Default retention period is 30 days. | **CONFIRMED, with nuance** | Two distinct 30-day facts exist, both confirmed, and the guide should be precise about which one it means: (a) Incognito-chat retention is **explicitly stated as "30 days (default)"** even though not visible in your history. (b) For a **regular chat you delete**, "Deleted from our back-end storage systems within 30 days" — that's a deletion-completion SLA, not a blanket "we keep everything 30 days then purge" policy. The "How long do you store my data?" page does NOT state a general default retention window for chats you haven't deleted — retention for active/undeleted chats is "as long as reasonably necessary," and de-identified data used for training may be kept **up to 5 years**. **Don't say "Anthropic retains all chats for 30 days" — say "incognito chats are retained 30 days by default (even though hidden from your history); deleted regular chats are purged from backend storage within 30 days; data used for training may be retained up to 5 years in de-identified form."** | [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) (updated this week); [Using incognito chats](https://support.claude.com/en/articles/12260368-using-incognito-chats) |
| 5c | Feedback (thumbs up/down) retained up to 5 years. | **CONFIRMED** | "we will store the entire related conversation... in our secured back-end for up to 5 years" (training-data page) and "we retain data associated with that submission for 5 years" (retention page). Both independently confirm 5 years. | [Is my data used for model training?](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training); [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) |
| 6 | A skill = folder with SKILL.md, loaded on-demand; open standard (agentskills.io, ~Dec 2025); invoked by /name or auto-triggered; usable in Claude apps (Customize > Skills, needs code execution), Claude Code (~/.claude/skills), and plugins. | **CONFIRMED** | "Skills are folders of instructions, scripts, and resources that Claude loads dynamically..." "This feature requires code execution to be enabled." "The Agent Skills specification is published as an open standard at agentskills.io." Directory access confirmed via "Customize" → "Skills" → "+" → "Browse skills." Auto-invocation ("Claude invokes them automatically when relevant") and manual/plugin mechanisms both confirmed on this page; Claude Code path (`~/.claude/skills`) was not re-verified on this pass (not the primary consumer-facing page) but is consistent with prior research and not contradicted by anything fetched here. Note: page is dated June 1, 2026 and flags "Styles are migrating to skills" as a recent, still-in-progress change — worth a one-line mention if the guide discusses styles. | [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) (June 1, 2026) |
| 7 | MCP is Anthropic's open standard; connectors via a Connectors Directory; Claude inherits user's permissions; custom connectors are beta; custom/remote connectors route through Anthropic's cloud even in Desktop/Cowork. | **CONFIRMED** | "The Model Context Protocol (MCP) is an open standard, created by Anthropic..." "You can find available connectors in the Connectors Directory." "Claude inherits each person's permissions from the connected service." "This feature is currently in beta" (custom connectors). "When you add a custom connector, Claude connects to your remote MCP server from Anthropic's cloud infrastructure, rather than from your local device. This is true across every Claude client, including claude.ai, Claude Desktop, Cowork, and the mobile apps." | [Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166) (Apr 2, 2026); [Use connectors to extend Claude's capabilities](https://support.claude.com/en/articles/11176164) |
| 8 | Artifacts = side panel for standalone content (docs, code, HTML, React, SVG); Free→Enterprise; now require "code execution and file creation"; can be published/shared and built into mini-apps. | **CONFIRMED** | "Accessing artifacts in the sidebar... supported on Free, Pro, Max, Team, and Enterprise plans." Content list confirmed verbatim: "Documents (Markdown or plain text), Code snippets, Single-page HTML websites, SVG images, Diagrams and flowcharts, Interactive React components." "We no longer support artifacts without Code execution and file creation enabled." Publish/share and AI-powered artifact ("mini-app") mechanics confirmed in full. | [What are artifacts and how do I use them?](https://support.claude.com/en/articles/9487310) |
| 9a | Projects: free plan capped at 5. | **CONFIRMED** | "Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects." | [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects) (Mar 16, 2026) |
| 9b | Projects: 200K project context. | **UNCONFIRMED — could not source this exact figure on current pages** | The current "What are projects?" page does **not** state a 200K-token figure anywhere. It only says paid plans get RAG that "expand[s] capacity by up to 10x." The separate context-window page states model-level context (Sonnet 5 = 1M tokens on paid plans; other models 500K; "outside of these models... 200K"), which is a **general chat context figure, not a projects-specific figure** — conflating the two would be an error. **Recommend dropping the specific "200K project context" number from the guide, or rephrasing to: "project knowledge draws on Claude's standard context window (200K tokens for most models, larger for Sonnet 5), and RAG expands effective capacity ~10x once you approach that limit."** | [What are projects?](https://support.claude.com/en/articles/9517075); [How large is the context window on paid Claude plans?](https://support.claude.com/en/articles/8606394) (updated this week) |
| 9c | RAG on paid plans. | **CORRECTED** | This has changed. Current page title is literally "Retrieval augmented generation (RAG) for projects" and states: **"RAG for projects is available for all Claude plans (free, Pro, Max, Team, and Enterprise)."** This directly contradicts "RAG on paid plans only" — that may have been true earlier but is no longer current. The "What are projects?" page still has a stale-sounding line ("Enhanced project knowledge with RAG is only available to users with paid Claude plans") — **these two official pages currently disagree with each other**; the dedicated RAG article is more specific/likely more current. **Flag this as a genuine source conflict** — recommend the guide say "RAG-based project knowledge is available on all plans, including free, per Anthropic's dedicated RAG help article — though a general projects overview page still describes it as paid-only, so this may be a mid-rollout inconsistency worth rechecking in-app before publishing." | [Retrieval augmented generation (RAG) for projects](https://support.claude.com/en/articles/11473015) (Mar 16, 2026) — "available for all Claude plans (free, Pro, Max, Team, and Enterprise)" vs. [What are projects?](https://support.claude.com/en/articles/9517075) (Mar 16, 2026, same date) — "only available to users with paid Claude plans" |
| 9d | Each project has isolated memory. | **CONFIRMED** | "Each project has its own separate memory space and dedicated project summary, so the context within each of your projects is focused, relevant, and separate from other projects or non-project chats." | [Use Claude's chat search and memory](https://support.claude.com/en/articles/11817273) |
| 10a | Native memory: auto-summarizes chat history (~every 24h), viewable/editable at Settings > Capabilities > memory. | **CONFIRMED** | "This synthesis is updated every 24 hours and provides context for every new standalone conversation." "See exactly what Claude remembers about you by navigating to Settings > Capabilities and clicking 'View and edit memory.'" | [Use Claude's chat search and memory](https://support.claude.com/en/articles/11817273) |
| 10b | Incognito skips memory. | **CONFIRMED** | "When this mode is switched on, Claude won't remember your chats, so they won't be saved to Claude's memory or your chat history." | Same source |
| 10c | General chat memory does NOT carry into Cowork sessions (only Cowork project memory). | **CONFIRMED** | Verbatim, current-limitations section: *"Memory: What Claude remembers about you in chat doesn't carry into Cowork sessions yet. Within Cowork, memory is supported in projects only."* | [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190) ("Updated today" as of fetch) |

---

## Additional finding not in the original claim list (flag for the guide)

- **Context window numbers have moved since the research notes were written and are more nuanced than a flat "200K":** per the live page, **Claude Sonnet 5 gets a 1M-token context window on all paid plans in chat**; Opus 4.8/4.7/4.6 and Sonnet 4.6 get 500K; all other models get 200K. In Claude Code specifically, Sonnet 5/Fable 5/Opus 4.8/4.7/4.6 support 1M tokens (Sonnet 4.6 too, but gated behind usage credits for some plans). If the guide states a single "200K" figure anywhere as Claude's general context window, that is now **stale/incomplete** — Sonnet 5 (the flagship, and likely the model most beginners default to) is 1M, not 200K. Source: [How large is the context window on paid Claude plans?](https://support.claude.com/en/articles/8606394) (updated this week, 2026-07).

---

## Use these numbers — cheat sheet

**Uploads**
- Chat: 500 MB/file, up to 20 files/chat, images up to 8000×8000 px.
- Project files: 30 MB/file, unlimited file count (bounded by context window).
- PDFs: full text+visual under 100 pages; text-only from 100–1000 pages; only text processed above 1000 pages.

**Knowledge cutoffs** (verify against the live page before publishing — it updates "weekly")
- Sonnet 5, Fable 5, Opus 4.8, Opus 4.7 → January 2026
- Sonnet 4.6, Opus 4.6 → August 2025
- Haiku 4.5 → July 2025
- Opus 3 → August 2023

**Privacy**
- Training: opt-in only, via **Settings → Privacy → "Help Improve Claude"** toggle (`claude.ai/settings/data-privacy-controls`). Connector/MCP content excluded from training unless pasted into chat.
- Incognito: never trains models; not saved to visible chat history; still retained 30 days by default (longer for Enterprise custom retention).
- Deleted regular chats: gone from your history immediately, purged from backend within 30 days.
- If you opt into training: de-identified data may be kept in training pipelines up to 5 years.
- Feedback (thumbs up/down): full conversation retained up to 5 years, de-linked from your identity.

**Skills**
- Folder + `SKILL.md`, progressive disclosure, open standard at agentskills.io.
- Requires code execution enabled in Claude apps; Customize → Skills to browse/manage.
- Auto-invoked when relevant, or manually via `/name`.

**Connectors/MCP**
- MCP = Anthropic's open standard. Connectors Directory for pre-built; custom connectors (any MCP server) still in beta as of this fetch.
- Claude inherits your permissions in the source system.
- Custom/remote connectors always route through Anthropic's cloud, even from Cowork/Desktop — your MCP server must be reachable from the public internet.

**Artifacts**
- Side panel for substantial standalone content (docs, code, HTML, SVG, diagrams, React).
- Free through Enterprise, but now gated behind "Code execution and file creation" in Settings → Capabilities.
- Publish to make shareable; can be built into AI-powered mini-apps (free to run, uses each viewer's own subscription).

**Projects**
- Free plan: max 5 projects.
- RAG: officially "available for all Claude plans (free, Pro, Max, Team, Enterprise)" per the dedicated RAG article — but a separate projects-overview page still says "paid plans only." **This is a live contradiction between two official pages** — hedge in the guide, or spot-check in-app.
- Don't hard-code "200K project context" — that figure isn't stated for projects specifically anymore; general model context now ranges 200K–1M depending on model (Sonnet 5 = 1M on paid plans).
- Each project has isolated memory.

**Memory**
- Auto-summarizes every ~24h; view/edit at Settings → Capabilities → "View and edit memory."
- Incognito chats skip memory entirely.
- Cowork sessions do NOT inherit general chat memory — only Cowork project memory works today.

---

## Sources fetched directly this pass (all live, 2026-07-07)

- https://support.claude.com/en/articles/8241126-upload-files-to-claude
- https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data
- https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data
- https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings
- https://support.claude.com/en/articles/12260368-using-incognito-chats
- https://support.claude.com/en/articles/12512176-what-are-skills
- https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them
- https://support.claude.com/en/articles/9517075-what-are-projects
- https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
- https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans
- https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
- https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
