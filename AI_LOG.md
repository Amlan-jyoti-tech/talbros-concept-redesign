# AI_LOG.md: Talbros Concept Redesign (Amlan Jyoti Parida)

> Concept redesign by Amlan Jyoti Parida for Garage Collective assessment. Not the official website.

All code and written material in this project were produced with AI assistance. I directed the tools, checked their output against the live site and the source content, and can explain every decision.

## 1. Tools used
| Tool | Used for | Notes |
|---|---|---|
| Claude (claude.ai) | Brief analysis, audit of talbros.com (17 pages fetched and cross-checked), `content.md` source-of-truth inventory, writing and scoping prompts for the other tools, reviewing their output, methodology document draft | Findings in `Talbros_Audit_Findings.md` and `content.md` |
| Gemini | First-pass redesign | Result was too basic; kept only as a starting point |
| GitHub Copilot (agent mode, VS Code) | Code audit of my build; implementing fixes and the design and 3D phase; lint, type-check, build and browser checks | Commits carry a Copilot co-author line |
| Vercel | Hosting, preview and production deployments (connected to GitHub) | |
| PageSpeed Insights / Chrome DevTools | Lighthouse runs, mobile checks, screenshots | Done by me manually |

## 2. Workflow
1. Read the assessment brief; fixed the 7 methodology steps and a time plan.
2. Claude audited the old site and wrote `content.md` (real content only; conflicts flagged).
3. Built a first version with Gemini. Judged it too basic.
4. Copilot audited the repository in read-only mode against the brief; I checked its findings and rewrote them into scoped fix prompts.
5. Phase A (blockers): layout, `noindex`, SEO, accessibility, content fidelity, forms as concept demos.
6. Fix: duplicate React keys. Fix: scale-figure placeholders.
7. Phase B (design): text-first hero, one desktop-only 3D gasket (React Three Fiber) with an SVG fallback on mobile, GSAP scroll reveals, CTA band. Built on a branch with a rollback tag, then merged.
8. Deployed on Vercel; measured Lighthouse; wrote the methodology document.

## 3. Key prompts
- **Audit prompt (Copilot, read-only):** "Do NOT modify any files. Audit this repository... For every finding give severity, file path, what is wrong and the exact fix", covering required pages, noindex and footer rules, content fidelity against `content.md`, SEO, accessibility, 375px responsiveness, performance, code quality, design, and logo.
- **Phase A prompt:** mount Navbar, `<main>` and Footer in the layout; `noindex` in metadata and header (no `robots.txt` disallow); real logo; `next/font`; per-page metadata; accessibility fixes; flag only genuinely conflicting figures; segment mapping only from evidence in `content.md`; forms as labelled concept demos.
- **Duplicate-key prompt:** investigate the root cause rather than suppress the warning; add stable IDs; audit every `.map()`.
- **Stat-fix prompt:** replace three over-flagged placeholders with the source-stated figures plus an attribution line; keep flags only on the Forging and Marelli dates.
- **Phase B prompt:** hero with real text as the LCP element; one lazy-loaded 3D scene on desktop only, with an SVG fallback and reduced-motion support; GSAP reveals; work on a branch; stop and revert if the build fails.

## 4. AI failures and how I fixed them
| # | What the AI got wrong | How I noticed | Fix |
|---|---|---|---|
| 1 | Claude's audit treated the five addresses on the Contact page as evidence against "9 plants", and my first fix prompt flagged employees, plants and partners as unverified. | The live homepage showed `[Figure under verification]` where the site clearly states 2,000 / 9 / 120. | Re-read the source: the figures are consistent across the site. Replaced with the stated values plus "As stated on the current Talbros website; not independently verified." Kept flags only on the genuine date conflicts. |
| 2 | Placeholder text was used as the React `key` for the timeline: the Forging and Marelli entries both had the year `[Figure under verification]`. | A duplicate-key warning appeared once in development and vanished on refresh. | Diagnosed from the data, added stable IDs to every list record, audited all other `.map()` calls, and re-ran lint, type-check, build and reload tests. |
| 3 | Copilot's audit recommended adding a `robots.txt` disallow and a sitemap for the concept build. | Checked against how `noindex` works: blocking crawlers prevents them from reading the tag. | Kept `noindex` in metadata and a response header; no disallow, no sitemap. |
| 4 | The disclaimer footer and navbar existed as components but were never mounted in the root layout, so no page showed them. | Copilot's audit flagged it and I confirmed it in the code. | Mounted both in the layout; the footer note now appears on every page. |
| 5 | Segment-page copy on the original site (brakes, steering, battery management systems, bearings, axles) is unsupported by any division page. | Cross-checking the 17 fetched pages. | Not reused. Segment mapping is built only from explicit evidence in `content.md`, with `[segment mapping to be confirmed]` for the rest. |
| 6 | The 3D scene emitted a three.js clock deprecation warning. | Browser console during the verification run. | Pinned `three` to a known version; warning gone. |
| 7 | Claude's sandbox could not log in to Vercel or reach Google Fonts. | Deploy and build errors in its shell. | I deployed from GitHub myself; the build passes in Vercel and locally. |
| 8 | A second AI tool (ChatGPT) advised making production indexable to raise the SEO score of 66, which breaks the brief's "noindex on every page" rule. My own first Phase C draft also asked for this. | I recognised it as a rule breach and traced the 66 to one failed audit, "Page is blocked from indexing", using Lighthouse. | Kept `noindex` everywhere and documented why SEO is capped. No robots.txt, sitemap or JSON-LD added. |
| 9 | Code had `metadataBase` set to the real company domain (`talbros.com`), so canonical and Open Graph URLs claimed it. | Asked Copilot to report the actual metadata values instead of assuming. | Set `metadataBase` to the concept deployment through `NEXT_PUBLIC_SITE_URL`; verified canonical, `og:url` and the `X-Robots-Tag` header in the built output. |
| 10 | Products and Contact had large layout shifts (CLS about 0.48 and 0.51) because query-driven client components sat behind loading placeholders. | Lighthouse audit before editing. | Rendered the query-driven content on the server; CLS dropped to 0 and PageSpeed Insights mobile now reports performance 100 on all three pages. |

## 5. What I did myself
[FILL: confirm or edit] Before/after screenshots; Lighthouse runs on the live URL; downloading the real logo; git branching, tagging and merging; the Vercel deployment; the decision to restrict 3D to desktop; reading AI output against the live site; recording the walkthrough video.

## 6. Verification notes
- Page text for the audit came from a fetch tool that can return stored copies; findings were re-confirmed on the live site.
- Final PageSpeed Insights mobile scores on the deployed URL (8 Dec 2026), Home / Products / Contact: Performance 100 / 100 / 100, Accessibility 100 / 100 / 100, Best Practices 100 / 100 / 100, SEO 66 / 66 / 66. SEO is capped by the `noindex` the brief requires; it is the only failed SEO audit.
- `npm audit` reports 3 dependency advisories (2 high, 1 critical) in the project; not yet reviewed. `[FILL: result or "left as known issue"]`
- No API keys are committed.
