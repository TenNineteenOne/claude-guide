# Claude Plans & Billing — Research Notes

**As of July 2026.** Pricing and plan details change often — re-verify against claude.com/pricing before publishing anything downstream that quotes a dollar figure.

---

## 1. Consumer / Team plans

### Free

| | |
|---|---|
| **Price** | $0 |
| **Who it's for** | Anyone trying Claude for the first time |
| **Models** | Claude's models with usage limits (specific model access not broken out separately from Pro on the pricing page; Free is capped more tightly than Pro) |
| **What's included** | Chat on web, iOS, Android, desktop; generate code and visualize data; write/edit/create content; web search; memory across conversations; create files and execute code; desktop extensions; connect Slack and Google Workspace via connectors (remote MCP); extended thinking for complex work |
| **Not included** | Claude Code, Claude Cowork, Claude Design, Claude Science, unlimited Projects, Research, Claude for Microsoft 365 (these start at Pro) |

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->

### Pro

| | |
|---|---|
| **Price** | $17/month billed annually ($200 up front), or $20/month billed monthly |
| **Who it's for** | "Everyday productivity" — individual power users |
| **Unlocks vs. Free** | More usage*; includes Claude Code; includes Claude Cowork; includes Claude Design; includes Claude Science; unlimited Projects (to organize chats and documents); access to Research; ability to use more Claude models; Claude for Microsoft 365 |

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->

### Max

| | |
|---|---|
| **Price** | Two tiers — **Max 5x**: $100/month; **Max 20x**: $200/month (web subscription pricing; mobile app pricing may differ) |
| **Who it's for** | Frequent/daily users who need to stay "in flow" without hitting session caps |
| **Unlocks vs. Pro** | Choose 5x or 20x more usage than Pro*; higher output limits for all tasks; early access to advanced Claude features; priority access at high-traffic times |
| **Billing** | Monthly only (no annual option confirmed for Max, unlike Pro) |
| **Usage mechanics** | 5x tier = 5x more usage *per session* than Pro; 20x tier = 20x more. Max plans also carry two **weekly** caps: one across all models, one specific to Sonnet-family models. Weekly reset happens at a fixed time assigned to your account (not on first use). Claude Code and claude.ai usage draw from the same shared Max allowance. |

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->
<!-- src: https://support.claude.com/en/articles/11049741-what-is-the-max-plan accessed 2026-07-07 -->

### Team

| | |
|---|---|
| **Price** | **Standard seat**: $20/seat/month billed annually ($25/month billed monthly). **Premium seat**: $100/seat/month billed annually ($125/month billed monthly, 5x more usage than Standard seats) |
| **Who it's for** | Teams of 5 to 150 (per the pricing page's own framing: "For teams of 5 to 150") |
| **Unlocks vs. Pro** | Includes Claude Code and Claude Cowork; Claude Design; Claude Science; connect Microsoft 365, @Claude, and more; enterprise search across the organization; central billing and administration; SSO; admin controls for remote/local connectors; enterprise deployment for the Claude desktop app; no model training on content by default; can mix and match seat types (Standard + Premium) |
| **Seat minimum** | The page markets Team as "for teams of 5 to 150" — this reads as a target range rather than an explicitly enforced minimum seat count on the pricing page itself. **Unconfirmed**: could not find an explicit "minimum N seats to sign up" statement distinct from that framing. Flag this if precision matters. |

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->

### Enterprise

| | |
|---|---|
| **Price** | "Seat price + usage at API rates" — $20/seat, then usage cost scales with model/task (i.e., metered on top of the seat fee). Available self-serve or sales-assisted. |
| **Who it's for** | Large businesses operating at scale |
| **Unlocks vs. Team** | All Team features, plus: admin-set user/org spend limits; role-based access with fine-grained permissioning; SCIM; audit logs; Compliance API; custom data retention controls; network-level access control; IP allowlisting; HIPAA-ready offering available; Claude Security (beta) |
| **Contract** | Enterprise (self-serve) is annual billing; Enterprise (sales-assisted) is also annual, with MSA/PO/custom terms available |

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->

### Education plan (adjacent, worth noting)

University-wide plan: discounted student/faculty access, academic research/learning mode with dedicated API credits, training and enablement resources. No public per-seat price found on the pricing page — routed to a "Learn more" / contact page.

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->

---

## Comparison table

| Plan | Price | Claude Code | Cowork | Projects | Connectors/MCP | Extended thinking | Priority access | Admin/SSO |
|---|---|---|---|---|---|---|---|---|
| **Free** | $0 | No | No | No (chats only, no Projects) | Yes (remote MCP, Slack/Google Workspace) | Yes | No | No |
| **Pro** | $17–20/mo | Yes | Yes | Yes (unlimited) | Yes | Yes | No | No |
| **Max 5x** | $100/mo | Yes (shared pool) | Yes | Yes | Yes | Yes | Yes | No |
| **Max 20x** | $200/mo | Yes (shared pool) | Yes | Yes | Yes | Yes | Yes | No |
| **Team Standard** | $20–25/seat/mo | Yes | Yes | Yes + sharing/collab | Yes + admin controls | Yes | — | SSO, central billing |
| **Team Premium** | $100–125/seat/mo | Yes (5x usage) | Yes | Yes + sharing/collab | Yes + admin controls | Yes | — | SSO, central billing |
| **Enterprise** | $20/seat + usage at API rates | Yes | Yes | Yes | Yes + network-level controls | Yes | — | SSO, SCIM, audit logs, Compliance API, HIPAA-ready |

\* "More usage" is Anthropic's own vague phrasing on the pricing page for Free→Pro and Pro→Team-Standard jumps — no multiplier is published for those steps (unlike the explicit 5x/20x for Max, and 5x for Team Premium vs Standard). Don't invent a number here.

All plans are subject to the shared **usage limits** system (5-hour rolling session windows, resetting on first message; weekly caps on Max). Details: [support.claude.com — Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices), [Understanding usage and length limits](https://support.anthropic.com/en/articles/11647753-understanding-usage-and-length-limits).

---

## 2. Subscription vs. API/Console billing — why they're different

**The core distinction, in one line:** a subscription is a flat monthly price with a usage cap you can hit; the API is pay-for-exactly-what-you-use, metered per token, with no fixed "session" ceiling.

### Subscriptions (Pro / Max / Team)

- **Flat fee.** You pay a set price per month (or per seat/month for Team), same regardless of how much or little you actually use Claude that month.
- **Usage governed by limits, not tokens billed.** Instead of metering exact token counts, Anthropic caps usage in rolling **5-hour sessions** (the timer starts at your first message in a session and resets 5 hours later) plus **weekly caps** on Max/Team. You don't see a running dollar total — you see a progress bar toward your limit.
- **Where you use it.** You chat inside the Claude apps: claude.ai (web), the iOS/Android apps, the desktop app — and, for Pro/Max/Team, Claude Code and Claude Cowork draw from that same subscription's usage pool rather than being billed separately per token.
- **What happens at the limit.** You wait for the reset, upgrade to a higher tier, or (per Anthropic's support docs) purchase additional usage credits on some plans.
- **Why someone picks this:** predictable cost, no invoice surprises, good fit for an individual or a team whose usage is "bursty but bounded" — you know your ceiling going in.

<!-- src: https://claude.com/pricing accessed 2026-07-07 -->
<!-- src: https://support.claude.com/en/articles/9797557-usage-limit-best-practices accessed 2026-07-07 -->
<!-- src: https://support.anthropic.com/en/articles/11647753-understanding-usage-and-length-limits accessed 2026-07-07 -->

### API / Claude Console / Enterprise API

- **Usage-based, pay-per-token.** Every request is metered: you're billed separately for input tokens and output tokens, at rates that differ **by model**. As of July 2026 (published on platform.claude.com/docs/en/about-claude/pricing):

  | Model | Input | Output |
  |---|---|---|
  | Claude Haiku 4.5 | $1 / MTok | $5 / MTok |
  | Claude Sonnet 5 (through Aug 31, 2026 — introductory) | $2 / MTok | $10 / MTok |
  | Claude Sonnet 5 (from Sep 1, 2026 — standard) | $3 / MTok | $15 / MTok |
  | Claude Sonnet 4.6 / 4.5 | $3 / MTok | $15 / MTok |
  | Claude Opus 4.8 / 4.7 / 4.6 / 4.5 | $5 / MTok | $25 / MTok |
  | Claude Opus 4.1 (deprecated) | $15 / MTok | $75 / MTok |
  | Claude Fable 5 | $10 / MTok | $50 / MTok |

  (MTok = per million tokens. Output tokens consistently cost more than input — typically 5x.)

- **No session limits — but rate/spend limits instead.** There's no 5-hour window. Instead, API accounts have **usage tiers** (Start / Build / Scale, moving up as you spend more and build trust) that cap requests-per-minute and tokens-per-minute, plus optional org-set spend limits so a runaway script can't produce a surprise bill.
- **Billing is metered and scales.** Charges accrue continuously based on actual token consumption; a monthly invoice reflects real usage, not a flat fee. This is what lets it scale from a solo developer paying a few dollars to an enterprise processing billions of tokens — same rate card, no seat ceiling.
- **Cost levers unique to the API:**
  - **Prompt caching**: cached input tokens read back at ~10% of standard input price (after a write premium), which can cut costs substantially for repeated context.
  - **Batch API**: 50% off both input and output tokens for asynchronous, non-time-sensitive workloads.
  - **Volume/enterprise discounts**: negotiated case-by-case for high-volume customers.
- **Why a company or developer uses the API instead of a subscription:** they're building a product or automated pipeline (not chatting interactively), need to call Claude programmatically from their own app/backend, need fine-grained cost attribution per feature/customer, need to pick a specific model per task for cost/quality tradeoffs, or have usage patterns (e.g., processing millions of documents) that a flat subscription's session limits couldn't accommodate at all. Enterprise plan actually blends both: a seat fee (like Team) *plus* usage billed at API rates — because large orgs want both governed access (SSO, admin) and true metered cost visibility.

<!-- src: https://platform.claude.com/docs/en/about-claude/pricing accessed 2026-07-07 -->
<!-- src: https://claude.com/pricing accessed 2026-07-07 (API tab) -->

### Side-by-side

| | Subscription (Pro/Max/Team) | API / Console (incl. Enterprise API usage) |
|---|---|---|
| **Pricing model** | Flat monthly fee | Pay-per-token, metered |
| **Usage ceiling** | 5-hour session limits + weekly caps | No session cap; rate limits (req/min, tokens/min by usage tier) + optional spend limits |
| **Where you use it** | Claude apps (web/mobile/desktop), Claude Code, Claude Cowork | Your own code/product via the Messages API, or the Claude Console for testing |
| **Billing predictability** | Fixed cost, unpredictable "how far will this take me" | Unpredictable total cost, but precisely explainable per request |
| **Best for** | Individuals and teams chatting/working interactively | Developers/companies building products, automations, or high-volume pipelines |
| **Cost optimization tools** | None (fixed price) | Prompt caching, Batch API, volume discounts |

---

## Sources

- [Plans & Pricing — claude.com/pricing](https://claude.com/pricing) — accessed 2026-07-07 (primary source for Free/Pro/Max/Team/Enterprise plan details and feature comparison table, plus API pricing summary tab)
- [Pricing — Claude Platform Docs (platform.claude.com)](https://platform.claude.com/docs/en/about-claude/pricing) — accessed 2026-07-07 (authoritative full model pricing table, prompt caching, batch processing, fast mode, rate limits, tool-use pricing)
- [What is the Max plan? — Claude Help Center](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) — accessed 2026-07-07 (Max 5x/20x pricing, session vs. weekly limit mechanics, Claude Code shared-pool confirmation)
- [Usage limit best practices — Claude Help Center](https://support.claude.com/en/articles/9797557-usage-limit-best-practices) — accessed 2026-07-07 (5-hour session window mechanics, general limit-management tips)
- [Understanding usage and length limits — Claude Help Center](https://support.anthropic.com/en/articles/11647753-understanding-usage-and-length-limits) — accessed 2026-07-07 (session/weekly limit UI location, reset behavior)

---

## Open questions / unconfirmed

1. **Team plan seat minimum.** The pricing page markets Team as "for teams of 5 to 150" but I could not find an explicit statement of an enforced minimum seat purchase (e.g., "minimum 5 seats required at signup") distinct from that marketing framing. Verify directly in the Claude Console signup flow or a dedicated support article before stating a hard minimum in the guide.
2. **Free plan exact usage numbers.** Anthropic does not publish a specific message count or token quota for the Free tier on the pricing page — it's described only qualitatively ("more usage" at each tier up). Any specific number (e.g., "~X messages/day") found on third-party sites is an estimate, not an official figure, and should not be presented as authoritative.
3. **Max plan message-count estimates.** Some third-party trackers cite figures like "at least 225 messages every 5 hours on Max 5x, 900 on Max 20x" — these did not come from an official Anthropic page in this research pass and should be treated as unverified community estimates, not quoted as fact.
4. **Team/Enterprise annual discount specifics beyond the seat table.** The Pro plan's annual-vs-monthly discount ($17 vs $20) is explicit; Team's seat prices likewise show annual vs. monthly billed figures. Confirmed. But whether Enterprise seat pricing ($20/seat) is itself negotiable/discountable at volume is only generally implied ("volume discounts... negotiated case-by-case") — no published Enterprise-specific discount schedule exists.
5. **Which specific models are available on which consumer tier.** The pricing page's feature-comparison grid lists "Fable," "Opus," "Sonnet," "Haiku" as row labels with checkmarks per plan, but the fetched text render did not preserve which checkmarks were filled for which plan (table checkmarks didn't survive text extraction). If the guide needs to state precisely "Free gets Sonnet only, Pro gets Sonnet+Opus," this needs a follow-up visual check of claude.com/pricing rather than relying on this fetch.
6. **Claude Sonnet 5 pricing is time-limited and will change mid-project.** Confirmed from platform docs: introductory $2/$10 per MTok pricing runs only through August 31, 2026, after which it rises to $3/$15 per MTok. Any guide content published after that date must reflect the higher number — flagged here explicitly since the guide's research was compiled in July 2026.
