# Portfolio master reference (Ajaykumar Arulrajakumar)

The one file to read before changing the portfolio, resume or LinkedIn. Keep it updated when something changes.
Last updated: 16 Dec 2026, when the 3D site went live.

## 1. Where everything lives

| What | Where |
|---|---|
| Live site | https://ajaykumararulrajakumar.github.io |
| Built site (served by GitHub Pages) | repo `AjaykumarArulrajakumar/AjaykumarArulrajakumar.github.io`, branch `main` (root) |
| Editable source (Next.js) | same repo, branch `source` (also zipped at `portfolio-site/3d-preview/portfolio-3d-source.zip` in project files) |
| Project code and notebooks | repo `AjaykumarArulrajakumar/data-analyst-portfolio` (01 ShopNest, 02 review triage, 03 case studies, 04 AI RCA, 05 n8n sales funnel) |
| Preview link (review before going live) | https://claude.ai/artifact/52dfZG7SYwmq6RBZ1hCRAP |
| Resume (Word and PDF) | project files `resume/Ajaykumar_Arulrajakumar_Data_Analyst_Resume.docx` and `.pdf`; site copy at `public/resume.pdf` |
| LinkedIn copy | project files `linkedin/linkedin-final-profile.md` (paste into LinkedIn by hand) |
| Intro video | project files `intro-video/final/` (site files in `public/hero/`) |
| n8n workflows and run guide | project files `portfolio-site/n8n-run-kit/HOW-TO-RUN.md` |
| AI RCA project files | project files `portfolio-site/rca-assistant/` |
| SkilloVilla capstone files | project files `portfolio-site/skillovilla-capstone/` |
| Change log | project files `portfolio-site/STATUS.md` |

## 2. The one file to edit: `src/data/content.ts`

All text on the site comes from this file. Components only read it.

| To change | Edit in content.ts |
|---|---|
| Name, role, city, email, phone, links, summary, "open to" line | `profile` |
| The number cards (1.1M rows, 7 certifications, 8 case studies...) | `metrics` |
| Tools and skills tiles | `skills` (icon in `skillIcons`, family in `skillFamilies`: Query, Code, Visualise, AI and automation, Methods, Domain) |
| Jobs and education timeline | `experience` |
| Certificates | `certifications` (image files go in `public/certs/`, a `-thumb.webp` beside each) |
| Projects | `allProjects` (one object per project) and the `FEATURED` list at the bottom |

Which projects show in the Work tabs is set in `src/components/sections/Projects.tsx`:
- `FEATURED` = the 3 first tabs: `ai-rca-assistant`, `airline-cascade`, `food-delivery`
- `MORE_ORDER` = the 5 behind "View more projects": `ai-review-triage`, `n8n-sales-funnel`, `payments-churn`, `shopnest`, `retail-inventory`

### Add a new project
1. Copy an existing project object in `allProjects`, give it a new `slug`, and fill in title, tag, dataLabel, problem, result, recommendations, tools, charts, code.
2. Put chart images in `public/charts/` as `.webp` (full resolution, lossless).
3. Put code files in `public/code/<slug>/`.
4. Add the slug to `FEATURED` in content.ts, and to `FEATURED` or `MORE_ORDER` in Projects.tsx.
5. Update the "case studies" number in `metrics`.
6. Add it to the resume and LinkedIn copy too (section 6).

### Add a new certificate
Add an entry to `certifications`, save the image to `public/certs/` (blur any learner or ID number first), and update the "certifications earned" number in `metrics`.

## 3. Current content (16 Dec 2026)

Projects (8), with the data label that must stay with each:

| Slug | Title | Data |
|---|---|---|
| ai-rca-assistant | AI Revenue Root-Cause Assistant | Real (UCI Online Retail, 541,909 rows). 49 weeks, 16 flagged, 12 traced to a cause. Gemini step tested WITHOUT a key (rule fallback only) |
| airline-cascade | Airline Delay Cascade and Schedule Resilience | Real |
| food-delivery | Food Delivery: The On-Time Promise | Real orders plus synthetic store data |
| ai-review-triage | AI Customer Review Triage Pipeline | Real. Only the keyword baseline has run; no LLM accuracy claims |
| n8n-sales-funnel | AI Sales Funnel Automation in n8n (SkilloVilla capstone) | Test data, 13 self-written submissions: 13/13 ran, 12/13 matched. Sheets and Gmail were local stand-ins |
| payments-churn | Payment Failure Analysis and Churn Risk | Synthetic (method demo) |
| shopnest | E-commerce Delivery Deep Dive (ShopNest) | Real. 7.7% to 3.9% late only with the longer promise (22.8 to 28.0 days) |
| retail-inventory | Retail Demand and Inventory Optimisation | Real plus synthetic inventory |

Dropped everywhere: supplier scorecard.

Certifications (10): SkilloVilla Certified Data Analyst, Data Analytics and Generative AI (Platinum, Dec 2026); Python Fundamentals (Sep 2026); Data Visualization in Power BI (Aug 2026); Structured Problem Solving and Case Studies (Aug 2026); SQL Beginner to Advanced (Jul 2026); Excel Beginner to Advanced (Jun 2026); CMI Level 7 Diploma in Strategic Management and Leadership Practice (Chartered Management Institute, Ofqual 603/4837/9, Jun 2023); Become a Data Analyst (LinkedIn Learning, Jun 2022); Master Microsoft Excel (LinkedIn Learning, May 2022, credential AUPFTe1U7xL4MxvSKz_W18R_L01E); The Fresh Connection: Value Chain Management business simulation (Feb 2022, credential WN75NSG7HMBUCCBU). Certificates without an image use a `link` field, and their View button opens that credential page. The SkilloVilla GenAI modules (prompting, AI media, AI analytics, n8n, APIs, agents, MCP) are skills under the Platinum certificate, not separate certificates.

Work: PayPal, Customer Solutions Specialist (title only, not "Quality and Insights"), Jul 2024 to Jul 2026 (ended). Domino's UK, Store Manager, full-time, Dec 2022 to Jan 2023. IndiGo (aviation operations). MSc Supply Chain Management.

## 4. Rules (apply to site, resume and LinkedIn)

- Name: "Ajaykumar Arulrajakumar" everywhere it is shown. "Ajaykumar A" only in links and sharing (page titles, og tags, URLs).
- Target roles: Data, Financial, Business, Supply Chain or any analyst role.
- No symbols: no middots, arrows, en dashes, curly quotes, "+" or "x" shorthand. "Resume", not "Résumé". Kept: bullets, "|", "%", "P&L", "+91".
- Honesty: label real, synthetic and test data; Power BI only claimed for ShopNest; no invented market stats; the PayPal-related payments project is synthetic.
- Never show the CMI learner number.
- Process: preview every change to Aj first; nothing goes live without Aj's go.

Design rules: cream #F5F1E8 background, navy #172B46 headings, charcoal #252B33, stone #D6D0C4, teal #397F78 buttons (about 5%), champagne #D6C6A5, muted amber for KPI numbers. No solid cream cards behind text. No "01 / 08" numbering. No instruction text on pages. Tools section flat 2D. Hero: one play button, name shown once (ghost name behind the video), few faint glyph particles. One 3D background piece per section, no overlapping animations. Avoid blur filter animations, nested preserve-3d and infinite loops (they caused black areas on large screens).

## 5. Build and deploy

```bash
# once: get the source
git clone -b source https://github.com/AjaykumarArulrajakumar/AjaykumarArulrajakumar.github.io portfolio-src
cd portfolio-src && npm install        # needs TypeScript 5 (not 7)

npm run dev                            # local preview at http://localhost:3000
npm run build                          # writes the static site to out/

# preview copy for the claude.ai artifact
python3 scripts-relativize.py out preview-out

# go live (only after Aj says go): copy out/ over the main branch root
git clone -b main https://github.com/AjaykumarArulrajakumar/AjaykumarArulrajakumar.github.io live
cd live && git rm -rq . && cp -r ../portfolio-src/out/. . && touch .nojekyll
git add -A && git commit -m "Update site" && git push
```

GitHub Pages updates within a minute or two of the push. Commit source changes to the `source` branch too.

Replacing the intro video: put new `hero.mp4`, `hero.webm` and `poster.jpg` in `public/hero/` (768x960 portrait crop from a 1280x720 clip, crop 576x720 at x=352, keep it about 1 to 2 MB), then rebuild.

Replacing the resume on the site: copy the new PDF to `public/resume.pdf`, rebuild, deploy.

## 6. Keeping resume and LinkedIn in step

When a project, certificate, job date or headline changes, update all three:
1. `src/data/content.ts` (site)
2. Resume Word and PDF in project files `resume/`, then copy the PDF to `public/resume.pdf`
3. LinkedIn copy in project files `linkedin/linkedin-final-profile.md`, then paste into LinkedIn

Portfolio URL used on the resume and LinkedIn: https://ajaykumararulrajakumar.github.io
