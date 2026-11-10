# Default website build instructions

When the user asks to "build a site", "do the same for this lead", or build/redesign a lead website, follow [the website build workflow](docs/website-build-workflow.md) unless the user supplies different instructions.

These are the user's standing defaults:

1. Use **10 distinct Terra sub-agents** (`gpt-6.1-terra`) across research, factual verification, content, imagery, and independent QA. Run them in waves when concurrency is limited. Give each a bounded assignment and full task context.
2. Automatically research the business's niche. Find modern, exceptionally well-designed websites based on **visual quality, UI and UX**, rather than company size, reputation, revenue, or search ranking.
3. Visually inspect a broad shortlist and choose the **top three** references. Record their URLs, why they were selected, and which design/interaction patterns will inform the build. Do not rank visual quality from search snippets or text alone.
4. Build a polished, responsive site inspired by those three references, with original layout/copy and verified lead/company facts and assets. Preserve the company's identity; do not copy competitor branding or invent proof.
5. Complete functional and visual QA, then publish to **Cloudflare Pages with a `*.pages.dev` URL**. Use **Abbas's Cloudflare account** by default; confirm the connected account. A `*.workers.dev` URL does not satisfy this default. Pages Functions/advanced mode are acceptable when needed, provided the canonical delivered URL is `pages.dev`.
6. Verify the live Pages URL, then email a completion notification to the user's authenticated Gmail account (`to: me`) with the URL and the three references. This standing instruction authorizes that completion notification. It does not authorize emailing the lead, changing campaigns, or buying a domain.
7. Save source, research, QA notes, the Pages project/account identity, and deployment details so the site can be updated. In the final reply, provide the `pages.dev` link and confirm whether the notification was sent.

Do not pause for routine implementation choices already covered by these instructions. If a required capability is blocked, complete the unaffected work and report the exact blocker; do not claim a deployment or notification succeeded without evidence.

The user's latest explicit request takes precedence over these defaults. Keep existing per-site instructions and unrelated work intact.
