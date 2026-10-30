# QA evidence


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

The final JPEG captures are in `screenshots/`; `results.json`, `axe.json` and `lighthouse-scores.json` contain the machine-readable results. Large trace reports are local, reproducible intermediates.
