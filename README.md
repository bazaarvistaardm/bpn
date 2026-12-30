# BPN Fincap · Wealth & Alternatives

Tailored BAZAARVISTAAR design concept for BPN Fincap, BV-FIN-MFD-001 v1.0. Prepared as a prospective-client presentation, not an authorized replacement website. The official site remains the source for financial services, transactions and current terms. This project is for representation only.

**[Open the interactive GitHub Pages sample](https://bazaarvistaardm.github.io/bpn/)**. The official BPN site remains unchanged.

![Desktop presentation](docs/presentation-desktop.jpg)

[Mobile presentation](docs/presentation-mobile.jpg) · [Leadership cards](docs/presentation-team.jpg) · [Service ecosystem](docs/ecosystem-desktop.jpg)

## Development

Requires Node.js 22+ or 24 LTS. Exact versions are in package.json and the lockfile.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The normal production build exports static files to `out/`. `npm start` serves that directory on localhost:4173 for review.

## GitHub Pages preview

The existing sample uses GitHub Pages branch publishing from `main` at the repository root. Next.js must be built for the `/bpn` base path, with compiled HTML, JavaScript, CSS and media present at the publishing source. A `.nojekyll` file prevents the Jekyll build from ignoring `_next` or converting this README into the homepage.

After editing the source, run:

```sh
npm run build:pages
npm run test:pages
```

Commit the source changes and the files listed in `.pages-export.json` together (including removals). The export script replaces only generated files. The generated root entry page and `_next/` assets are necessary deployment artifacts; edit the React source under `app/` and `components/` instead. Keep the Pages publishing source on the root of `main`. Do not connect the official BPN domain.

## Architecture

- Next.js App Router and React with strict TypeScript.
- Tailwind CSS 4 utilities plus a consolidated responsive stylesheet.
- Motion for hero entrance and repeatable scroll reveals. The wealth-products section uses a single CSS angle animation for a 36-second clockwise elliptical orbit, synchronized SVG radial lines and counter-rotating, upright 3D product graphics. Hover, keyboard focus, manual pause and reduced-motion preferences are supported. The orbit pauses offscreen.
- Product summaries, risks, team information and investor resource links share one data module.
- Original concept imagery (including the new service artwork) and licensed self-hosted DM Sans and Playfair Display fonts are stored as source assets in `app/assets/` and bundled by Next.js into the generated static export.
- Five direct core-product links in the rotating ecosystem and comparative details; five additional published service profiles and links (life insurance, fixed deposits, equity, commodity and currency trading). Investor resources include six fund tools, eight calculator links and four downloads/learning/contact links. Additional services are in their own section instead of a duplicate resource tab.
- External Investwell login and phone/email contact, with locally composed topic-specific enquiry drafts. No credentials, financial transactions, tracking or appointment submissions are collected by this preview.

## Verification

Production static export and TypeScript checks pass. Playwright checks at 320, 390, 768, 1024 and 1440 px cover layout width, menu, comparison, product details, client login handoff, review contact, resources, team profile and disclosures. Additional tests sample the full orbit at 15-degree intervals in each viewport, verify geometry, spoke alignment, label orientation, overlap, the 36-second cycle, link targets, pointer/keyboard pause and reduced motion. Chromium was used locally; physical-device and other browser testing remain outstanding. Additional tests cover each of the five supporting-service links, all four team profiles and local topic-specific email drafts. The 14 Chromium tests pass. Screenshots show the client-presentation design in the production export.

This migration preserves the existing design branch and its ancestor in commit history. The old self-contained HTML was replaced by the generated Next.js entry page. The previous design screenshots are removed from the current tree. New screenshots show the migrated application.

## Regulatory and content limitations

The source is the existing BPN website and prior design concept. On 30 December 2026 the live homepage listed Mutual Funds, SIF, PMS, AIF and GIFT City Funds; its Our Team and About Us pages listed the four members and the founding story. The five supporting service destinations were preserved from BPN’s published site navigation/content, but some destination pages returned verification screens; confirm current availability and all distribution arrangements with BPN before production use. Registration details, names, dates and experience are statements from BPN, not independently certified facts. BPN's MF registration expiry (20 July 2028) differs from the 19 July 2028 date in the HDFC Mutual Fund empanelled distributor list cited in the prior README. Confirm current credentials against certificates before publication. This presentation uses the BPN logo previously sourced from https://bpnfincap.com/wp-content/uploads/2023/12/Logo2.png, for demonstration only. Member cards use original symbolic 3D graphics with initials, rather than copied or simulated portraits. The heritage-inspired hero is AI-generated and not a documentary photograph or depiction of the BPN office. All product and leadership graphics are original AI-generated concept artwork. Obtain client approval and professional review before operational use.

The original registrations, risk warning, commission and direct-plan disclosures, policy links and investor links are retained. Existing external links have not been revalidated end-to-end; some destinations previously showed verification screens. No claim of regulatory compliance, endorsement or production authorization is made. The website remains noindex/nofollow and must not be connected to the official domain or promoted as production without separate approval.
