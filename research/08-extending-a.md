# Extending Claude: Skills, Connectors/MCP, and Artifacts

Research notes for the "how to use Claude" guide. Compiled July 7, 2026, from official Anthropic sources (docs.claude.com / platform.claude.com, support.claude.com, claude.com). Facts that are subject to change (plan availability, beta status, UI paths) are labeled "as of July 2026."

---

## 1. Skills (Agent Skills)

### What a skill is

A **skill** is a folder of instructions, scripts, and resources that Claude loads dynamically — only when relevant — to perform better at a specific, specialized task. The core mechanism is called **progressive disclosure**: Claude doesn't read a skill into context all the time; it scans available skills, finds a relevant match, and loads only what's needed for that task, which keeps the main context window lean. <!-- src: https://claude.com/blog/skills accessed 2026-07-07 -->

Officially, Anthropic calls this the **"Agent Skills"** framework. As of December 18, 2025, Agent Skills was published as an **open standard** at agentskills.io, meaning a skill built for Claude can in principle be portable to other AI tools/platforms that adopt the same format. A reference Python SDK exists for platform builders. <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->

At minimum, a skill is a `SKILL.md` file containing:
- YAML frontmatter (top section) — at minimum a `description` field telling Claude *when* to use the skill.
- Markdown instructions Claude follows when the skill is invoked.

Skills can optionally bundle supporting files — templates, example outputs, reference docs, and **executable scripts** (skills "can include executable code for tasks where traditional programming is more reliable than token generation"). <!-- src: https://claude.com/blog/skills accessed 2026-07-07 -->

### How skills are invoked

Two ways, and most skills support both unless deliberately restricted:

1. **Automatic ("model") invocation** — Claude reads your request, matches it against the `description` of every available skill, and silently loads/uses the relevant one. No manual selection needed. You may see the skill referenced in Claude's visible reasoning/chain-of-thought as it works. <!-- src: https://claude.com/blog/skills accessed 2026-07-07 -->
2. **Manual invocation by name / slash command** — e.g., typing `/session-audit` or `/code-review` directly triggers that specific skill. In Claude.ai/Cowork you can also type "/" or click the "+" button to browse and select available skills. <!-- src: https://claude.com/resources/tutorials (Cowork plugins/skills search results) accessed 2026-07-07; https://code.claude.com/docs/en/skills accessed 2026-07-07 -->

A skill author can restrict which mode applies via frontmatter (Claude Code specifics, but same underlying open standard):
- `disable-model-invocation: true` — only a human can trigger it (`/name`); Claude won't auto-invoke it. Used for actions with side effects (deploys, sending messages).
- `user-invocable: false` — only Claude can invoke it; hidden from the `/` menu. Used for background knowledge that isn't a meaningful manual action.
<!-- src: https://code.claude.com/docs/en/skills accessed 2026-07-07 -->

### Where skills live

- **Claude apps (claude.ai / Cowork / Desktop):** Skills appear via Settings/Customize → Skills. Anthropic ships pre-built skills (e.g., enhanced Excel, Word, PowerPoint, PDF document creation) available to all users; users can also build **custom skills**, and Team/Enterprise Owners can **provision skills organization-wide** so they appear automatically for every team member. A **Skills Directory** also features partner-built skills (e.g., from Notion, Figma, Atlassian) designed to work with those partners' MCP connectors. Skills require "Code execution and file creation" to be enabled in Settings > Capabilities. <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->
- **Claude Code:** Skills live as `SKILL.md` files in specific folders depending on scope:
  | Location | Path | Applies to |
  |---|---|---|
  | Enterprise (managed) | managed settings | all users in the org |
  | Personal | `~/.claude/skills/<skill-name>/SKILL.md` | all your projects |
  | Project | `.claude/skills/<skill-name>/SKILL.md` | this project only |
  | Plugin | `<plugin>/skills/<skill-name>/SKILL.md` | wherever the plugin is enabled |
  
  Note: Claude Code's older "custom commands" (`.claude/commands/*.md`) have been **merged into skills** — both produce a `/command-name` and continue to work; skills just add optional extras (a whole directory of supporting files, frontmatter controls, auto-invocation). <!-- src: https://code.claude.com/docs/en/skills accessed 2026-07-07 -->
- **Plugins:** A plugin can bundle a `skills/` directory (plus agents, hooks, MCP servers) as one installable package. Installing a plugin in Claude.ai/Cowork or Claude Code adds its skills to your `/` menu automatically. <!-- src: https://code.claude.com/docs/en/skills; WebSearch Cowork skills/plugins results accessed 2026-07-07 -->

### You can create your own

Anthropic explicitly supports self-authored skills across every surface:
- In Claude apps, the built-in **"skill-creator" skill** walks you through it interactively — Claude asks about your workflow, generates the folder structure, writes `SKILL.md`, and bundles resources, with no manual file editing required. <!-- src: https://claude.com/blog/skills accessed 2026-07-07 -->
- In Claude Code, you hand-author (or ask Claude to author) a `SKILL.md` in one of the folders above; Claude Code also has a `skill-creator` plugin (installable via `/plugin install skill-creator@claude-plugins-official`) that adds an eval/benchmark loop for iterating on a skill's quality and trigger accuracy. <!-- src: https://code.claude.com/docs/en/skills accessed 2026-07-07 -->
- Skill creation requires no coding for simple text-instruction skills; scripts are optional for more advanced functionality. <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->

### Skills vs. other Claude features (official framing)

- **Skills vs. Projects:** Projects give Claude static background knowledge always loaded in that project's chats. Skills are dynamic — they activate only when relevant, and work everywhere (not scoped to one project). <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->
- **Skills vs. MCP:** MCP connects Claude to external services/data (the "access"). Skills are procedural knowledge — instructions for *how* to do a task well. The two combine: MCP gives Claude the tool, a skill teaches it how to use that tool effectively (e.g., a Notion skill paired with the Notion MCP connector). <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->
- **Skills vs. custom instructions:** Custom instructions apply broadly/always; skills are task-specific and load only when relevant. <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->

### Beginner examples

- Anthropic's own document-creation skills: turning a request into a properly formatted Excel spreadsheet (with formulas), a Word doc, a PowerPoint deck, or a fillable PDF — these fire automatically when you ask for that kind of output. <!-- src: https://claude.com/blog/skills accessed 2026-07-07 -->
- A personal "session audit" skill, invoked as `/session-audit` (or similar name), that scans a chat/session for uncaptured decisions or preferences and proposes where to save them — a manual-invocation, task-content style skill.
- A "summarize my uncommitted git changes" skill in Claude Code that pulls a live `git diff` into the prompt and gets a two-to-three-bullet summary — triggers either by asking "what did I change?" or by typing `/summarize-changes`. <!-- src: https://code.claude.com/docs/en/skills accessed 2026-07-07 -->
- Brand-guideline or company-template skills: "apply our brand style to this deck," "format this as our standard meeting notes," "create a ticket in our JIRA/Asana/Linear conventions." <!-- src: https://support.claude.com/en/articles/12512176-what-are-skills accessed 2026-07-07 -->

---

## 2. Connectors / MCP

### Plain-English explanation

**MCP (Model Context Protocol)** is an **open standard that Anthropic created** for connecting AI applications to external tools and data sources — think of it as a universal adapter that lets Claude plug into things like Gmail, Google Drive, Slack, Notion, GitHub, and Google Calendar. <!-- src: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp accessed 2026-07-07 -->

In the Claude product, an individual MCP-based integration you turn on is called a **connector**. "Connectors let Claude access your apps and services, retrieve your data, and take actions within connected services." <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

### How a normal user adds a connector

Two categories:

**1. Directory connectors** (Anthropic-reviewed, pre-built) — browsed via the **Connectors Directory**:
- From a chat: click the "+" button (or type "/") → hover "Connectors" → "Manage connectors" → click "+" next to Connectors → browse/select.
- From settings: Customize → Connectors → click "+" → browse by category or full list.
- Click a connector, review its description/capabilities, click "Connect"/"Install," and follow the authentication (typically OAuth) prompts.
<!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

Available on **Claude, Cowork, Claude Desktop, and Claude Mobile (iOS/Android)** for web-based connectors; desktop extensions are Claude Desktop-only. Directory connectors also work in Claude Code and via the API through the "MCP Connector." <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

**2. Custom connectors** (any MCP server, not necessarily Anthropic-reviewed) — for Pro/Max: Customize → Connectors → "+" → "Add custom connector" → enter the server's URL (optionally OAuth client ID/secret) → Add → Connect. As of July 2026 this is described as **"currently in beta."** Free-plan users are limited to **one** custom connector. <!-- src: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp accessed 2026-07-07 -->

For Team/Enterprise, an Owner/Primary Owner must first enable a connector at the org level (Organization settings > Connectors); individual members then authenticate themselves — enabling doesn't automatically grant access to everyone. <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

Once connected, you turn a connector on for a given conversation via the same "+"/"/" → "Connectors" menu, toggling the specific services you want active. Claude can also auto-suggest bringing in a connected app when it fits your request, without you naming it. <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

### What a connector enables

- Claude can **read/search** data in the connected tool (e.g., search your Google Drive, view Linear issues) and, depending on granted permissions, **take actions** (e.g., create a Linear issue, send a Slack message, draft in Gmail).
- **Claude inherits the connecting user's own permissions** in the source system — if you can't see a file/channel/record there, Claude can't reach it through the connector either. <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->
- Some connectors are **"Interactive"** (badge in the directory) — they can render live interfaces (dashboards, task boards, design tools) directly inside a Claude conversation, either as inline cards or a fullscreen view, not just text responses. <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities and https://support.claude.com/en/articles/11175166 accessed 2026-07-07 -->
- Team/Enterprise Owners can restrict actions per connector org-wide — e.g., allow read-only Gmail search but block sending, or allow reading Drive files but not creating/editing them. This works alongside the source system's own permissions and can only narrow access, never grant more than the source system allows. <!-- src: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities accessed 2026-07-07 -->

### Desktop app + Cowork context

- Custom connectors (remote MCP) are available on **Claude (web), Cowork, and Claude Desktop**, all on Free/Pro/Max/Team/Enterprise (beta, as of July 2026).
- Important nuance: even though Cowork and Claude Desktop run locally on your machine, a **custom (remote) connector is actually brokered through Anthropic's cloud infrastructure** — the connection to your MCP server originates from Anthropic's servers, not your computer's network. This means your MCP server must be reachable over the public internet (or you must allowlist Anthropic's IP ranges if it's behind a firewall). <!-- src: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp accessed 2026-07-07 -->
- **Local MCP servers** (configured via `claude_desktop_config.json`) are a separate, older mechanism specific to Claude Desktop that does use your local machine's network — but this local mechanism is **not available in Cowork or claude.ai** (web). <!-- src: same, accessed 2026-07-07 -->
- Artifacts (see section 3) can also connect to MCP servers/connectors directly, on Pro/Max/Team/Enterprise. <!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

### Safety / permission model

- Data transfers are encrypted; **you can only sync content you already have permission to view in the source system.**
- Connected services process data on their own infrastructure/terms, which may be outside the US — separate from any Claude-side "US-only inference" setting.
- **Custom connectors are not verified by Anthropic** — connecting one grants Claude the ability to access and potentially modify data in that service per your account's permissions. Guidance: only connect to servers/organizations you trust; review requested OAuth permission scopes carefully; be aware malicious MCP servers could embed hidden "prompt injection" instructions (Claude has built-in mitigations but isn't foolproof); watch for tool behavior changing unexpectedly after a server update.
- You can revoke a connector's access anytime (disconnect in Claude's settings or the third-party service's own security settings).
- When Claude is about to use a connector's tool, you'll typically see a tool-approval prompt; review these carefully and only choose "Allow always" for tools/servers you trust to run unsupervised.
- Suspected malicious MCP servers can be reported to Anthropic's vulnerability disclosure program (HackerOne).
- On Team/Enterprise: connector access permissions are enforced per-user (each person authenticates individually); connectors are only available inside **private** projects; and chats with synced connector content can't be shared.
<!-- src: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp and https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities, both accessed 2026-07-07 -->

### Beginner examples

- Connect Gmail/Google Drive so Claude can search and summarize your inbox or find a document, without you copy-pasting content in.
- Connect Slack so Claude can post a message or summarize a channel.
- Connect Linear/Asana/JIRA so you can say "create a ticket for this bug" and Claude creates it directly in your project tracker.
- Connect Notion so Claude can read and update pages inside a workspace (this pairs especially well with a Notion-specific skill, per Anthropic's own skills-vs-MCP framing above).

---

## 3. Artifacts

### What Artifacts are

Artifacts are a **dedicated side window**, separate from the main chat, where Claude puts "substantial, standalone" content it creates — so you can view it, keep working with it, and come back to it later without scrolling through chat history. <!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

Claude creates an artifact when content meets criteria like:
- It's significant and self-contained (typically **over 15 lines**).
- You're likely to want to edit, iterate on, or reuse it outside the conversation.
- It's a complex piece of content that stands on its own without extra chat context.
- It's something you'd want to refer back to later.
<!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

Common artifact content types, per the Help Center:
- Documents (Markdown or plain text)
- Code snippets
- Single-page HTML websites
- SVG images
- Diagrams and flowcharts
- Interactive React components
<!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

(Note: the guide's brief also mentions HTML pages and React apps specifically — both are explicitly confirmed in the official list above; "SVG diagrams" maps to the official "SVG images" and "Diagrams and flowcharts" entries.)

### How you trigger them

- Mostly **automatic**: you don't need special phrasing — if what you ask for produces content matching the criteria above (e.g., "write me a one-page HTML landing page," "build a React component for X," "draw a flowchart of this process"), Claude opens it in the artifact panel on its own.
- **Availability gate (as of July 2026):** Artifacts now require **"Code execution and file creation"** to be toggled on in Settings > Capabilities (Free/Pro/Max) or Organization settings > Capabilities (Team/Enterprise) — Anthropic states they "no longer support artifacts without" this enabled. <!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->
- Available on **Free, Pro, Max, Team, and Enterprise** plans in Claude and Claude Desktop; also available in **Claude Code** (on Team and Enterprise plans there), where Claude Code can publish live session output — e.g., a PR walkthrough or investigation timeline — as a shareable page at a private URL. <!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

### Why they're useful (what you can do once created)

- **Edit and iterate:** ask Claude to modify the artifact directly; for Markdown docs you can highlight text and click "Edit with Claude" to change just that section in place; a version selector lets you flip between prior versions.
- **View/export:** see the underlying code, copy to clipboard, or download the file.
- **Multiple artifacts per conversation:** open several, switch between them, and pick which one Claude should update next.
- **Publish and share:** artifacts you create don't auto-save to your library — open one and click "Publish" to add it to your dedicated Artifacts section (claude.ai/artifacts), from which you can also share publicly or embed on a website.
- **AI-powered artifacts:** you can build an artifact that itself calls Claude's intelligence (an embedded, text-based API) — e.g., a coaching tool, a game, a Q&A app. Anyone who opens a shared AI-powered artifact uses it via their **own** Claude account/subscription — free to the creator, no API keys needed, whether it's used by 10 people or 10,000.
- **MCP integration:** artifacts (Pro/Max/Team/Enterprise) can connect to external services via MCP — e.g., an artifact that reads/writes to Asana, Google Calendar, or Slack, or to any custom MCP server you've configured. Each user must approve/authenticate MCP access to an artifact independently, even for a shared artifact.
- **Persistent storage:** published artifacts (Pro/Max/Team/Enterprise) can store data across sessions — personal (private per-user, like a journal) or shared (everyone sees the same data, like a leaderboard) — up to a 20 MB, text-only limit per artifact.
<!-- src: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them accessed 2026-07-07 -->

### Beginner examples

- Ask Claude to "build me a simple expense tracker" → Claude writes an interactive HTML/React artifact you can actually use and edit further, right in the side panel.
- Ask for "a flowchart of our approval process" → Claude renders it as an SVG/diagram artifact you can view, tweak, and export.
- Ask Claude to draft a longer document (a proposal, a set of meeting notes) → it opens as an editable Markdown artifact instead of being buried in chat, and you can highlight-and-edit specific passages.
- Ask for "a quick calculator for X" → Claude can produce a small interactive app-like artifact, no coding needed from you.

---

## Sources

- [Agent Skills - Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Introducing Agent Skills | Claude by Anthropic (blog)](https://claude.com/blog/skills)
- [What are skills? | Claude Help Center](https://support.claude.com/en/articles/12512176-what-are-skills)
- [Extend Claude with skills - Claude Code Docs](https://code.claude.com/docs/en/skills)
- [Use skills in Claude | Claude Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [How to create custom skills | Claude Help Center](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
- [Equipping agents for the real world with Agent Skills | Anthropic Engineering](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [Use connectors to extend Claude's capabilities | Claude Help Center](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- [Get started with custom connectors using remote MCP | Claude Help Center](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Getting Started with Local MCP Servers on Claude Desktop | Claude Help Center](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)
- [MCP connectors | Claude Help Center](https://support.claude.com/en/articles/14503689-mcp-connectors)
- [MCP connector - Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [What are artifacts and how do I use them? | Claude Help Center](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)
- [Share session output as artifacts - Claude Code Docs](https://code.claude.com/docs/en/artifacts)
- [Publish and share artifacts | Claude Help Center](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)
- [Browse skills, connectors, and plugins in one directory | Claude Help Center](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory)
- [Use plugins in Claude | Claude Help Center](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)
- [Customize Cowork with plugins | Claude by Anthropic (blog)](https://claude.com/blog/cowork-plugins)

---

## Open questions / unconfirmed

- **Custom-connector beta status**: The "Get started with custom connectors using remote MCP" article (updated April 2, 2026) still labels custom connectors "currently in beta" as of the access date (2026-07-07). Could not confirm whether this has since exited beta — flag as "beta, as of July 2026" and re-verify before publishing if currency matters.
- **Exact current list of Anthropic-maintained pre-built skills** (beyond Excel/Word/PowerPoint/PDF) was not exhaustively enumerated from primary sources in this pass — the GitHub repo (github.com/anthropics/skills) is referenced as the canonical list but wasn't fetched directly.
- **Mobile custom-connector support**: noted as "beta" ("Installing connectors on mobile is currently in beta—Claude Desktop and web remain the primary path") — exact scope of what's supported on iOS/Android wasn't independently verified beyond this one line.
- **Artifacts "Code execution and file creation" gating** is a relatively recent requirement per the Help Center wording ("We no longer support artifacts without...") — the exact date this changed was not stated on the page and wasn't independently dated.
- **Cowork-specific skill file locations** (i.e., whether Cowork uses the same `~/.claude/skills` convention as Claude Code, or a different mechanism) were not explicitly documented in the sources found — Cowork appears to surface skills via the in-app "+"/"/" menu and Customize > Skills UI (same as claude.ai) rather than a filesystem path exposed to the user; this should be double-checked against a dedicated Cowork skills article if one exists.
- All plan-availability details (Free/Pro/Max/Team/Enterprise splits) are current as of the July 2026 access date and should be re-verified if this guide is republished later, since Anthropic changes plan feature gating frequently.
