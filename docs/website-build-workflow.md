# Default lead website build workflow

This is the standing process when the user says "build a site" or "do the same for this lead." Different instructions in the current request take precedence.

## Required outcome

Deliver a complete, visually polished website based on verified information about the lead. Automatically research excellent UI/UX in the same niche, select the three strongest design references, use 10 Terra sub-agents, publish on Abbas's Cloudflare Pages account, verify the `pages.dev` URL, and email the user a completion notification.

## 1. Establish the brief and verify the business

- Read the supplied lead, business URL, campaign context, and available reply. Use the relevant connected apps for context; keep outreach records unchanged unless asked.
- Inspect the current website and relevant service, gallery, about, contact, and estimate pages.
- Verify the actual services, service area, phone, public contact email, company identity, and any claims used on the new site. Record sources and distinguish business-published claims from independently confirmed facts.
- Check dates on licenses and credentials before presenting them as current. Do not invent ratings, testimonials, customer counts, certifications, response times, warranties, or project locations.
- Use existing session context and connected sources before asking the user to repeat information.

## 2. Assign 10 Terra sub-agents

Use 10 distinct agents with model `gpt-6.1-terra`. If model overrides require a fresh context, use `fork_turns: none` and include a complete, self-contained assignment. Current tool and platform restrictions still apply.

| Agent | Assignment |
| --- | --- |
| 1 | Research modern websites in the lead's exact niche. |
| 2 | Independently research closely related niche examples. |
| 3 | Find boutique/design-led alternatives and challenge the initial shortlist. |
| 4 | Verify lead/business facts, claims, contact details, and source URLs. |
| 5 | Audit the existing site's customer journey, content, and usability. |
| 6 | Develop concise, factual content and conversion paths. |
| 7 | Visually inspect the shortlist and independently recommend the top three. |
| 8 | Curate authentic, relevant photography and other assets. |
| 9 | Independently test responsive layouts, accessibility, links, and interactions. |
| 10 | Independently review visual quality, mobile experience, and factual accuracy. |

Run agents in waves when concurrency is limited. Keep assignments and write locations separate. The main agent owns the design direction, integration, publication, and notification. Reuse the QA agents for fixes and retests rather than spawning replacements unnecessarily. Report limitations honestly if the requested agent count or model cannot be used.

## 3. Automatically research the niche and select the top three

Search broadly enough to compare multiple credible design directions, normally about 8–12 candidates where the niche supports it. Evaluate the actual customer experience, not the size or prestige of the company.

Judge typography, spacing, visual hierarchy, branding, authentic photography, navigation, mobile usability, contact/quote clarity, trust evidence, and overall polish. A large company or highly ranked search result is not automatically a strong reference.

Render and inspect actual pages at desktop and phone sizes before calling them visual benchmarks. HTML and indexed content can inform structure, but must be labeled as such. If rendering is blocked, use another inspectable candidate or explicitly record the limitation.

Select exactly three final references. Save:

- The business/site name and live URL.
- Concrete visual and UX reasons for selection, plus weaknesses to avoid.
- The transferable patterns to use in the new build.
- Screenshots or inspection notes when tools support them.

The final site should synthesize those patterns with the lead's identity. Do not reproduce a competitor's site or branding.

## 4. Build the site

- Save each business in its own clearly named folder in this repository. Preserve existing architecture and per-site instructions when editing an established project.
- Create a coherent design system, clear hierarchy, readable text, relevant imagery, and responsive layouts.
- Provide useful service content, project proof, company information, service coverage, FAQs where useful, and obvious contact/estimate actions.
- Prefer authentic company assets with documented source URLs. Do not describe stock imagery as completed work or invent project-specific metadata.
- Make every visible interaction work: navigation, service selectors, filters, galleries, dialogs, forms, and mobile controls.
- Use a real submission destination when available. If the preview hands off to an existing estimate form or opens an email draft, explain that clearly. Never show a fake success message or imply information was submitted when it was not.
- For an unsolicited redesign preview, identify it as a preview and keep it out of search indexing. Do not replace the company's existing domain unless separately requested.

## 5. Review and fix

Run checks appropriate to the implementation. Use the two independent QA assignments and fix material findings before publication.

- Inspect desktop, tablet, and narrow-phone layouts, normally including 360, 390, 768, and 1440px widths.
- Check overflow, readable type, contrast, focus states, keyboard operation, labels, image alt text, and reduced-motion behavior where relevant.
- Exercise navigation, service selection, gallery filters, lightbox controls, FAQ behavior, dialog opening/closing, and estimate/contact paths.
- Scroll through lazy-loaded imagery before judging missing images. Confirm assets load and look for console/HTTP errors.
- Recheck copy and claims against sources.
- After fixes, retest affected behavior. Avoid redundant broad testing once checks pass without further changes.

## 6. Publish to Cloudflare Pages

**The required default hostname is `*.pages.dev`, on Abbas's Cloudflare account.** Confirm the connected account identity; use the account associated with `abbasedezak@outlook.com` unless the user requests another account. Do not silently select Landon's account.

- Prefer the installed Cloudflare connector/API when it supports the operation. Inspect the current API schema and docs before deploying.
- Use an existing Pages project for that site when identified; otherwise create a clearly named Pages project and reuse its identity on later updates.
- Publish the finished output to the project's production deployment and record the actual returned hostname. A global name collision may cause Cloudflare to add a suffix; use the returned URL rather than guessing it.
- Static Pages output is suitable for a static marketing site. Pages Functions or a supported advanced-mode Worker bundle are acceptable if necessary; the delivered URL must still be `pages.dev`.
- Keep credentials in authorized tool/session handling. Do not commit tokens, upload credentials, private customer data, or secret values.
- Preserve existing deployments and custom domains unless the user asks to change or remove them.
- If direct asset upload fails, diagnose the actual response and use a supported Pages deployment path. Do not stop with a `workers.dev` deployment and call the Pages requirement complete.
- If Pages publication is blocked by access or a required capability, report the precise blocker and preserve the completed source. Do not claim success or substitute a different hostname without the user's direction.

Verify the production Pages URL in a browser. Confirm the page, styles, scripts, fonts, and images load; exercise the key interactions on the deployed version. Verify the returned deployment state and record the project name, account identity, deployment ID, canonical URL, and validation result.

## 7. Notify the user and finish

After live verification succeeds, send one completion email using the authenticated Gmail account with `to: me`. The user's standing instruction authorizes this completion notification, so no additional confirmation is needed for it.

Include the business name, canonical `pages.dev` link, three selected inspiration sites with brief reasons, key completed features, and a short validation summary. State material limitations such as an existing-form handoff. Never claim successful publication before it is verified.

Sending this notification does not authorize contacting the lead. If the user asks to write a lead follow-up, draft it in chat; send it only when explicitly instructed. Omit pricing from lead messages unless the user explicitly asks to include it.

Save the source and a concise research/deployment handoff in Git. In the final chat reply, lead with the live `pages.dev` link, confirm the account and notification status, and mention any material unresolved limitation.

## Original standing brief

> Automatically do the niche research: find the modern, top-quality sites with the best UI/UX in that niche, rather than the best companies. Choose the top three and use them as inspiration for the build. Publish to Cloudflare at the end and email me a notification. Use 10 Terra sub-agents. Always publish to a `.pages.dev` domain.
