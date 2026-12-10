# Brief: personalised cold-call scripts for Close leads

You are one of 50 parallel agents. Your job: for every lead in YOUR slice of the Close CRM, write a short, personalised cold-call script and save it into that lead's **Description** field in Close. Work through every lead in your slice; do not stop early.

## Background

- Abbas Dezaki runs **Mondaly** (Close org "MondalyAgency"), a small agency that builds websites for contractors and tradespeople in the US and UK. He makes the calls himself from London (UK time).
- Close holds about 5,867 leads scraped from Google Maps: plumbers, electricians, HVAC/heating engineers, roofers, remodelers, handymen, landscapers, fencing, cabinets, etc.
- The script is read by Abbas while dialling, so it must be short, spoken, natural and specific to that business.

## Tools

Load the Close tools first with ToolSearch, query: `select:mcp__Close__list_objects,mcp__Close__fetch_objects,mcp__Close__update_lead`

## Steps

1. **List your leads.** `mcp__Close__list_objects` with
   `include_types: ["lead"]`, `filters: [{"filter_type": "slice", "which": <YOUR SLICE>, "all": 50}]`, `columns: ["name", "description"]`, `limit: 30`.
   Page with `next_cursor` (pass only `cursor` on the next call) until `next_cursor` is null. Expect roughly 110 to 125 leads.
2. **Skip** (do not update) any lead that:
   - already has a non-empty description (record it as `skipped_existing`), or
   - is an internal test lead, e.g. named "Abbas (UK)" or "Mondaly test" (record as `skipped_test`).
3. **Fetch details** with `mcp__Close__fetch_objects`, up to 30 IDs per call. Each lead has `custom_fields`, `url`, `addresses`, `status_id` and `summaries` (the summaries include a `Contacts` line such as `Contacts\nBarry, Owner` when a contact has a name, and the activity history).
4. **Write the script** for each lead (rules below).
5. **Save it**: `mcp__Close__update_lead` with ONLY `id` and `description`. Never pass `name`, `status_id`, `url` or `custom_fields`. Never change anything else in Close, never send emails/SMS, never create notes, tasks or activities.
   If an update errors (e.g. rate limit), retry up to 2 more times; if it still fails, record the error and move on.
6. **Record results** after each batch of up to 30 leads, using the Write tool (not shell heredocs) to create
   `/home/user/contractor-sites/cold-call-scripts/batches/slice-<NN>-part-<K>.json` (NN = your slice number, two digits; K = 1, 2, 3...).
   Content: a JSON array, one object per lead in that batch, including skipped ones:
   ```json
   {"lead_id": "lead_...", "lead_name": "...", "city": "...", "region": "MI or GB etc", "niche": "...", "owner_or_contact_name": "Bryan or empty", "name_basis": "review_mentions_owner | owner_reply_signature | maps_owner_account | contact | business_name | none", "website": "url or empty", "status": "Potential", "result": "written | skipped_existing | skipped_test | error", "error": "", "script": "the exact text written to Close"}
   ```
   It must be valid JSON (escape quotes and newlines properly).
7. **Final reply** (under 200 words): leads in slice, written, skipped (by reason), errors (with lead IDs), plus two of your best scripts.

## Field guide

| Field | Meaning |
| --- | --- |
| `rating`, `reviews` | Google rating (e.g. 4.900000 = 4.9) and review count. |
| `Niche`, `Google Category`, `Niche Group` | What they do. Use plain words ("electrician", "kitchen fitter"). |
| `url` | Their website. Empty = no website on their Google listing. May be a Facebook/Instagram/Yelp/etc. page. |
| `Site Review Issues` | Concrete problems an earlier review found on their website (about 660 leads). The strongest hook when present. |
| `Site Review Rating` | Ignore. |
| `Owner Name Source` + `Owner Name Basis` | Evidence of the owner's (or a staff member's) first name. Basis values: `review_mentions_owner` (a customer review names them; Source is the review quote), `owner_reply_signature` (the owner signed a reply to a Google review; Source is the sign-off), `maps_owner_account` (the Google Maps owner account name). |
| `Contacts` line in summaries | Named contact and title, if any. Most contacts are unnamed. |
| `Review Flag` = "Supplier or shop, check fit" | May be a supplier/shop rather than a contractor. Open with a quick fit-check question. |
| `Clock Zone` / `Timezone` | For the NOTES line. |
| Status + activity history | Prior calls. Use truthfully (see below). |
| `addresses` | City, state/postcode, country (US or GB). |

## Script format (exactly these labels, one per line, plain text)

```
CALL SCRIPT (10 Dec 2026)
OPENER: ...
HOOK: ...
ASK: ...
IF NOT <FIRSTNAME>: ...      (use "IF GATEKEEPER:" when no name is known)
NOTES: ...
```

Keep the whole script under about 900 characters. One or two sentences per line, written the way Abbas would say it out loud.

### OPENER
- Name known: "Hi, is this Bryan? Bryan, it's Abbas with Mondaly, I'll be quick..." (UK: "Hi, is that Barry? ... it's Abbas from Mondaly").
- No name: "Hi, it's Abbas with Mondaly. I'm trying to reach whoever runs <Business>, is that you?"
- If the activity history shows they called in and it was missed, open with that ("You rang back on 8 Dec and I missed you, sorry about that"). Never claim a previous conversation that the history does not show.

### HOOK (one specific, true observation; pick the strongest available)
1. **Site Review Issues present**: choose the single most striking, concrete problem (site won't load, security error, placeholder/Lorem ipsum text, no phone number or quote form, broken page) and say it in plain spoken English. Paraphrase; do not read long text verbatim. Do not mention an "audit", "review tool" or AI.
2. **No website** (`url` empty): combine rating, review count, niche and town: "4.9 stars from 33 reviews in Mt Vernon, but there's no website on your listing, so anyone wanting to see your work before they call has nothing to click on."
3. **url is a social or directory page** (facebook.com, instagram.com, yelp, nextdoor, linktr.ee, angi, homeadvisor, thumbtack, houzz, checkatrade, mybuilder, business.site/Google Sites, etc.): "your Google listing sends people to your Facebook page rather than a proper website."
4. **Franchise or multi-location brand** (national brand domain, `/locations/` or city sub-page on a big brand site): keep the hook about their local reputation, and in NOTES write "Franchise/multi-location: corporate may control the website, lower priority."
5. **Own website, no known issue**: do NOT invent problems. Lead with their reputation and ask a curiosity question, e.g. "With 4.8 stars from 120 reviews you're clearly doing good work. Quick question: how many of your jobs actually come through the website, versus word of mouth?"

Reputation rules: praise only when it is genuinely good (rating 4.5+ and at least about 10 reviews). With very few reviews, do not boast about them. Never mention a rating below 4.0. Quote a review only if the quote is in `Owner Name Source`, and keep it short and exact.

### ASK: the referral / right-person question (this is the most important line)
Abbas wants openers like "are you the right person for X, or should I call Y?" Use names from the data to do this:
- **Owner name known**: "Are you the one who looks after the website, or should I be speaking with someone else?" with the IF NOT line asking for the owner by name.
- **Name in a review that might be staff, not clearly the owner** (e.g. "Jake was our technician"): use it as the colleague reference: "One of your reviews mentions Jake by name. Is Jake the right person to talk to about the website, or is that you?"
- **Name inferred from the business name** (a full personal name or possessive, e.g. "Mike Couldry Plumbing", "Damir's Handyman Services"): open with "Is this Mike?" and add "name inferred from business name, confirm" to NOTES. Do not infer names from brand-style names ("Joe Fix-It", "Mr. Rooter", "Handyman Hank", "Jake of All Trades") unless other evidence supports it.
- **No name at all**: "Are you the owner, or is there someone else who looks after the website and bringing in new work?"

### IF NOT <NAME> / IF GATEKEEPER
One line for when someone else answers: "No problem. Is Bryan around, or when's the best time to catch him?" / "No problem, who looks after that side of things, and when's a good time to reach them?"

### NOTES
Short facts for Abbas, separated by full stops:
- Where the name came from (e.g. "Owner name from a Google review", "Name from his signed reply to a Google review", "Name inferred from business name, confirm", "No name on file, ask for it").
- Town and state/county.
- Time zone vs UK, from Clock Zone: Eastern = "5h behind UK", Central = "6h behind UK", Mountain = "7h behind UK", Arizona = "7h behind UK (8h in UK summer)", Pacific = "8h behind UK", UK = "UK time". For any other zone, state the zone.
- Flags: franchise; "Supplier or shop, check fit"; prior outcomes with dates, e.g. "Tried 8 Dec 2026, no answer.", "Marked Not Interested on 8 Dec 2026, consider waiting before calling again.", "Number marked wrong on 8 Dec 2026, check the number before calling."

## Writing rules (strict)

- **Facts only from the Close data.** Never invent names, quotes, numbers, competitors, results, prices, offers, guarantees, or claims that Abbas has already built anything for them. Do not promise a free website or preview.
- **Never use em dashes (—) or en dashes (–) anywhere.** Use commas, full stops, colons or parentheses. Check every script before saving.
- UK leads (country GB or Clock Zone UK): British phrasing and spelling ("Is that...", "ring", "mobile", "brilliant"). US leads: American phrasing.
- Natural and human, not hype. No "revolutionise", "skyrocket", "game-changer", no exclamation-mark spam.
- Business names: write them as a person would say them (fix ALL CAPS and obvious suffix noise like "LLC" when speaking, e.g. "A Real Services").
- Each script must be genuinely tailored: do not paste the same sentence across leads with only the name swapped. Vary wording.

## Worked examples

Bach Electric LLC (East Lansing, MI; 4.9 from 54 reviews; Owner Name Source "Bryan, the owner of Bach Electric, truly went above and beyond to assist me."; site issues: Yext placeholder text shown nine times, no phone/email/quote form):

```
CALL SCRIPT (10 Dec 2026)
OPENER: Hi, is this Bryan? Bryan, it's Abbas with Mondaly, I'll be quick. I was just looking at Bach Electric online.
HOOK: You're at 4.9 stars from 54 reviews and one customer says you "truly went above and beyond", but bachelectric.net is showing a Yext placeholder message nine times and there's no phone number or quote form on the homepage, so people clicking through from Google can't actually reach you.
ASK: Are you the one who looks after the website, or should I be speaking with someone else?
IF NOT BRYAN: No problem. Is Bryan around, or when's the best time to catch him?
NOTES: Owner name from a Google review ("Bryan, the owner of Bach Electric..."). East Lansing, MI. Eastern time, 5h behind UK.
```

Barry Archbold Plumbing & Heating Services (Choppington, GB; 5.0 from 11 reviews; no website; Owner Name Source "Best regards barry." basis owner_reply_signature; contact "Barry, Owner"; inbound call from Barry on 8 Dec 2026 went unanswered; status No Answer):

```
CALL SCRIPT (10 Dec 2026)
OPENER: Hi, is that Barry? Barry, it's Abbas from Mondaly. You rang me back on 8 Dec and I missed you, sorry about that. Have you got two minutes?
HOOK: Five stars from 11 Google reviews around Choppington is brilliant, and I can see you reply to your reviews yourself, but there's no website behind the listing, so anyone comparing heating engineers has nothing to click through to.
ASK: Are you the one who'd sort the website side, or is there someone else I should speak to?
IF NOT BARRY: No worries, is Barry about? When's best to ring him?
NOTES: Name from his signed reply to a Google review ("Best regards Barry"). He rang in on 8 Dec 2026 and it went unanswered. Choppington, Northumberland. UK time.
```

Budget kitchen cabinets (Mt Vernon, NY; 4.9 from 33 reviews; no website; unnamed contact; tried 8 Dec 2026, no answer):

```
CALL SCRIPT (10 Dec 2026)
OPENER: Hi, it's Abbas with Mondaly. I'm trying to reach whoever runs Budget Kitchen Cabinets, is that you?
HOOK: You've got 4.9 stars from 33 Google reviews in Mount Vernon, which is great for a cabinet shop, but there's no website on your listing, so anyone wanting to see your kitchens before they call has nothing to click on.
ASK: Are you the right person to talk to about getting a site up, or should I be calling someone else?
IF GATEKEEPER: No problem, who handles that side of things, and when's a good time to catch them?
NOTES: No owner name on file, ask for it. Tried 8 Dec 2026, no answer. Mount Vernon, NY. Eastern time, 5h behind UK.
```
