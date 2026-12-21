# Chicagoland Real Estate Law Offices (formerly Chicagolandrealestate Law, before that Tommalieh Law): notes

**Rebrand 2026-12-14:** the firm name is now **Chicagolandrealestate Law** (domain chicagolandrealestatelaw.com). Attorney Tamir Tommalieh's name, his bio page `/tamir-tommalieh` and his LinkedIn stay. All "Tommalieh Law" text across pages, metadata, schema, blog posts and the article-generator prompt was replaced. Logo: the owner-supplied CHICAGOLAND / REAL ESTATE LAW file (`public/images/chicagoland-law-logo.png`, transparent). `og-default.jpg` was rebuilt with it.


**Name change 2026-12-21:** per Refat, the firm is now shown as **Chicagoland Real Estate Law Offices** everywhere (`FIRM.name` / `FIRM.legalName`, page text, footer, form consent, structured data, blog posts, article-generator prompt). Domain, email and URLs unchanged. `buildMetadata()` now returns an absolute title, so tab titles name the firm once instead of twice.

**URL restructure 2026-12-20:** practice pages moved from `/orland-park/<slug>` to `/practice-areas/<slug>`, and town pages from `/<town>/real-estate-lawyer` to `/areas-we-serve/<town>`, so practice pages aren't tied to Orland Park (the office is in Orland Hills). Every old URL 301s to its new one (`next.config.mjs`). Build links with `practiceAreaPath()` / `locationPath()` from `lib/constants.ts`. Practice page H1s and meta titles now say "in the Chicago Suburbs" instead of "in Orland Park, IL". New town pages go in `app/areas-we-serve/<town>/page.tsx`, plus a `LOCATIONS` entry and a slug in the `LOCATION_SLUGS` redirect list only if the town had an old URL.

## Legal/compliance gate (~/website-protocol/WEBSITE-PROTOCOL.md), run 2026-12-14

### Done
- [x] **Placeholder testimonials removed** (5 invented reviews, one of them about foreclosure, a retired practice area). `lib/testimonials.ts` is empty. The home reviews section, the "Reviews" nav link and the sitemap entry are hidden, and `/reviews` redirects to `/our-firm` until real reviews are added. Each review now needs a `source` field, and the past-results disclaimer shows with them.
- [x] **Foreclosure representation claims removed** from the Aurora, Chicago, Joliet and Tinley Park pages, the Joliet FAQ, the attorney bio and the news meta description. They're reworded as short-sale help (Foreclosure Defense was retired as a practice area).
- [x] Unprovable puffery softened: "for years of transactions" on the bio, and the "Real feedback" reviews subtitle.
- [x] New pages: `/privacy`, `/terms`, `/disclaimer` (attorney advertising, no attorney–client relationship, no guarantee), `/accessibility` (WCAG 2.2 AA, report-a-barrier contact). All are linked in the footer and added to the sitemap.
- [x] Footer: full attorney-advertising disclaimer, responsible attorney + address, legal links, ©.
- [x] Both forms have a consent line + "don't send confidential info / no attorney–client relationship" + privacy/disclaimer links, plus real `<label for>` and `autocomplete`. The pop-up has Esc to close, a focus trap, focus moved on each step and returned on close, `aria-pressed` case-type buttons, and a fieldset/legend.
- [x] Accessibility: skip link, always-visible focus outline, reduced-motion support, gold text darkened from #a8813a (3.6:1, failing) to #836230 (5.6:1), keyboard-operable desktop dropdowns, `aria-expanded` on the mobile menu/accordions/FAQ, 44px tap targets on icons, decorative icons hidden from screen readers.
- [x] No trackers or analytics on the site, so no cookie banner is needed. The privacy policy discloses Vercel, FormSubmit and the Google Maps embed.
- [x] Lighthouse accessibility **100/100, 0 failed audits** on 7 page types (mobile). Reports are in `audit/`.
- [x] `IMAGE-CREDITS.md` written.

### Needs the client (Tamir)
- [ ] **Exact registered entity name**: is "Chicagoland Real Estate Law Offices" registered with the IL Secretary of State, and is it a P.C./LLC → `FIRM.legalName` in `lib/constants.ts`. Under IRPC 7.1 a firm trade name can't be misleading and must match how the firm actually practices, so confirm it's registered and that he's cleared it with the ARDC
- [ ] **Facebook page** is still facebook.com/tommaliehlaw (in `lib/constants.ts`). Rename the page or swap in the new URL
- [ ] **Office hours.** "Monday–Sunday, 12:01 AM – 11:59 PM" reads as 24/7 availability, which is a claim we can't back up. Replace it with real hours (it's also in the schema `openingHoursSpecification`)
- [ ] **Real reviews:** ask for permission to quote his Google/Avvo reviews word for word, then add them to `lib/testimonials.ts` and turn the nav link back on
- [ ] Source of `hero-cover.jpg` / `og-default.jpg` (see IMAGE-CREDITS.md)
- [ ] Confirm the bio facts: JD school/year, "all Cook, Will, and DuPage County courts", any federal admission. (headshot added 2026-12-14)
- [ ] Confirm he still handles short sales and real estate litigation
- [ ] **He must review and approve the legal pages** (privacy/terms/disclaimer). We provide templates, not legal advice
- [ ] **AI-generated blog articles** (GitHub Action) need attorney review before or after publishing. Under IRPC 7.1 he's responsible for their accuracy. Consider switching the Action to open a PR instead of committing straight to main
- [ ] Sign-off email on content + policies (keep on file)
- [ ] Domain `chicagolandrealestatelaw.com` registered in the firm's name, not ours

### Still to do (manual)
- [ ] Hands-on keyboard-only pass in a real browser (pop-up form, dropdowns, mobile menu) and a quick NVDA/VoiceOver check. The automated checks pass, but these were not tested by hand
