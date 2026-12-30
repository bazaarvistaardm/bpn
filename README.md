# BPN Fincap · Wealth & Alternatives

Independent BAZAARVISTAAR design concept, BV-FIN-MFD-001 v1.0. The official site remains the source for financial services, transactions and current terms. This project is for representation only and is not deployed.

![Desktop preview](docs/desktop.jpg)

[Mobile preview](docs/mobile.jpg)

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

The production build exports static files to `out/`, suitable for static hosts when separately approved. `npm start` serves that directory on localhost:4173 for review. No publishing workflow or hosting configuration is included.

## Architecture

- Next.js App Router and React with strict TypeScript.
- Tailwind CSS 4 utilities plus a consolidated responsive stylesheet.
- Motion for hero entrance and repeatable scroll reveals. CSS handles the rotating product illustrations with pause, hover, focus and reduced-motion controls.
- Product summaries, risks, team information and investor resource links share one data module.
- Original concept imagery and licensed self-hosted DM Sans and Playfair Display fonts are stored once in `public/`.
- Five investment product dialogs and side-by-side comparisons. Investor resources include six fund tools, eight calculator links, four downloads/learning/contact links and five other service links.
- External Investwell login and phone/email contact. No credentials, financial transactions, tracking or appointment submissions are collected by this preview.

## Verification

Production static export and TypeScript checks pass. Playwright checks at 320, 390, 768 and 1440 px cover layout width, menu, comparison, product details, client login handoff, review contact, resources, team profile and disclosures. A fifth test checks reduced-motion behavior. Chromium 158 was used locally. Desktop and phone screenshots were captured from the production export.

This migration preserves the existing design branch and its ancestor in commit history. The old self-contained HTML and previous screenshots are removed from the current tree. New screenshots show the migrated application.

## Regulatory and content limitations

The source is the existing BPN website and prior design concept. Registration details, names, dates and experience are statements from BPN, not independently certified facts. BPN's MF registration expiry (20 July 2028) differs from the 19 July 2028 date in the HDFC Mutual Fund empanelled distributor list cited in the prior README. Confirm current credentials against certificates before publication. The logo is a concept mark; portraits are represented by initials. The cinematic sailing image is AI-generated. Obtain client approval and professional review before operational use.

The original registrations, risk warning, commission and direct-plan disclosures, policy links and investor links are retained. Existing external links have not been revalidated end-to-end; some destinations previously showed verification screens. No claim of regulatory compliance, endorsement or production authorization is made. The website remains noindex/nofollow and must not be deployed without separate approval.
