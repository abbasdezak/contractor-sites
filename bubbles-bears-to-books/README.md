# Bubbles, Bears to Books

A family-facing website for Bubbles, Bears to Books, built as a static Next.js export. It helps families explore age groups, compare centers, find an approximate classroom placement and request a tour. Southpointe and Imperial are prominent, with Canonsburg represented and Cranberry Township included as a status inquiry because the operator’s pages currently conflict on whether it has opened.

This repository is a **preview**. Outstanding source gaps and proposed policy text are listed below. Existing client-published claims are retained as supplied. A tour request is an inquiry, not an appointment or an enrollment confirmation.

![Homepage preview](qa/screenshots/home-desktop.jpg)

## Run locally

Requirements: a current Node.js release supported by the installed Next.js version and npm. From the project directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server listens on `0.0.0.0`, so it may also be reachable from other devices on the same network.

```bash
npm run lint
npm run typecheck
npm run build
```

`npm run build` creates the static site in `out/`. The App Router uses `output: "export"`, trailing slashes and unoptimized images, so deployment does not require a running Next.js server. `npm run qa` is the project’s additional QA command; consult `scripts/qa.mjs` for its requirements. See the verification record below for completed checks and their scope.

## Site map and content

- `/` — home and a path to programs, centers and tours.
- `/programs/` — age-group overview, with individual pages for infants, young toddlers, older toddlers, preschool and school-age care.
- `/classroom-finder/` — a date-of-birth and intended-start-date guide. The result is a suggestion, not eligibility, placement or availability. The published older-toddler and preschool descriptions overlap at age three, so the center must confirm placement.
- `/locations/` — Southpointe, Imperial and Canonsburg, plus a Cranberry Township status inquiry. Each of the three established locations has a detail page.
- `/why-us/`, `/about/`, `/parent-resources/`, `/faq/`, `/contact/`, `/tuition/` and `/safety/` — the approach, organization, family information and ways to get in touch.
- `/book-a-tour/` — a two-step request, including an in-person or virtual preference. Virtual availability must be confirmed with the center.
- `/privacy/` and `/accessibility/` — preview notices that require review against the final site and the operator’s actual practices.
- A custom 404 page, sitemap, robots information and Open Graph image support navigation and sharing.

**Bubbles**, **Bears** and **Books** are proposed website navigation groupings for infant care, toddler care, and preschool/school-age care respectively. They are not asserted to be existing classroom names. The program pages use questions and learning pillars in place of an invented operational timetable. Careers is omitted because no published openings were verified.

## Tour requests and privacy

The tour flow uses a child’s exact date of birth locally to calculate an age group. The request payload and prepared email must contain the suggested age group, not the exact date of birth. No appointment is booked by completing the form. A virtual tour is a preference to be confirmed, not a promised offering.

To connect the request form, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT` **before the build** to an HTTPS endpoint that accepts the form’s JSON and permits cross-origin requests from the deployed site. `NEXT_PUBLIC_` values are embedded in the client-side build and are public; never put a secret in this variable. The endpoint operator must confirm delivery, access, retention and appropriate handling of inquiry data. Test success, error and retry behavior against the actual endpoint.

When no endpoint is configured, the intended fallback is a prepared email opened by the visitor or a call to the main office at **724-746-3994**. Opening an email client does not establish that an email was sent; the interface must not present a false submission or booking confirmation. The main number is consistently published for Canonsburg. The preview retains the homepage’s Southpointe (724-338-4769) and Imperial (724-218-1867) center numbers for location calls, with the main office always available as a fallback. Other parts of the original site assign different numbers; that discrepancy is recorded for the client.

Set `NEXT_PUBLIC_SITE_URL` to the final canonical origin, without a trailing slash, before building for a real deployment. It is used for absolute metadata and sitemap URLs. The `.env*` files are ignored by Git except `.env.example`; store Cloudflare credentials in the shell or a secret manager, never in committed files. Because environment values are compiled into a static build, rebuild after changing them.

## Update content

The main content lives in five editable data modules under `src/lib/`:

| File | Content to maintain |
| --- | --- |
| `site.ts` | Organization name, contact information, navigation, general copy, assistance links and enrollment steps. |
| `locations.ts` | Center addresses, descriptions, photographs, contact details, highlights and Cranberry status note. |
| `programs.ts` | Age groups, proposed Bubbles/Bears/Books groupings, program descriptions and questions. |
| `faqs.ts` | Family questions and answers. |
| `reviews.ts` | Source-reported listing ratings and a short Southpointe review excerpt, with platform, date and location attribution. |

Editorial copy for the informational pages is in `src/lib/pages.ts`; shared program copy is in `programs.ts` and the homepage copy is in `site.home`. Also review `src/lib/policies.ts` for privacy, accessibility and safety content, and `src/lib/classroom.ts` when age rules or placement boundaries change. Replace preview policies with accurate, operator-approved text based on the final data flows and practices. Changes to shared copy or age rules should be checked across the affected pages and tested with `npm run lint`, `npm run typecheck` and `npm run build`.

The tuition page preserves the client’s published one-time $150 per-family registration fee, two weeks of service due at registration, and optional Southpointe lunch at $5 per day. The same source also says tuition and registration fees vary by location, so families are directed to confirm applicable fees with their center. No complete tuition estimate is calculated. General links to Pennsylvania Child Care Works and Pre-K Counts do not assert that any center participates or that a family is eligible.

## Research, source material and editorial limits

Six parallel research tracks informed the visual direction, client facts, competitor patterns, parent journey, reviews and Pennsylvania childcare context. Working notes are in `research/`, including the client content and assets inventory, IA and copy plan, competitor research, listings and Pennsylvania guidance. The examples are inspiration, not evidence that Bubbles offers another organization’s services. Research notes identify source URLs, access limitations and short-quotation/copyright limits; do not republish full review text or use unattributed quotations.

The reviewed facility photographs show no identifiable children or other people. They came from the operator’s public site, and are used for the same client’s proposed replacement site. No photographs of identifiable children are included. `research/client-assets.md` records sources, subjects and derivatives. The draft bear and favicon are illustrative, not official brand assets. The new bear mark is proposed original artwork; the official source logo is retained in the assets.

## Before launch: information still needed

- Confirm each center’s operating status, address, preferred telephone number, current hours, holiday schedule, ages, offerings and availability. In particular, the client homepage describes Cranberry as coming soon while its location page says now open; resolve the discrepancy with the operator.
- Confirm the infant, toddler, preschool and school-age boundaries and placement rules, particularly the overlapping age-three descriptions; confirm school-age options and any transportation directly.
- Confirm current tuition, registration fees, schedules, supplies, policies, family communication, handbook and enrollment process. Published materials may be outdated or inconsistent.
- Provide approved team names, biographies and photographs if desired. Preserve client-published claims and do not invent reviews, staff, ratios, licenses, ratings, badges, a daily schedule, capacity or program outcomes. Add any missing location-specific license identifiers or STARS levels when the client supplies them. Published client claims are retained; no independent verification is required to preserve the supplied wording.
- Confirm whether the center participates in Child Care Works or Pre-K Counts before stating participation. The general state-resource links do not imply it.
- Approve rights for all imagery, the visual identity and any review excerpts; add accessible alternatives for content where needed.
- Confirm actual request delivery and recipients, virtual tour availability, data retention, hosting, cookies and third-party services. Replace preview privacy and accessibility wording with reviewed, accurate statements. Test keyboard use, labels, focus, contrast, reduced motion and responsive layouts; do not claim a conformance certification without an audit.
- Set the canonical site URL and production form endpoint at build time. Inspect the deployed response headers and Content Security Policy for the chosen host and form origin; ensure the CSP allows only the required sources and that the endpoint’s CORS settings permit the site. Static hosting controls these headers; changing a repository file alone does not prove the host serves them.

## Cloudflare Pages preview

A Cloudflare account and appropriate API credentials are required. No deployment or final URL is implied by the commands below. Project creation is an external account change; run it only when authorized and only if the project does not already exist. Configure any required `NEXT_PUBLIC_*` values **before** building.

```bash
npx wrangler@4 pages project create bubbles-bears-to-books --production-branch=main
npm run build
npx wrangler@4 pages deploy out --project-name=bubbles-bears-to-books --branch=preview
```

The deploy command explicitly targets the `preview` branch; it does not request a production deployment. Review the generated preview and its actual headers, forms, metadata and links before considering publication. Production deployment requires separate authorization. Cloudflare account credentials and environment configuration were not available for a deployment at the time this README was prepared.

## Automated QA

`QA_USE_FIXTURE=1 npm run qa` starts a short-lived loopback server for the exported `out/` directory, runs Playwright at 390px and 1440px, and closes the fixture. Install a Playwright Chromium browser first (`npx playwright install chromium`) or set `CHROME_EXECUTABLE_PATH`. The managed build environment used the packaged Chromium option, `USE_PACKAGED_CHROMIUM=1`, because a regular browser download was unavailable. `QA_BASE_URL` can instead point at an already-running server. `QA_STATIC_DIR=out` is an optional offline artifact mode.

The runner checks page responses, layout overflow, axe WCAG 2.2 AA findings, mobile menu behavior, the classroom result, the tour’s two steps, and its local email fallback. It checks that the email contains an age group and excludes the exact birthdate. Dummy test inputs never leave the test browser; the email link is not sent. Screenshots and JSON reports are in `qa/`.

`USE_PACKAGED_CHROMIUM=1 node scripts/lighthouse.mjs` audits the static export on a temporary loopback HTTP fixture with gzip and standard Lighthouse mobile/desktop configurations. Set `CHROME_EXECUTABLE_PATH` to use your own browser. These scores measure the local export, not a Cloudflare deployment. After deployment, repeat the audit against the returned URL and verify headers there.

## Verification record — 30 October 2026

- `npm install`, `npm run lint`, and `npm run build` passed.
- The export contains 23 content pages plus the custom 404, sitemap and robots file.
- Date boundary/validation checks passed, including six weeks, monthly cutoffs, leap day and invalid dates. Browser tests also advance the clock one year to check that input limits follow the visitor’s date.
- Playwright passed 62 checks and 26 internal links. The five requested pages and interactive tour/finder states were captured at 390px and 1440px.
- Axe reported zero violations across the tested pages and interactive states. Screenshots were reviewed for layout, image loading and legibility; no visual blocker remained.
- The configured-endpoint path requires testing against the actual endpoint when one is supplied; the prepared-email fallback was tested without sending email.

| Local homepage Lighthouse mode | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 95 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Lighthouse used the production export, gzip, simulated throttling and a mobile device scale factor of 1.75. Cloudflare deployment has not been measured. Cloudflare deployment was canceled at the user’s request; the working preview is served through the workspace preview. No production deployment or custom domain change has been made.

Development output is isolated in `.next-dev/`; production builds use `.next/` so a running preview cannot overwrite export artifacts. The local font files are Latin/site-glyph subsets of the licensed DM Sans and Fraunces fonts.
