# Research notes: AI-assistant landscape + Claude's surfaces

Compiled 2026-07-07. All facts labeled "as of July 2026" and sourced below. This is a beginner-oriented, neutral briefing — not promotional copy. Volatile facts (exact model version numbers, pricing) are flagged as such since they change frequently.

---

## Part 1 — The AI-assistant landscape (Claude, ChatGPT, Gemini)

### Claude (Anthropic)

Claude is the AI assistant made by **Anthropic**, an AI safety-focused company founded in 2021 by former OpenAI researchers (Dario and Daniela Amodei, among others). Claude is available as a chat product at claude.ai, as a desktop/mobile app, and via a developer API/platform that many other products build on top of.

- Anthropic positions Claude around **safety, reliability, and being a trustworthy long-horizon collaborator** — the company publishes its "Constitution" and Responsible Scaling Policy publicly (anthropic.com/constitution, anthropic.com/responsible-scaling-policy).
- As of mid-2026, general reputation/strengths cited across independent comparison sources: strong for **writing, editing, long documents, and especially coding/software development** — several comparison pieces state Claude leads on coding benchmarks and is the default choice for developer workflows (Claude Code has become a widely cited product in this space). <!-- confidence: medium, third-party comparison sites, not Anthropic primary source -->
- Anthropic has been expanding Claude beyond chat into **agentic products**: Claude Code (terminal tool for developers) and Claude Cowork (agentic tool for non-developers), both described below.
- Model family as of mid-2026: Anthropic organizes models by size tier — **Opus** (most capable), **Sonnet** (balanced), **Haiku** (fastest/cheapest) — per claude.com's own site navigation (claude.com/product/claude-code page lists "Mythos, Fable, Opus, Sonnet, Haiku" as current model links). Note: "Mythos" and "Fable" appear as newer/experimental model names in Anthropic's own site nav as of July 2026 — **unconfirmed what these are exactly**; flagging for follow-up rather than guessing.
- **Why someone picks Claude** (honest one-liner): people who want strong writing/reasoning quality and a coding-first agentic toolset, and who care about the vendor's safety posture, tend to gravitate to Claude — though for the most current web-grounded answers or for image/voice-first creative work, reviewers often point elsewhere.

### ChatGPT (OpenAI)

ChatGPT is the AI assistant made by **OpenAI**, founded in 2015, the company that popularized the current wave of consumer chatbot AI with ChatGPT's 2022 launch. ChatGPT runs on OpenAI's GPT model family.

- As of mid-2026, OpenAI has shipped multiple GPT-5.x releases: **GPT-5.5** (released April 23, 2026, with GPT-5.5 Instant becoming the new ChatGPT default for free-tier users on May 5, 2026) and **GPT-5.6** (released June 26, 2026, in three tiers — Luna, Terra, Sol). <!-- src: https://openai.com/index/introducing-gpt-5-5/ and https://openai.com/index/previewing-gpt-5-6-sol/ accessed 2026-07-07 --> Given the pace of releases, treat any specific model-version claim as time-sensitive.
- OpenAI positions GPT-5.5 as "the next step toward a new way of getting work done on a computer" — emphasizing coding/debugging, web research, data analysis, document/spreadsheet creation, and operating software/tools end-to-end (agentic use). <!-- src: https://openai.com/index/introducing-gpt-5-5/ accessed 2026-07-07 -->
- General reputation as of mid-2026 per independent comparison sources: strongest for **creative tasks, image generation, and voice conversation**; ChatGPT has the largest consumer user base and broadest name recognition; free tier is widely used but rated by some comparisons as lower quality on long-form output than Claude's free tier. <!-- confidence: medium, third-party sources -->
- ChatGPT is generally positioned as the most general-purpose, broadly-featured consumer AI product (multimodal: text, image generation/analysis, voice, and browsing).
- **Why someone picks ChatGPT** (honest one-liner): people who want the most full-featured, all-in-one product — strong at creative/visual tasks and voice — and who value having the largest ecosystem/most third-party integrations and name recognition.

### Gemini (Google)

Gemini is the AI assistant made by **Google** (Alphabet), integrated tightly with Google's own ecosystem (Search, Workspace/Gmail/Docs, Android, Chrome).

- As of mid-2026: the Gemini app has more than 900 million monthly users across 230+ countries and 70+ languages. <!-- src: techcrunch.com/2026/05/19 Google I/O 2026 coverage, accessed 2026-07-07 -->
- At Google I/O 2026 (May 2026), Google announced **Gemini 3.5 Flash** (an agentic/coding/multimodal-focused model) and **Gemini Spark**, described as a "personal AI agent" that works on tasks on the user's behalf — organizing folders, building documents from local files, and handling workflows across Google Workspace. Also announced: "Daily Brief" (personalized daily overview) and "Gemini Omni" (multimodal input/output including video). <!-- src: https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-june-2026/ and techcrunch.com/2026/05/19, accessed 2026-07-07 -->
- Google positions Gemini as an **integrated productivity layer** across its existing products, leaning on its Search/Workspace distribution advantage — rather than a separate destination app.
- General reputation as of mid-2026 per independent comparisons: strongest for **research with up-to-date/current information** (given Google's search integration), and for users already living inside Gmail/Docs/Android.
- **Why someone picks Gemini** (honest one-liner): people already deep in the Google ecosystem (Gmail, Docs, Android, Search) who want AI woven into tools they already use daily, and who want strong access to current web information.

### Fairness note

All three vendors (Anthropic, OpenAI, Google) ship new model versions frequently — sometimes multiple times per quarter — so exact "best at X" claims from any comparison article should be treated as a snapshot, not a permanent ranking. Several independent 2026 comparison sources explicitly say the quality gap between the three at the frontier is "the smallest it has ever been" and that the deciding factors are now price, context window, ecosystem fit, and specific task — not raw capability. <!-- src: morphllm.com/comparisons/chatgpt-vs-claude-vs-gemini, accessed 2026-07-07, third-party, not primary --> This particular claim comes from a third-party comparison blog, not an Anthropic/OpenAI/Google primary source — flagging accordingly.

---

## Part 2 — Claude's surfaces (the different ways to use Claude)

### Claude on the web (claude.ai in a browser)

- The basic entry point: sign in at claude.ai and chat.
- Free tier exists; paid tiers (Pro, Max, Team, Enterprise) unlock higher usage limits and more capabilities.
- **Projects** exist here: self-contained workspaces with their own chat histories, uploaded documents/knowledge base, and custom instructions that apply only within that project. Projects are available to all users including free accounts (free tier capped at 5 projects). Each project has its own separate memory. <!-- src: https://support.claude.com/en/articles/9517075-what-are-projects and .../9519177-how-can-i-create-and-manage-projects, accessed 2026-07-07 -->
- As of July 2026, **Cowork is also now accessible from claude.ai on the web** (in beta) — the same message box lets you pick "Chat" or "Cowork." See Cowork section below. <!-- src: support.claude.com/en/articles/13345190, accessed 2026-07-07 -->
- Web chat by itself does **not** have direct access to files on your computer — you upload files manually into a conversation or project.

### The Claude desktop app

- A native app for macOS, Windows, and Linux (beta) — download at claude.com/download. <!-- src: support.claude.com/en/articles/10065433-install-claude-desktop, accessed 2026-07-07 -->
- Available to all Claude users, including free tier, for basic chat — same models and Projects feature as the website.
- What it adds over the plain website, per official/near-official sources:
  - **MCP (Model Context Protocol) connections** — lets Claude connect to local tools, files, and services in ways the browser alone cannot.
  - **Desktop Extensions** — let Claude interact with local files, and (with permission) more of the computer.
  - As of mid-2026 the desktop app's interface has three tabs: **Chat**, **Cowork**, and **Code** — chat for conversation, Cowork for longer agentic/file-based work, Code for software development (mirrors the terminal-based Claude Code experience inside the app). <!-- confidence: medium — this three-tab layout was described in a third-party comparison (mindstudio.ai) reflecting the claude.com/product/claude-code page's own UI screenshots; treat exact tab-naming as indicative, not scripture -->
  - Required for **local file access, browser use (Claude in Chrome), and computer use** even when a Cowork session itself runs remotely on Anthropic's servers — the desktop app is the bridge that lets a cloud-run Cowork session reach things on your machine. <!-- src: support.claude.com/en/articles/13345190, accessed 2026-07-07, official -->

### Claude Cowork

- **What it is**: Anthropic's agentic tool that takes on multi-step knowledge work and executes it end-to-end, rather than responding to one prompt at a time. Per Anthropic's own product page: "Claude Cowork is a system built by Anthropic that executes multi-step knowledge work on a user's behalf, including research synthesis, document preparation, and file management. It is not a chat assistant." <!-- src: https://www.anthropic.com/product/claude-cowork, accessed 2026-07-07, official, this is the meta-description Anthropic itself wrote -->
- **Who it's for**: explicitly non-developers. Anthropic's own FAQ: "Anyone whose workday includes tasks that are time-consuming but not technically complex. Researchers, analysts, operations teams, legal professionals, finance teams: people who work with documents, data, and files every day and would rather spend their time on the judgment calls than the assembly." <!-- src: anthropic.com/product/claude-cowork, accessed 2026-07-07, official --> Anthropic notes it originated from observing non-technical internal teams (Marketing, Data) bypassing chat in favor of Claude Code for its multi-step execution power — Cowork is "the same capability with a simplified experience" for that audience.
- **Status as of July 2026**: Described as a "research preview" / feature preview in earlier coverage (Jan 2026 launch), but the official support article (updated as of this research) now describes it as generally available on **all paid plans** (Pro, Max, Team, Enterprise) via the Claude Desktop app, with **web and mobile access in beta**, rolling out gradually starting with the Max plan. So: desktop = shipped feature on paid plans; web/mobile = beta rollout in progress. <!-- src: support.claude.com/en/articles/13345190, accessed 2026-07-07, official, "updated today" per page --> Not available on the free tier.
- **What it can do** (official capability list):
  - **Direct local file access** — on desktop, Claude reads/writes local files without manual upload/download.
  - **Connectors/MCP** — same connector permission system as chat (Settings > Connectors); Cowork can use MCPs including Claude in Chrome for browser-based tasks (reading pages, filling forms, extracting data, navigating tabs).
  - **Sub-agent coordination** — Claude breaks complex work into subtasks and runs parallel workstreams, then synthesizes results.
  - **Scheduled tasks** — type `/schedule` in a Cowork task, or use the Scheduled sidebar, to have Claude run tasks automatically on a cadence, with no device needing to be online (tasks run remotely on Anthropic's servers).
  - **Professional outputs** — Excel spreadsheets with working formulas, PowerPoint decks, formatted documents (not just raw CSV/text).
  - **Projects within Cowork** — group related tasks into persistent workspaces with their own files, instructions, and memory (separate from web-chat Projects — see relationship note below).
  - **Plugins** — bundle skills, connectors, and sub-agents into installable packages that customize Cowork for a role/team.
  - Runs remotely (in beta) on Anthropic's servers in an isolated environment; work continues even if you close your laptop, and sessions/files follow your account across desktop, web, and mobile. When a task needs something local (a file, your browser), Claude reaches it through the open, connected Claude Desktop app.
  - Two permission modes: **"Ask before acting"** (approve each action) and **"Act without asking"** (runs through steps without pausing) — but Cowork always asks explicit permission before permanently deleting files, regardless of mode.
- **Current limitations** (officially documented, July 2026): chat memory doesn't yet carry into Cowork sessions (memory works only within Cowork Projects); no session/artifact sharing with others yet; some features (live artifacts, plugins with local MCP servers) work only through the desktop app. <!-- src: support.claude.com/en/articles/13345190, accessed 2026-07-07, official -->
- Usage note: Cowork consumes more of your plan's usage allocation than regular chat, since multi-step/compute-intensive tasks use more tokens.

### Claude Code

- **What it is**: Anthropic's agentic coding tool, built for developers, that "lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows... through natural language commands." <!-- src: github.com/anthropics/claude-code (official Anthropic repo description), accessed 2026-07-07 --> Anthropic's own product page: "Work with Claude directly in your codebase. Build, debug, and ship from your terminal, IDE, Slack, web, and more." <!-- src: claude.com/product/claude-code, accessed 2026-07-07, official -->
- **Access surfaces**: terminal/CLI (`curl -fsSL https://claude.ai/install.sh | bash`), native extensions for VS Code and JetBrains IDEs, a web version (claude.ai/code), iOS/Android apps, GitHub Actions integration, and a Slack app. Also available inside the Claude Desktop app's "Code" tab.
- **What it does**: reads/maps entire codebases via agentic search (no manual context-file selection needed), makes multi-file edits, runs terminal commands, integrates with GitHub/GitLab to turn issues into PRs (read issue → write code → run tests → submit PR), and — per the site's "latest feature announcements" as of mid-2026 — supports "Dynamic workflows" (parallel subagents, self-checking work, announced May 28, 2026), "Agent view" (a session-management dashboard, May 11, 2026), "Routines" (schedule-or-trigger automations, Apr 14, 2026), and "Computer use" (opening apps, navigating browsers, running dev tools, Mar 23, 2026). <!-- src: claude.com/product/claude-code, accessed 2026-07-07, official blog links cited on page -->
- **Cost**: included in Pro ($17–20/mo) and Max plans ($100 or $200/mo tiers), or via Team/Enterprise premium seats, or a Claude Console (API) account. <!-- src: claude.com/product/claude-code pricing section, accessed 2026-07-07, official; note prices/plans "subject to change at Anthropic's discretion" per the same page -->
- Distinctly **developer-oriented** — the natural-language interface is the same idea as Cowork, but the target user, default working directory (a code repo), and typical outputs (code, PRs, tests) differ.

### How the surfaces relate to each other

- **Chat (web/desktop/mobile)**: cannot see your local files unless you manually upload them into a conversation or a Project's knowledge base. No standing access to your filesystem.
- **Cowork (web/desktop/mobile, beta on web/mobile)**: CAN see and write to local files, but only on **desktop**, and only in folders you explicitly grant access to — and the Claude Desktop app must be open/connected even though the actual task execution happens remotely on Anthropic's servers. Cowork on web/mobile alone (without a connected desktop app) cannot reach local files, your browser, or "computer use" features.
- **Claude Code**: sees your local codebase directly when run from the terminal or IDE (this is the original, developer-first version of the "local file access" idea); also accessible remotely via web/mobile/Slack for triggering or monitoring work.
- **Projects**: exist in **two separate places** — (1) web/desktop/mobile **chat** Projects (self-contained chat workspaces with a knowledge base, available since well before Cowork, free-tier eligible up to 5), and (2) **Cowork** Projects (workspaces that group related agentic *tasks* with their own files/instructions/memory — a newer, separate concept introduced with Cowork). They are related in spirit (grouping context) but are documented and built as distinct features — do not assume uploading to a chat Project's knowledge base makes those files visible to a Cowork task, or vice versa, without checking. <!-- flagged as something to verify hands-on if precise interop matters -->
- Bottom line for a beginner: **plain chat = manual file upload only; Cowork and Claude Code = can reach files/apps directly, with different audiences (general knowledge work vs. code) and different default environments (remote-with-desktop-bridge vs. local terminal).**

---

## Sources

- [Get started with Claude Cowork — Claude Help Center](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) (official, accessed 2026-07-07)
- [Claude Cowork — anthropic.com product page](https://www.anthropic.com/product/claude-cowork) (official, accessed 2026-07-07)
- [Claude Code — claude.com product page](https://claude.com/product/claude-code) (official, accessed 2026-07-07)
- [Install Claude Desktop — Claude Help Center](https://support.claude.com/en/articles/10065433-install-claude-desktop) (official, accessed 2026-07-07)
- [What are projects? — Claude Help Center](https://support.claude.com/en/articles/9517075-what-are-projects) (official)
- [How can I create and manage projects? — Claude Help Center](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) (official)
- [GitHub — anthropics/claude-code](https://github.com/anthropics/claude-code) (official Anthropic repo)
- [Introducing GPT-5.5 — OpenAI](https://openai.com/index/introducing-gpt-5-5/) (official, accessed 2026-07-07)
- [Previewing GPT-5.6 Sol — OpenAI](https://openai.com/index/previewing-gpt-5-6-sol/) (official, accessed 2026-07-07)
- [OpenAI releases GPT-5.5 Instant — TechCrunch](https://techcrunch.com/2026/05/05/openai-releases-gpt-5-5-instant-a-new-default-model-for-chatgpt/) (third-party, accessed 2026-07-07)
- [Google I/O 2026 Gemini coverage — TechCrunch](https://techcrunch.com/2026/05/19/google-updates-its-gemini-app-to-take-on-chatgpt-and-claude-at-io-2026/) (third-party, accessed 2026-07-07)
- [Google AI announcements from June 2026 — blog.google](https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-june-2026/) (official Google, accessed 2026-07-07)
- [ChatGPT vs Claude vs Gemini (June 2026) — morphllm.com](https://www.morphllm.com/comparisons/chatgpt-vs-claude-vs-gemini) (third-party comparison, accessed 2026-07-07)
- [ChatGPT vs Claude vs Gemini: Which AI Is Actually Best in 2026? — Towards AI](https://pub.towardsai.net/chatgpt-vs-claude-vs-gemini-which-ai-is-actually-best-in-2026-59a50c70dcdb) (third-party, accessed 2026-07-07)
- [Claude Desktop App vs Terminal — MindStudio](https://www.mindstudio.ai/blog/claude-desktop-app-vs-terminal-agentic-work) (third-party, accessed 2026-07-07)

---

## Open questions / unconfirmed

- **Exact current default Claude model** as of July 2026 is unclear from search alone — one third-party source said "Claude Sonnet 4.6" as the Pro-plan default, another referenced "Claude Sonnet 4.5" for free tier, and Anthropic's own claude.com nav lists model family links for "Mythos," "Fable," "Opus," "Sonnet," "Haiku." **"Mythos" and "Fable" are not explained by any source found in this pass** — could be new model codenames, experimental products, or something else entirely. Needs a direct check of anthropic.com/claude/mythos and anthropic.com/claude/fable before stating anything about them in the guide.
- **Exact current GPT default model in ChatGPT** and **exact current Gemini default model** are both moving targets — OpenAI shipped GPT-5.5 (Apr 2026) then GPT-5.6 (Jun 2026) within this same year; Google announced Gemini 3.5 Flash at I/O 2026 (May) referencing "Gemini 3.1 Pro" as a prior baseline. Do not hard-code a specific "current model" number in the beginner guide without a same-day check — these change roughly monthly.
- **Precise interop between chat Projects and Cowork Projects** (whether files/knowledge overlap or are fully separate) is not spelled out clearly in official docs found so far — flagged above, worth a follow-up read of support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork.
- **Claude Cowork's exact rollout status** is a bit of a moving target even within the one official article: it says Cowork is available on "all paid plans" via desktop (per the FAQ language on anthropic.com) but also says web/mobile access is "beta... rolling out over the next several weeks starting with the Max plan" (per support.claude.com) — meaning a Pro-plan user's exact access may vary by surface as of this writing. Worth noting to the beginner reader rather than promising uniform availability.
- Could not fully verify the "three tabs (Chat/Cowork/Code)" desktop app description against a primary Anthropic support article — it's inferred from a third-party blog describing UI seen on the claude.com/product/claude-code marketing page. Treat as directionally right, not gospel.
- General "reputation/strengths" claims for all three assistants (e.g., "best for coding," "best for creative work") are drawn from third-party comparison blogs, not vendor-neutral benchmarks — flagged inline above; a future pass could pull specific benchmark citations (e.g., SWE-bench scores) directly from each vendor's own model announcement pages for firmer sourcing.
