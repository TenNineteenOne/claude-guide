# Research notes: Files & images, Web search & Research mode, Projects, Native memory

Researched: 2026-07-07. Sources: support.claude.com, docs.claude.com, platform.claude.com, anthropic.com (official only). Facts that can change over time are labeled "as of July 2026."

---

## 1) Files & images (vision)

### What Claude can do with uploads
Claude can read and analyze uploaded documents and images directly in a chat, or in a project's persistent Files section. Supported types (as of July 2026, per the official upload article, published/updated April 22, 2026):

- **Documents:** PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX (XLSX requires "code execution and file creation" to be enabled in account settings first)
- **Images:** JPEG, PNG, GIF, WebP

For PDFs specifically, Claude can analyze both text **and** visual elements — images, charts, graphics — as long as the PDF is under 100 pages. For PDFs between 100 and 1000 pages, Claude will only process the text (not visuals). For non-PDF documents (DOCX, TXT, etc.), Claude extracts **text only** — if they contain embedded images, Claude cannot read/interpret those images.

### How to upload (web chat)
1. Click the "+" button in the lower-left corner of the chat box.
2. Select "Add files or photos."
3. Choose files from your device, or drag-and-drop into the chat window.
4. Images can also be pasted directly from the clipboard.

Files can be uploaded to an individual chat (one-off) or to a project's **Files** section (persistent, reused across every chat in that project).

### Limits (as of July 2026)

**Chat uploads:**
- File size: 500 MB per file
- Number of files: up to 20 files per chat
- Image dimensions: up to 8000×8000 pixels

**Project files:**
- File size: 30 MB per file
- Number of files: unlimited, but total content must fit within Claude's context window (additional token limits may apply depending on extracted content length)
- Content type: text extraction only, except for multimodal PDFs

**Tips from the official article:**
- Images: use 1000×1000 px or larger for best results; avoid low-resolution images.
- PDFs: when referring to specific pages in conversation, use the PDF viewer's page numbers, not the page numbers printed on the document.
- Large documents: consider splitting into smaller sections if you hit limits.

*(Note: a separate WebSearch snippet cited "30MB per file" for web-interface uploads generally and "500MB/100GB org storage" for API uploads — the official Help Center article above is the more current and specific source for claude.ai chat/project limits and is what's reflected here.)*

### Cowork / Claude Code vs. web chat — files on your computer
This is a meaningful distinction for a beginner:

- **Web chat (claude.ai) is upload-only.** You must manually attach a file (drag-drop, "+" button, or clipboard paste) for Claude to see it. Claude cannot reach anything on your computer unless you upload it.
- **Claude Cowork (desktop) has direct local file access.** Per the official Cowork help article: *"On desktop, Claude can read from and write to your local files without manual uploads or downloads."* This requires the Claude Desktop app (macOS or Windows) to be open and connected — "these capabilities reach things on your computer, so they need the app even though your session runs remotely." Claude can only read/write files in folders you've explicitly connected/granted, and it asks permission before permanently deleting anything.
- **Claude Code** (the CLI) works directly against your local repository/filesystem from the terminal as its normal mode of operation; when running `claude --cloud` from a repo not connected to GitHub, Claude Code bundles the local repository (including uncommitted changes) and uploads it to the cloud session — the bundle must be under 100 MB, with automatic fallback to a smaller snapshot if needed.

**Practical framing for the guide:** web chat = "you hand Claude files"; Cowork/Code = "Claude can go get the files itself, from folders you've connected."

---

## 2) Web search & Research mode

### Web search (the everyday feature)
- **What it does:** Gives Claude access to real-time web content so it can answer questions beyond its training cutoff, with citations.
- **Models supported (as of July 2026):** Sonnet 5, Fable 5, Opus 4.8, Opus 4.7, Sonnet 4.6, Opus 4.6, Haiku 4.5.
- **Plan availability:** Anthropic's news post ("Claude web search now available globally on all plans") indicates broad rollout; the Help Center enable-article frames it as a toggle available to users, with Team/Enterprise requiring an Owner/Primary Owner to first enable it workspace-wide (Admin settings > Capabilities) before individual members can switch it on per-chat.
- **How to turn it on:** Click the slider/"+" icon in the lower-left of the chat input, find "Web search" in the dropdown, toggle on. Can be toggled off per-chat.
- **Citations:** "Every response includes citations, so you can easily verify sources yourself." Claude shows a search indicator while working, then provides a conversational response with direct citations, source links, and relevant quotes.
- **Web fetch:** When web search is toggled on, Claude can also fetch and analyze full content from specific URLs you paste in — this is a related but distinct capability ("web fetch"). Caution for free accounts: pasting a link to a long article pulls the *entire* article into context, consuming significant usage capacity.
- **Image results:** Web search can also surface and display images inline (powered by Bing) — no separate setting needed.
- **Limitations noted officially:** search availability may vary by connectivity; links occasionally don't work; Claude may infer location from IP for localized results; usage counts toward daily/usage limits.

### Research mode (the deeper, agentic mode)
- **What it does:** "Research transforms how Claude finds and analyzes information. Claude operates agentically, conducting multiple searches that build on each other while determining exactly what to investigate next. It explores different angles of your question automatically and works through open questions systematically." Delivers a thorough, cited report/answer "in minutes."
- **Plan availability (as of July 2026, per official article dated June 2, 2026):** Paid plans only — Pro, Max, Team, or Enterprise. Available on Claude web, Claude Desktop, and Claude Mobile.
- **Prerequisite:** Web search must be turned on for Research to function.
- **How to enable:** Click "+" button bottom-left of chat, select "Research." A blue indicator appears at the bottom of the chat window; click again to disable.
- **Scope of investigation:** Once on, Claude researches across **both** the live web **and** your connected internal context — e.g., Gmail, Google Calendar, and Google Docs, when those connectors are enabled.
- **Usage/limits:** Research is subject to the same usage limits as standard conversations, but tends to consume the budget faster because it retrieves many sources and produces longer, more comprehensive responses.
- **If it doesn't seem to be researching:** the official FAQ suggests explicitly prompting "Claude, please use the research tool to…" or "Pull relevant context from [source]."

### Beginner framing: which one to use
- **Web search** = quick, single-turn "what's the current X" lookup with citations baked into a normal chat reply.
- **Research** = "go dig across many sources (web + my connected apps) and come back with a synthesized, cited report" — higher latency, higher usage cost, meant for genuinely multi-source questions.

---

## 3) Projects — how to actually use one

### What a Project is (brief, since this section is about usage)
A Project is a self-contained workspace with its own chat history and knowledge base — a place to keep a curated set of files/context and instructions that every chat inside that project can draw on.

### Availability
- Projects are available to **all users, including free accounts**. Free users can create a maximum of **5 projects**.
- Enhanced project knowledge with RAG (see below) requires a **paid plan** (Pro, Max, Team, or Enterprise).

### How to actually use a Project — the four moving parts

**a) Project Knowledge (files/context).**
Upload relevant documents, text, code, or other files into the project's knowledge base. Claude uses this to understand background/context for *every* chat inside that project — you don't need to re-attach the same files chat after chat. (Project file limits: 30 MB/file, unlimited file count subject to total content fitting the context window — see Section 1.)

**b) Custom project instructions.**
You can define project-specific instructions to tailor how Claude responds inside that project — e.g., "use a formal tone," or "answer as a [role/industry] expert." These instructions apply automatically to every chat in the project, so you set them once instead of repeating yourself per-chat.

**c) Shared context across all chats in the project.**
Every chat started inside a project automatically has access to that project's knowledge files and instructions — this is the core mechanic that makes Projects useful: you don't re-explain background in each new chat.

**d) 200K project context window + RAG on paid plans.**
Each project includes a 200K-token context window ("the equivalent of a 500-page book") for its knowledge base. On paid plans, when a project's knowledge approaches that context limit, Claude automatically switches into Retrieval-Augmented Generation (RAG) mode, which expands effective capacity "by up to 10x while maintaining response quality" — so large knowledge bases don't hard-fail, they degrade gracefully into retrieval-based lookup rather than full-context stuffing.

**e) Each project has its own memory.**
Distinct from a project's uploaded knowledge files, each Project also has its **own separate memory space and dedicated project summary** — kept isolated from your general (non-project) memory and from other projects' memories. (Full detail in Section 4.)

**f) Collaboration (Team/Enterprise only).**
On Team/Enterprise, projects can be shared org-wide or with specific members, with two permission levels: "Can use" (chat + view, no edit) and "Can edit" (modify instructions/knowledge, add/remove members).

### Beginner guidance: when to make a Project
Based on the mechanics above, a Project makes sense when you have:
- A recurring topic/body of reference material you'll come back to across *multiple* chats (so you're not re-uploading/re-explaining each time).
- A consistent "mode" you want Claude in for a domain — a fixed tone, role, or set of ground rules (via custom instructions).
- Work that benefits from its own isolated memory — you don't want this topic's context bleeding into unrelated chats, or vice versa.

A single one-off chat with a couple of attached files doesn't need a project; a standing area of work (a specific client, a specific home-renovation project, a specific codebase) usually does.

---

## 4) Claude's built-in (native) memory

This is a distinct system from Projects' project-knowledge files and from any external file-based memory system — it is Claude's own automatic summarization of your conversation history.

### What it is
Per the official Help Center article: "Claude can now generate memory based on your chat history. With the addition of memory, Claude transforms from a stateless chat interface into a knowledgeable collaborator that builds understanding over time."

- **Availability:** Free, Pro, Max, Team, and Enterprise plans — on web, Claude Desktop, and Claude Mobile.
- **How it works — memory summary:** Claude automatically summarizes conversations and creates "a synthesis of key insights across your chat history (not including chats in projects)." This synthesis updates **every 24 hours** and is used as context for every new standalone (non-project) conversation.
- **Project memory is separate:** "Each project has its own separate memory space and dedicated project summary, so the context within each of your projects is focused, relevant, and separate from other projects or non-project chats." This is the per-project memory isolation mentioned in the prompt — confirmed by the same official article covering both Projects and memory.
- **What it stores:** Per the official article, Claude focuses on work-related context: your role/projects/professional context; communication preferences and working style; technical preferences and coding style; project details and ongoing work.

### Where to view/edit it
- **Settings > Capabilities** (`claude.ai/settings/capabilities`) — toggle memory on/off here.
- Click **"View and edit your memory"** (labeled "View and edit memory" in the Manage memory modal) to see exactly what Claude currently remembers.
- You can edit it two ways: (1) ask Claude directly in a chat to remember/forget something — updates apply immediately to your next conversation, no need to wait for the 24-hour synthesis; (2) click the pencil icon in the lower-left of the memory summary in the modal to add custom instructions directly.
- **Past-chat citations:** when Claude references a previous conversation via memory/search, you'll see a citation linking back to the original chat, with an option to delete that specific conversation.

### Turning it off
Clicking the memory toggle off surfaces two distinct options:
- **Pause memory:** Claude retains its existing memory but stops using it or creating new memories. Conversations that happen while paused are never retroactively summarized in, even if you re-enable later.
- **Reset memory:** Permanently and irreversibly deletes all memory, including project memories. Re-enabling afterward starts from a blank slate.

### Incognito / temporary chats — skip memory entirely
- Available to **all** plans (free through Enterprise).
- Starting a chat outside a project shows a ghost icon in the upper-right corner; clicking it opens an incognito chat — a temporary conversation not saved to chat history.
- Claude will not pull information from incognito chats when searching past chats, and incognito conversations are never summarized into memory.
- Caveat for Enterprise/Team: incognito chats are still included in standard data exports and follow the org's data retention policy (Enterprise: retained ≥30 days for safety purposes even though hidden from the user's own chat history/search).

### Distinct related feature: "search past chats"
Worth flagging as a beginner might conflate it with memory — it's a separate but related capability on the same Settings > Capabilities page:
- Lets Claude search through your previous conversations (RAG-based) when you ask things like "what did we discuss about X" — shown as a visible tool call in the chat.
- Available on paid plans only (Pro, Max, Team, Enterprise).
- Scoped: can search all non-project chats, or within a specific project (project searches stay confined to that project).
- Can be disabled independently via the "Search and reference chats" toggle in Settings > Capabilities > Preferences.
- Not available at all if an Enterprise org uses customer-managed encryption keys (conversation content is encrypted, so it can't be searched).

### Cowork-specific caveat (important, easy to miss)
Per the official Cowork article's "Current limitations" section: **"Memory: What Claude remembers about you in chat doesn't carry into Cowork sessions yet. Within Cowork, memory is supported in projects only."** So a beginner using Cowork should know that general chat memory does not automatically apply inside Cowork tasks — only Cowork *project* memory does.

### Enterprise admin controls (brief, for completeness)
- Org-wide toggle "Generate memory from chat history" (Organization settings > Capabilities) — enabled by default; individual users manage their own settings underneath it unless an Owner disables it org-wide, which immediately and permanently deletes all users' memory synthesis data.
- Team plans have no org-level memory controls — only individual-level.

---

## Sources

- [Upload files to Claude | Claude Help Center](https://support.claude.com/en/articles/8241126-upload-files-to-claude) — updated April 22, 2026
- [Create and edit files with Claude | Claude Help Center](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- [Vision - Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/vision)
- [PDF support - Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- [Files API - Claude Docs](https://docs.claude.com/en/docs/build-with-claude/files)
- [Enable and use web search | Claude Help Center](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — updated "this week" as of fetch (~early July 2026)
- [Claude web search now available globally on all plans | Claude by Anthropic](https://www.anthropic.com/news/web-search)
- [Web search tool - Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)
- [Use research on Claude | Claude Help Center](https://support.claude.com/en/articles/11088861-use-research-on-claude) — dated June 2, 2026
- [When should I use web search, extended thinking, and research? | Claude Help Center](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research)
- [Claude takes research to new places | Claude by Anthropic](https://claude.com/blog/research)
- [What are projects? | Claude Help Center](https://support.claude.com/en/articles/9517075-what-are-projects) — dated March 16, 2026
- [How can I create and manage projects? | Claude Help Center](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
- [Retrieval Augmented Generation (RAG) for Projects | Claude Help Center](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects)
- [How large is the context window on paid Claude plans? | Claude Help Center](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)
- [Use Claude's chat search and memory to build on previous context | Claude Help Center](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- [Import and export your memory from Claude | Claude Help Center](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude)
- [Use incognito chats | Claude Help Center](https://support.claude.com/en/articles/12260368-use-incognito-chats)
- [Get started with Claude Cowork | Claude Help Center](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) — "Updated today" as of fetch
- [Organize your tasks with projects in Claude Cowork | Claude Help Center](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork)
- [Use Claude Code on the web - Claude Code Docs](https://code.claude.com/docs/en/claude-code-on-the-web)

---

## Open questions / unconfirmed

1. **Exact web-search plan availability as of July 2026** — the Anthropic news post title says "available globally on all plans," but the Help Center article's Team/Enterprise instructions (Owner must enable workspace-wide first) imply admin gating still exists for org accounts. Free-plan availability and any remaining country restrictions were not independently re-confirmed beyond the news headline — worth a direct check of current free-plan chat UI if precision matters.
2. **Chat-upload file size limit discrepancy.** One WebSearch snippet (not independently fetched) cited "30MB per file" as the claude.ai web-interface limit; the officially fetched, dated (April 22, 2026) Help Center article states **500MB per file / 20 files per chat** for chat uploads and **30MB per file** for *project* files specifically. This note treats the fetched, dated article as authoritative and flags the discrepancy as likely a conflation of chat-upload vs. project-file limits in the other source, not a contradiction in Anthropic's actual current limits.
3. **Research mode's underlying model/token cost mechanics** — official docs say it "uses up your limits faster" but don't publish a precise multiplier or token budget; not independently verifiable from public docs.
4. **Whether Research mode is available to Free-plan users** — the dated article explicitly scopes Research to "paid Claude plans (Pro, Max, Team, or Enterprise)"; treat as current and confirmed, but flagging since some other Anthropic features have since expanded to free tiers post-launch and this could shift.
8. **"Sonnet 5" / "Fable 5" / "Opus 4.8" as the current model lineup** — pulled directly from the official web-search-enablement article's supported-models list; not cross-verified against a separate model-lineup page in this pass, so treat the specific model names/versions as accurate as of the fetch but not independently double-sourced.
5. **Image-count limits for chat uploads** beyond the general 20-files-per-chat cap were not separately broken out (i.e., whether images count differently from documents against that 20-file limit) — not explicitly stated in the fetched article.
6. **Cowork rollout status** — the Cowork article states it's "in beta on web and mobile, and rolling out over the next several weeks starting with the Max plan, with more plans to follow" — this is a moving target; exact plan availability by July 7, 2026 for non-Max paid plans is not fully confirmed from this pass.
7. **XLSX upload prerequisite** — confirmed that XLSX chat uploads require enabling "code execution and file creation" in account settings, but the exact settings-page path for that toggle was not independently fetched in this pass (only cross-referenced by title).
