# AI_LOG.md: Talbros Concept Redesign (Amlan Jyoti Parida)

> Concept redesign for Garage Collective assessment. Not the official website.

## 1. Tools used
| Tool | Used for | Notes |
|---|---|---|
| Claude (claude.ai) | Brief analysis, site audit (page fetch + analysis), content inventory, persona/sitemap drafts | Fetched 17 talbros.com pages via web fetch; findings in Talbros_Audit_Findings.md and content.md |
| [Code generation tool: fill in] | Next.js scaffold, R3F scene, pages | [fill in] |
| [Other: Lighthouse / PageSpeed Insights / DevTools] | Performance audit | Done by me, manually |

## 2. Workflow (update as you go)
1. 7 Dec, ~22:00: Read assessment brief with Claude; agreed 7 methodology steps and deadline plan.
2. 7 Dec, ~22:30: Claude fetched homepage + 16 inner pages (company, 6 segments, 4 divisions, investors x2, careers, contact, news, sustainability) and produced audit findings + content.md.
3. [Next: personas, brand analysis, sitemap, scaffold, 3D hero, build, deploy, Lighthouse, docs, video]

## 3. Key prompts (paste the real ones you send)
- P1 (audit): "THIS IS THEIR PRESENT WEBSITE https://www.talbros.com/ ANALYSE IT AND LETS COOOK..."
- [P2 ...]

## 4. AI failures and how I fixed them (need at least 2: record real ones)
| # | What the AI got wrong | How I noticed | Fix |
|---|---|---|---|
| 1 | Attempted to fetch guessed URLs (/about-us, /legacy, /management) that don't exist; tool refused them | Error: URL not in prior results | Used the real URLs from the site's own navigation (/company etc.) |
| 2 | [Add real failure, e.g. R3F canvas SSR error, GSAP/Lenis conflict] | | |

## 5. What I did myself
- [Screenshots, Lighthouse runs, logo/asset download, design decisions, deployment, video: fill in]

## 6. Verification notes
- Page text came from a fetch tool that may return stored copies; each finding to be confirmed on the live site before it goes in the final methodology document.
