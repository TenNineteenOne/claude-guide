# Chapter research: "Talking to Claude well"

Research date: 2026-07-07. All facts below are drawn from official Anthropic sources (docs.claude.com / platform.claude.com, support.claude.com, privacy.claude.com) unless otherwise flagged. Facts that can change over time are labeled "as of July 2026."

---

## Topic 1 — Prompting fundamentals for beginners

Primary sources: Anthropic's "Prompt engineering overview" and "Prompting best practices" pages (platform.claude.com/docs — the current home for what used to live at docs.anthropic.com; both URLs resolve to the same content family). These pages are written for API/developer users, so the notes below translate each technique into plain language for a non-technical chat user, with beginner example prompts (email, research, planning — no code).

### The core techniques (per Anthropic's own guidance)

1. **Be clear and direct.**
   Anthropic's guidance treats clarity as foundational — vague prompts force Claude to guess, and guesses are where mistakes creep in. Give Claude exactly what a new, smart employee would need: the goal, the context, and any constraints.
   - *Beginner translation*: Don't just say "help me write an email" — say who it's to, what it needs to accomplish, and how long it should be.

2. **Give context and state the goal.**
   Explaining *why* you want something (not just what) helps Claude make better judgment calls on ambiguous points, the same way a colleague performs better with context than with a bare instruction.

3. **Provide examples (multishot / few-shot prompting).**
   Per Anthropic's prompting best practices: examples are one of the most reliable ways to steer Claude's output format, tone, and structure. Guidance: **include 3–5 examples** for best results. Good examples are:
   - *Relevant* — mirror the actual use case closely
   - *Diverse* — cover edge cases so Claude doesn't overfit to one pattern
   - *Structured* — wrapped in `<example>` tags (or clearly separated) so Claude can tell them apart from instructions
   - *Beginner translation*: If you want Claude to write in your voice, paste 2–3 short samples of your own writing and say "match this tone."

4. **Ask for step-by-step thinking (chain-of-thought).**
   Anthropic's docs: for complex tasks like research, analysis, or problem-solving, "giving Claude space to think can dramatically improve its performance." Stepping through a problem reduces errors (especially in reasoning-heavy or multi-part tasks) and produces more coherent, better-organized output.
   - *Beginner translation*: Add "think through this step by step before giving your final answer" or "show your reasoning" to planning/decision prompts.

5. **Assign a role or audience (role prompting).**
   Setting a role focuses Claude's tone and behavior for the task — e.g., "you are an experienced contract lawyer reviewing this for a small business owner" — and can noticeably boost performance on domain-specific tasks by framing the expertise Claude should draw on.
   - This pairs naturally with **specifying the audience** for the output (who will read it), which is the flip side of the same technique.

6. **Specify format and length.**
   Telling Claude the desired output shape (bullet list, table, email, 3 paragraphs, under 200 words) removes guesswork and avoids a common beginner frustration — getting a wall of text when you wanted a short list, or vice versa.

7. **Break big tasks into steps (prompt chaining).**
   For multi-stage work, Anthropic's guidance favors breaking a large task into a sequence of smaller prompts rather than one mega-prompt — each step's output feeds the next. This is covered under "chain prompts" in the best-practices docs.
   - *Beginner translation*: Instead of "plan my entire home renovation," do it in stages — first "list the phases," then "estimate a timeline for phase 1," then "draft a budget for phase 1."

8. **Iterate and refine.**
   Prompting is treated as an empirical, iterative process in Anthropic's own docs (their guide assumes you'll test a first draft prompt against success criteria and refine it). For a casual chat user, the plain-English version is: your first prompt doesn't have to be perfect — tell Claude what's wrong with its answer ("shorter," "less formal," "add sources") and it will adjust.

9. **Put long reference material at the top, the actual ask at the bottom.**
   This is a specific, measured recommendation from Anthropic's long-context guidance: place long documents/inputs near the **top** of the prompt, above your instructions and query. Anthropic's docs state queries placed at the end can improve response quality by **up to 30%** in tests, especially with complex, multi-document inputs. For documents, wrapping each one in `<document>` tags (with source/title metadata) helps Claude keep them straight.
   - *Beginner translation*: If you're pasting in a long article, a set of notes, or several documents before asking a question, paste all the material first, then ask your question last, at the very end.

10. **(Supporting technique) Use simple structure/tags to separate parts of a long prompt.**
    Anthropic recommends XML-style tags (`<instructions>`, `<context>`, `<example>`, `<document>`) to help Claude parse prompts that mix instructions, background, and examples — reduces the model misreading where one part ends and another begins. For a beginner, this can be as simple as using clear headers or labeled sections ("Background:", "My question:") rather than literal XML.

### Before/after example prompts (non-technical, beginner-relatable)

**Email**
- Before: "Write an email to my landlord about the leak."
- After: "Write a short, polite email to my landlord (about 100 words). Context: there's a leak under the kitchen sink that's gotten worse over the past week and I'm worried about mold. Goal: get a repair scheduled this week. Tone: firm but friendly — we've had a good relationship for 3 years. End with two specific times I'm available this week: Tuesday after 5pm or Saturday morning."

**Research**
- Before: "Tell me about electric cars."
- After: "I'm a first-time car buyer trying to decide between a gas and an electric car for mostly city commuting (15 miles each way) in a cold climate. Act as a knowledgeable, unbiased consumer advisor. Walk through your reasoning step by step, covering total cost of ownership, cold-weather range loss, and charging access, then give me a short recommendation. Keep the final answer under 300 words with a 3-bullet summary at the top."

**Planning**
- Before: "Help me plan a birthday party."
- After: "Help me plan a 10-year-old's birthday party for ~15 kids, budget $300, at a public park (rain backup: our garage). Here's what I already have: [paste notes/venue confirmation email]. My question, using only the details above: build a checklist of everything I still need to book or buy, grouped by 'this week' vs. 'week of the party.'" *(Notice the long reference material — the notes — comes before the actual question, per Anthropic's own positional-bias guidance.)*

**Breaking a big task into steps (chaining)**
- Instead of one giant prompt ("plan my job search from scratch"), beginner is guided to run it as a short sequence:
  1. "List the 5–6 phases of a job search for someone changing careers into UX design."
  2. "For phase 1 (resume/portfolio), give me a step-by-step checklist."
  3. "Now draft an outline for the portfolio page based on this checklist."

---

## Topic 2 — Trust & judgment ("getting answers you can trust")

### Hallucinations — what they are, why they happen, how to reduce them

**What it is (official framing, support.claude.com, "Claude is providing incorrect or misleading responses. What's going on?", updated March 16, 2026):**
> "In an attempt to be a helpful assistant, Claude can occasionally produce responses that are incorrect or misleading. This is known as 'hallucinating' information, and it's a byproduct of some of the current limitations of frontier Generative AI models, like Claude."

**Why it happens (per the same page):**
- Claude may not have been trained on the most up-to-date information for some subject areas and "may get confused when prompted about current events."
- Claude "can display quotes that may look authoritative or sound convincing, but are not grounded in fact" — i.e., it can write things that look correct but are mistaken.
- Anthropic's developer docs (platform.claude.com, "Reduce hallucinations") add a third failure mode relevant to agentic/tool use: Claude can "hallucinate its capabilities" — i.e., claim to have done something (like sending an email or producing a document) that it didn't actually do. There's a dedicated support article on this: "Claude is producing links that don't work and falsely claiming that it has sent emails or produced external documents."

**Anthropic's explicit recommendation:**
> "Users should not rely on Claude as a singular source of truth and should carefully scrutinize any high-stakes advice given by Claude."
> "When working with web search results, users should review Claude's cited sources. Original websites may contain important context or details not included in Claude's synthesis."

**How to reduce hallucinations (from Anthropic's "Reduce hallucinations" developer guide — translated to plain-English tactics a chat user can actually use):**
1. **Give Claude explicit permission to say "I don't know."** Anthropic's own wording: "Explicitly give Claude permission to admit uncertainty. This simple technique can drastically reduce false information." *(Beginner phrasing: "If you're not sure, say so rather than guessing.")*
2. **Ask for sources/citations and ground answers in quotes.** For anything based on a document you provided, ask Claude to quote the exact passage it's basing a claim on; for anything Claude looked up, ask it to show the source. Anthropic explicitly recommends checking Claude's cited sources against the original page rather than trusting the summary alone.
3. **Ask Claude to verify its own claims.** Anthropic's guide suggests having Claude "verify each claim by finding a supporting quote after it generates a response. If it can't find a quote, it must retract the claim" — a beginner can approximate this by simply asking "can you double check that and show me where that came from?"
4. **Ask for step-by-step reasoning on anything important** (chain-of-thought) — stepping through logic can reveal faulty assumptions before they become a wrong final answer.
5. **For anything high-stakes** (medical, legal, financial, or anything where being wrong is costly), independently verify — this is Anthropic's own bar, not just caution.

### Knowledge cutoff and web search

**Official current cutoff dates** (support.claude.com, "How up-to-date is Claude's training data?", page marked "Updated this week" as of the July 7, 2026 fetch) — labeled **as of July 2026**, since Anthropic updates this page as new models ship:

| Model | Knowledge cutoff |
|---|---|
| Claude Sonnet 5 | January 2026 |
| Claude Fable 5 | January 2026 |
| Claude Opus 4.8 | January 2026 |
| Claude Opus 4.7 | January 2026 |
| Claude Sonnet 4.6 | August 2025 |
| Claude Opus 4.6 | August 2025 |
| Claude Haiku 4.5 | July 2025 |
| Claude Opus 3 | August 2023 |

Official framing: "These models may not be aware of events or information that occurred after their respective cutoff dates. If you ask about more recent events, the model may not have accurate information."

**Plain-English implication for the guide:** Claude's built-in knowledge has a horizon — anything after that date, it simply hasn't "read." For current events, prices, scores, news, or anything time-sensitive, the fix is to ask Claude to use **web search** (available in Claude chat) rather than relying on its trained-in memory. This is the same logic the Compendium's own CLAUDE.md encodes ("wiki first, live web second").

### Being careful with sensitive/private information

Not a single dedicated official page was found stating this as a standalone numbered rule the way the other topics are — flagging this as **partially unconfirmed** (see Open Questions). What's well-supported from the privacy pages fetched:
- Anthropic states it does **not sell user data to third parties** and uses automated tools to "filter or obfuscate sensitive data" in data it does handle.
- Regardless of Anthropic's own protections, the practical, common-sense guidance for a beginner (consistent with how careful users are generally advised to treat any AI tool) is: avoid pasting full account numbers, passwords, medical record numbers, or other irreversible-if-leaked identifiers into a chat unless necessary, and know that anything you type may be retained per the data-retention rules below.

### How Anthropic uses your data — training, incognito/temporary chats, settings

Sources: privacy.claude.com (Anthropic Privacy Center) and support.claude.com. **Note**: this article is specifically about consumer products (Claude Free, Pro, Max, and Claude Code sessions from those account types) — Team/Enterprise/API have separate, linked pages.

**Training — "Is my data used for model training?"** (privacy.claude.com, dated March 16, 2026):
Anthropic will use your chats/coding sessions to improve models if:
1. You opt in via the **"Improve Claude for everyone"** toggle (Settings → Privacy) — this is an **opt-in**, not opt-on-by-default, setting as of the current policy.
2. Your conversation is flagged for a safety review (may be used to train Safeguards-related detection models, per Anthropic's Usage Policy enforcement).
3. You explicitly opt in some other way (e.g., joining the Trusted Tester Program).

If you opt in, data used may include the whole conversation plus custom styles/preferences, and data from Claude for Chrome. It explicitly **excludes raw content from connectors** (e.g., Google Drive, remote/local MCP servers) unless that content was directly copied into the chat.

**How to check/change the setting:** Settings → Privacy → "Improve Claude for everyone" (also referred to elsewhere as "Help improve Claude"). Toggling off stops future chats from being used for training; it does not retroactively pull back data from training runs that already used it.

**Retention if you opt out / don't opt in:** Widely reported (via secondary sources, not independently re-confirmed on the primary retention page in this pass) as **30 days** standard retention. This specific number should be treated as **needing a direct-source re-check** — see Open Questions.

**Incognito chats** (support.claude.com, "Using incognito chats," dated April 9, 2026 — available to all plans: Free, Pro, Max, Team, Enterprise):
- Temporary conversations, **not saved to chat history** and **not used for training**, regardless of your "Improve Claude for everyone" setting.
- Claude will not pull from incognito chats when searching past conversations, and they're excluded from memory summaries.
- Still **retained for 30 days by default** (or longer under an Enterprise org's custom retention policy) — "not saved to history" is not the same as "immediately deleted."
- Cannot be converted to a regular chat, and cannot be reopened once closed.
- Only available for chats **outside of projects** (no incognito option inside a Claude Project as of this writing).
- On Team/Enterprise plans: incognito chats are still included in org data exports and the Compliance API.
- How to start one: new chat outside a project → click the ghost icon (top right) → interface shows a black border + "Incognito chat" label.

**Feedback (thumbs up/down):** if you use the feedback buttons, Anthropic stores the full related conversation (de-linked from your user ID) for up to 5 years and may use it for research/model training regardless of your other settings — a nuance worth a one-line mention since it's a common beginner action.

### Claude declining harmful requests (brief, non-scary framing)

Confirmed at a high level: Anthropic maintains a public **Usage Policy** (anthropic.com/legal/aup) that sets out prohibited uses, and Claude is designed to decline requests that would violate it. Secondary reporting (not independently pulled from a single canonical "why Claude declines" support page in this pass) describes Claude reasoning about the *whole conversation* rather than single messages in isolation, and erring toward asking a clarifying question rather than refusing outright when intent is ambiguous.
- **For the guide**: keep this brief and reassuring — Claude will decline clearly harmful requests (things that could hurt someone, break the law, etc.); this is a safety design choice, not a bug, and it's rare for it to affect normal day-to-day use. Recommend not over-indexing on this in the beginner chapter since the specific mechanics are Anthropic-internal and not the point of a "how to talk to Claude" chapter.

---

## Sources

- [Prompt engineering overview — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Prompting best practices — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Reduce hallucinations — Claude Platform Docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Claude is providing incorrect or misleading responses. What's going on? — Claude Help Center](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)
- [Claude is producing links that don't work and falsely claiming that it has sent emails or produced external documents. What's going on? — Claude Help Center](https://support.claude.com/en/articles/8241188-claude-is-producing-links-that-don-t-work-and-falsely-claiming-that-it-has-sent-emails-or-produced-external-documents-what-s-going-on)
- [How up-to-date is Claude's training data? — Claude Help Center](https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data)
- [Is my data used for model training? (Consumer) — Anthropic Privacy Center](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)
- [Using incognito chats — Claude Help Center](https://support.claude.com/en/articles/12260368-using-incognito-chats)
- [How do I change my model improvement privacy settings? — Anthropic Privacy Center](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) *(confirmed via search snippet; not independently re-fetched in full this pass — see Open Questions)*
- [How long do you store my data? — Anthropic Privacy Center](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) *(surfaced in search; not independently fetched this pass — see Open Questions)*
- [Updates to Consumer Terms and Privacy Policy — Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms)
- [Anthropic Usage Policy](https://www.anthropic.com/legal/aup)
- [Usage Policy Update — Anthropic](https://www.anthropic.com/news/usage-policy-update)

---

## Open questions / unconfirmed

1. **30-day default retention figure** — reported consistently across incognito-chat and secondary sources as the standard retention window when a user has not opted into training, but I did not independently fetch and directly quote the primary "How long do you store my data?" page (privacy.claude.com/en/articles/10023548) in full this pass. **Recommend a direct fetch/quote before publishing this specific number in the guide.**
2. **"Improve Claude for everyone" toggle — exact current default state and exact in-app label.** Search snippets and the training page confirm it's opt-in and describe the Settings → Privacy path, but the precise current UI copy ("Improve Claude for everyone" vs. "Help improve Claude" — both phrasings appeared across sources) wasn't confirmed from a single freshly-rendered settings screenshot. Likely just two names for the same toggle used inconsistently across help articles; worth a quick in-app check before the guide goes out.
3. **"Claude declines harmful requests" — mechanics.** I could not locate one single canonical, current support.claude.com or platform.claude.com page that plainly states, for an end user (not developer), "here's when and why Claude will decline a request." What I found was the Usage Policy itself (developer/policy-oriented) plus secondary commentary describing Claude's whole-conversation reasoning approach. For the guide's brief, non-scary framing, this is probably fine as a paraphrase, but it is **not a direct quote from an official source** the way the other claims are — flag this section as the weakest-sourced part of Topic 2.
4. **Model cutoff table volatility.** The knowledge-cutoff table is explicitly a moving target (the support page itself is dated "Updated this week" at time of fetch) — correctly labeled "as of July 2026" in the notes above; the guide should carry the same caveat and ideally link to the live page rather than hard-coding the table as permanent fact.
5. **Feedback-button 5-year retention** — confirmed directly from the primary training page, high confidence, no issue — noted here only because it's a fact worth double-checking hasn't changed if this research file is reused much later.
