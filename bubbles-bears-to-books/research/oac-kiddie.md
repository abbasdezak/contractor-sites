# OAC and Kiddie Academy teardown

Research date: 30 October 2026. Sources are public primary pages. Desktop browser observations are distinguished from interpretation; mobile layouts and live booking completion were not tested. Do not reuse competitor words, photos, brand artwork or marks.

## Design patterns to adapt

- Make the location and tour actions persistent and prominent. Offer a short postcode/suburb or city/ZIP field, suggestions, a useful results list, and location-specific calls to action. Pair a map with scannable cards containing name, address, distance, a real image, and tour/detail actions.
- Give each campus an identity: opening hours, contact and directions, a concise local overview, age groups, facilities/gallery, named director/team, parent feedback, and clear jump links. Repeat a booking action near the material that helps the parent decide.
- Make pricing useful without inventing rates: describe what is included and which factors affect price; give a clear route to request a specific quote. If an estimator is offered, show its assumptions, subtotal, estimated assistance, out-of-pocket result, and explicit limitations.
- Divide visits into understandable stages: location; date/time and format; family details; confirmation. Offer an alternative contact request when no time fits, and never portray a request-only prototype as a confirmed appointment.

## Only About Children (OAC)

### Home and navigation — observed

The desktop header uses a white two-level layout: logo, search, phone, outlined campus finder and filled tour pill on the first row; home, education, campuses, families, child safety, news, careers, about and contact on the second. Drop-downs group age-based care, curriculum, wellbeing, nutrition, campus regions, subsidy and other family information. The large hero is a bright teal block with a rounded white sans-serif headline and supporting copy at left; a child photo is clipped into a playful fruit-like silhouette with simple dark teal graphic accents at right. A white pill serves as the action. The first content row presents three compact illustrated benefit pillars on white with generous spacing. The page proceeds through enrolment, safety commitment, verified family reviews, curriculum, government funding and subsidy calculator, careers, learning resources and news. A footer groups practical family links and contact routes. Sources: https://www.oac.edu.au/ and https://www.oac.edu.au/for-families/how-to-enrol/ .

The visual language is predominantly turquoise/teal, deep green, white and charcoal; round-edged buttons, friendly rounded sans-serif headings, generous whitespace, clean real-life child photography and small illustrated motifs. The review area has an aggregate star rating and individual verified-family names/dates, with read-more and previous/next controls. The review carousel is visible as an interactive control; automatic behavior was not established.

### Finder and campus template — observed

The header's finder opens a compact white popover over a dimmed page. Typing “Coogee” yielded multiple place suggestions distinguishing state; selecting the NSW suggestion and submitting navigated to a search URL with geographic coordinates and a readable search term. The results page places a scrollable stack of campus cards over/beside a map; observed cards include distance in km, campus name, address, thumbnail, and separate filled tour and outlined campus-detail buttons. This was one tested query; ranking, matching tolerance, empty/error states, map synchronization and keyboard behavior were not tested. https://www.oac.edu.au/our-campuses/

The Coogee Carr St page opens with location title, tour and enrolment enquiry actions, review score and count, and a video. A “Jump to” navigation lists overview, nursery, toddler, preschool, helpful info, gallery and contact. The overview gives landmarks and transport; it is followed by campus features, age-specific content and image-led learning spaces, daily inclusions, contact and hours, directions, funding/quality links, a subsidy calculator promotion, and a named campus director. Photos show local indoor and outdoor environments; this supports concrete evaluation instead of generic brand claims. https://www.oac.edu.au/our-campuses/sydney/coogee-carr/

The global tour modal exposes a three-step sequence: select campus, date & time, your details. Its initial campus field instructs the visitor to type and select a campus. Later-step slot UI and successful booking behavior were not tested. OAC's FAQ states fees depend on campus and room/age; a consultant supplies specifics. https://www.oac.edu.au/for-families/faqs/

### Subsidy calculator — observed and limits

https://www.oac.edu.au/child-care-subsidy-calculator/ presents a stepper for subsidy, children and summary, preceded by optional contextual details. Inputs include postcode and optional email; whether the user knows their CCS percentage; percentage and recognized activity hours, or annual household income and activity hours; number/age group of children, OAC attendance and campus, attendance days for two weeks, provider session/operating hours, and daily fees. It shows total fees, estimated subsidy and out-of-pocket cost, with daily/weekly and week-one/week-two breakdowns, a reset, and optional emailed results. It describes calculating the weekly average when the two weeks differ and states a 5% withholding is excluded from the estimate. It says assistance depends on income, subsidized hours, fee and government hourly cap, and excludes local promotions/fee adjustments. The page contains both contemporary figures and an old 2021/22 explanatory cap: treat that stale text as evidence of UI content, not a trustworthy current rate.

**Inference, not verified source code:** a basic explanatory model is eligible session hours × the lower of hourly fee and applicable cap × subsidy percentage, then gross fees minus estimated subsidy. The exact production algorithm, treatment of multiple children, eligibility and withholding were not exercised or verified; do not replicate as authoritative benefits advice without current official rules.

## Kiddie Academy

### Home and navigation — observed

The desktop header has a utility row and a main row with approach, age-based programs, tuition/enrolment, about, and a prominent yellow academy-finder pill. The home hero is a large real-life photo of an educator and infant, with big white slab-serif headline, a yellow hand-drawn word and playful line illustrations. A combined white search field and yellow action sits directly within the hero, plus a current-location link. On scroll, a compact floating finder and circular menu replace the full header. Below the hero, the age-program selector uses stacked age rows and a large adjacent child/educator photo; the selected row is blue. Subsequent sections cover outcomes, safety and community, finder CTA, testimonial carousel with numbered position, expandable FAQ, seasonal program and career panels, articles, and another finder near the footer. Source: https://kiddieacademy.com/

The palette mixes dark navy, saturated blue, bright warm yellow, white and warm off-white. Headings use a bold slab-serif display; body copy uses an approachable sans serif. Large photography, pill buttons and roomy sections provide clarity, while yellow sketch marks add childlike energy. One testimonial changed between observations; controls and slide count are visible, but timing and reduced-motion behavior were not tested.

### Finder — observed

Typing “Delran” in the homepage location field produced a Google-powered place suggestion, which included city, state and country. Selecting it then submitting opened a location search page. The desktop results view has a wide map on the left and an independently scrolling panel on the right, containing a heading, search field and cards. The observed card includes a location name, enrollment status, thumbnail, street address, phone, distance, map link, and paired information/tour buttons. There is also a state-directory dropdown below. Matching beyond the single observed query, sort order, empty states, and map interaction were not tested. https://kiddieacademy.com/academies/

### Delran location and tuition — observed

The location header personalizes the site with campus name, address, phone, today's hours, request-information and schedule-tour actions, and change-location. Navigation exposes age-specific programs, tuition, gallery, team, FAQs, careers, family resources and testimonials. The location home includes the campus image and enrollment status, age selector, strengths/safety, virtual and scheduled tour actions, testimonials and FAQs. https://kiddieacademy.com/academies/delran/

The location-specific tuition page begins with a cost introduction and in-page links to determinants, enrollment steps and FAQs, along with information and tour actions. It explains that age, program, location, days and hours affect tuition, then describes inclusions such as curriculum, hours, meals, family communication and classroom design; it flags that extra fees can apply. FAQs say families should contact the academy for exact rates and location-dependent assistance/discounts. A contact → visit → enroll sequence, age links, testimonials and final information CTA follow. No calculator or actual tuition rate was observed on this page. https://kiddieacademy.com/academies/delran/enrollment-and-tuition/

### Visit — observed and unverified behavior

https://kiddieacademy.com/academies/delran/visit/ explains the tour outcome and presents a multistep form. The exposed form content asks for guardian first/last name, email, phone, optional SMS permission, child name and birth/due date, ability to add a child, and contact-time preference. The next step exposes in-person versus virtual, date, available time, and a fallback for times that do not fit. A later step asks for desired start date, child interests, prior care experience and family priorities (including schedule, safety, learning and budget). Confirmation content includes appointment duration, location, virtual follow-up, reschedule and cancel. The HTML exposes these states, but no actual appointment was submitted; calendar availability, validation, time-slot rendering, confirmation delivery and the ability to reschedule were not exercised. Avoid treating exposed default confirmation text as a real booking.

## Mobile and motion limitations

Only desktop screenshots were visually inspected. The source exposes compact navigation and responsive controls, but precise mobile layouts, touch sizes and animation/reduced-motion behavior were not tested; any mobile design proposed for the project is an adaptation rather than a reported observation. No competitor text or assets are required to implement these patterns.
