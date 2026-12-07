# Talbros.com Audit Findings (Methodology Step 1: working draft)

Source: text/markup of 17 pages fetched via a web-fetch tool on 7 Dec 2026. Some results are stored copies (retrieved dates range from 12 Nov to 6 Dec 2026), so confirm each item on the live site.

NOT YET DONE (must be done by you, in a browser):
- Screenshots (desktop 1440px and mobile 375px) of every page: needed for the audit and the before/after slides.
- Lighthouse / PageSpeed Insights mobile run on Home, Company, one segment page, Contact, Investors (pagespeed.web.dev).
- Visual checks (contrast, tap targets, overflow, animation behaviour). Everything below is from text/markup only.

---

## A. Fact contradictions (report, do not resolve)

| # | Where | What the site says | Conflict |
|---|-------|--------------------|----------|
| 1 | Home, "A Global Producer" section | "strong presence spanning across 500+ countries" | Impossible figure (there are ~195 countries). Brief calls the scale "120 partners worldwide". Probably a typo for "500+ customers/partners/locations": unknown. Show as [Figure under verification]. |
| 2 | Home stat strip | 2000 Employees / 9 Manufacturing Plants / 120 Partners | Same section says "over 2000 employees". Contact page lists only 5 address blocks, which cannot be reconciled with "9 plants". Plant count is unverified. |
| 3 | Forging start year | Company timeline: "2005, Talbros Forging Operations commenced" | Forging Division page: "Established in 2006". |
| 4 | Marelli JV year and name | Company timeline: "2011, Partnered with Magneti Marelli" | Marelli JV page: "Established in 2012 ... 50:50 JV with Marelli Suspension Systems Italy SpA". Home calls the partner "Marelli Holdings Co. Ltd." (a third name). |
| 5 | Marugo naming | Timeline: "Marugo Rubber Co. Ltd." | Home: "Marugo Rubber Industries Ltd."; JV page: "Marugo Rubber Industries, Japan". |
| 6 | Chairman / leadership | Naresh Talwar: "Director", yet bio says Chairman "from 2000 till March 2026". Umesh Talwar: titled "Chairman", bio says VC & MD since 2000 and Chairman "effective 1st April, 2026". | Page is under heading "Company Founders" but mixes former and new roles; Varun Talwar is now "Vice-Chairman and MD". News (2022) calls Anuj Talwar "Joint Managing Director" while Company page says "Managing Director". Needs verification before reuse. |
| 7 | Name spelling | "Navin Juneja" (Company page) | "Naveen Juneja" (News, 2015). Also listed as both "Director / Group CFO" and a separate "CFO" (Manish Khanna). Not a contradiction per se, but confusing. |
| 8 | Group name | "Talbros Group" (home) vs "Talwar Group" (Naresh Talwar bio: "led several Companies of the Talwar Group") | Naming inconsistency. |
| 9 | Phone numbers | Footer: +91-129-2251400 | Contact page HQ: "+91-0129-4960400" (also malformed: +91 followed by trunk 0). |
| 10 | Segment copy vs product range | Passenger page: "suspension systems, steering components, and brake parts". Commercial: "efficient braking solutions". EV: "battery management systems ... powertrain solutions". Industrial: "precision-engineered bearings". Agri: "heavy-duty axles and transmission components". | None of these products (steering, brakes, BMS, powertrain, bearings, axles) appear in the company/division pages, which list gaskets, sealings, heat shields, plastics, forgings, chassis/suspension/BIW, anti-vibration parts and hoses. Segment-page copy looks generic and is **unsupported**: do not carry over as fact. |
| 11 | Years | Home: "over six decades"; 1956 founding | Brief says "over 65 years". 1956 to 2026 is 70 years. Not wrong, just inconsistent phrasing. |

## B. Wix template leftovers / data errors

- Company page: every timeline entry (1956, 2005, 2008, 2011, 2012) still shows **mysite@wix.com** and **(123)456-789**.
- Footer "talbros@talbros.com" on every page has an href of **mailto:info@mysite.com**, so clicking the email opens the wrong address.
- Contact page: division contact emails appear mismatched to their domains. Forging contact is on a marellitalbros.com address; the Marelli Talbros entry has a talbrosmarugo.com address. Heading/address pairing in the markup looks offset by one block. Verify visually before reusing.
- Typos: "Divison*" (contact form label), "CHILDREN'S EDUCTAION" (Sustainability), image alt "Auxiliary Diesel Eenerator", "FY 2018 - 19" mislabelled in blocks.
- Footer "© 2024" on talbros.com vs "© 2026" on investors.talbros.com.

## C. Investor section

- Two systems: Wix `/investors` (nav links go to the investors.talbros.com subdomain, but the footer and some links still go to /investors) and a separate Next.js-style subdomain with 34 SEBI Reg. 46 categories.
- Wix /investors page: huge stacked list of FY/quarter PDF links, duplicated headings, several entries with no link ("Quarter 4", "Half 2"), mixed labels ("Annual Returns", "Share Holding Pattern", "Related Party Transactions", "Corporate Governance", "Secretarial Compliance Report"), and PDFs hosted on three different domains (talbros.com/_files, storage.unitedwebnetwork.com, filesusr.com). Same PDF reused under different headings in places.
- Home "STOCK PRICE" heading has no stock data, only generic CSR-style paragraph.
- Investor subdomain "News" link goes to investors.talbros.com/news; main-site News links to /news (two different news destinations).
- Stock photos on the investor page ("young businesswoman using tablet PC", "Image by Invest Europe") add nothing.

## D. Content and UX

- **No RFQ path**: Contact form fields are Name, Division, Email, Company, Phone, Message. No part/drawing upload, volume, application, or segment fields. A separate Supplier form exists. Promise is "within a few working days".
- Careers: no openings, no roles, form needs a **CV link** (no upload), no email or privacy notice. Only text: "We are looking for talent. Apply online."
- Segment pages: one short paragraph plus a grid of untitled cut-out product images (filenames like "PV 1-Photoroom.png"), no product names, no specs, no segment-to-product mapping, no CTA.
- Company page conflates About, Mission & Vision, Legacy and Management in one page, yet the nav has four links that all point to /company.
- Nav labels: "Business Queries" and "Supplier" both point to /contact.
- Nav has 20+ links across 8 top-level items with duplicated mobile menu markup in the DOM.
- News: all items are third-party YouTube interviews (latest 12 Feb 2026), no press releases or company announcements.
- Sustainability: no metrics or targets; duplicated "What is sustainability to us?" block; stock imagery.
- Tagline "Move the Auto World" is present, but there is no value proposition, no proof points (capabilities, certifications) on the home page.
- Downloaded brochure PDF is the only conversion path.

## E. Visual / imagery

- Hero and section images are generic stock (alt text such as "Cars For Sale Stock Lot Row. Car Dealer Inventory", "young businesswoman using tablet PC", "Image by Rock Staar"). They do not show Talbros products or plants.
- Sustainability image filename "feeding-poor-hands-beggar-poverty-600nw-1013059525.webp" matches stock-site preview naming (licence unknown; avoid reusing).
- Product cut-outs are the strongest real assets (white-background PNGs).

## F. SEO / accessibility (from fetched head data and markup)

- Platform: Wix ("meta-generator: Wix.com Website Builder").
- Titles are all-caps and formulaic ("COMPANY | TALBROS"). No unique, descriptive titles.
- **No meta description** found in head data on any talbros.com page (present only on the investors subdomain, and just says "Investors | Talbros"). Verify with View Source.
- Open Graph: title/url/type/site_name only. No og:description or og:image; twitter:card is summary_large_image with no image.
- Headings: segment pages use an H4 for the page title and no H1; other pages render the H1 as a bare word ("COMPANY", "NEWS") after the content. Skipped levels, duplicated H4s on Investors. Homepage heading levels unverified (marquee text appears duplicated: "LEADERSHIP LEADERSHIP FUTURE FUTURE DRIVING DRIVING").
- Alt text: product images have empty alt; hero images carry stock-photo titles.
- Business address is plain text; no structured data found.

## G. Performance (to be measured)

- Wix pages with large numbers of images (segment pages ~15 images each) and animated sections. Expect heavy JS and slow LCP on mobile. **Run PageSpeed Insights and record real scores.** Do not quote any number until measured.

---

## What the redesign should fix (maps to audit)

1. Real RFQ form (segment, product family, quantity, drawing upload placeholder).
2. One consolidated Investors hub on a single domain with categorised SEBI Reg. 46 links (link out to the existing PDFs; do not re-host).
3. Product explorer filterable by segment, built only from explicitly stated mappings; unknown mappings marked [to be confirmed].
4. Company & Legacy page with a clean 1956 to 2012 timeline, with the date conflicts flagged.
5. Remove or flag every unsupported claim (500+ countries, BMS, brakes, bearings).
6. Per-page title, meta description, OG tags, one H1 per page, alt text.
