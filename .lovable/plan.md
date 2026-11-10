# Improve Google search (SEO)

## What's wrong now
- Your main address is **englishclubwebsite.com**, but the site still tells Google to use the old `the-english-club.lovable.app` address (sitemap, page links, share info). This splits your ranking between two addresses.
- Some useful public pages (courses list, gallery, IELTS prep) are not in the list Google reads.
- Page titles/descriptions are generic on several public pages.

## What I'll do
1. Switch every Google-facing address to **https://englishclubwebsite.com** (sitemap, robots file, page addresses, share info, business info).
2. Add missing public pages to the sitemap: Courses, Gallery, IELTS/TOEFL prep, Radio, Movies (already), Book a Tutor tutor profiles.
3. Write strong English + Arabic titles and descriptions for each public page, targeting searches like "كورسات انجليزي اسكندرية", "English courses Agamy", "IELTS Alexandria", "online English tutor Egypt".
4. Improve the business info Google shows (address in Agamy, phone/WhatsApp, opening hours, Facebook/Instagram, map link) so you can appear in local "near me" results.
5. Make sure private pages (dashboard, admin, profile) stay hidden from Google.
6. Run a fresh SEO check and fix anything it reports.

## After building
- Publish, then add englishclubwebsite.com in Google Search Console and submit the sitemap (I can guide you).
- Also create a free **Google Business Profile** for the club — the biggest boost for local searches.

## Technical details
- Change `SITE_URL` in `src/lib/seo.ts`; update `index.html` og:url/JSON-LD, `public/robots.txt`, `public/sitemap.xml`, menu static shell.
- Extend SEO registry entries; keep sitemap derived from registry; update `seo.test.ts`.
- Opening hours/address details: I'll use what's already in the site; anything missing I'll ask you for.
