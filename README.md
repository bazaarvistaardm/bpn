# BPN Fincap · Wealth & Alternatives

Independent BAZAARVISTAAR design concept, BV-FIN-MFD-001 v1.0. The official site remains the source for financial services, transactions and current terms. This project is for representation only.

**[Open the interactive GitHub Pages sample](https://bazaarvistaardm.github.io/bpn/)**. The official BPN site remains unchanged.

![Desktop service ecosystem](docs/ecosystem-desktop.jpg)

[Mobile service ecosystem](docs/ecosystem-mobile.jpg)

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
- Five direct product-page links in the ecosystem; the existing product dialogs remain available through the side-by-side comparison. Investor resources include six fund tools, eight calculator links, four downloads/learning/contact links and five other service links.
- External Investwell login and phone/email contact. No credentials, financial transactions, tracking or appointment submissions are collected by this preview.

## Verification

Production static export and TypeScript checks pass. Playwright checks at 320, 390, 768, 1024 and 1440 px cover layout width, menu, comparison, product details, client login handoff, review contact, resources, team profile and disclosures. Additional tests sample the full orbit at 15-degree intervals in each viewport, verify geometry, spoke alignment, label orientation, overlap, the 36-second cycle, link targets, pointer/keyboard pause and reduced motion. Chromium was used locally; physical-device and other browser testing remain outstanding. The screenshots below show the service ecosystem in the production export.

This migration preserves the existing design branch and its ancestor in commit history. The old self-contained HTML was replaced by the generated Next.js entry page. The previous design screenshots are removed from the current tree. New screenshots show the migrated application.

## Regulatory and content limitations

The source is the existing BPN website and prior design concept. Registration details, names, dates and experience are statements from BPN, not independently certified facts. BPN's MF registration expiry (20 July 2028) differs from the 19 July 2028 date in the HDFC Mutual Fund empanelled distributor list cited in the prior README. Confirm current credentials against certificates before publication. The header/footer use a concept mark; the service ecosystem uses the official logo published by BPN at https://bpnfincap.com/wp-content/uploads/2023/12/Logo2.png, for this demonstration only. Portraits are represented by initials. The cinematic sailing image and service graphics are AI-generated. Obtain client approval and professional review before operational use.

The original registrations, risk warning, commission and direct-plan disclosures, policy links and investor links are retained. Existing external links have not been revalidated end-to-end; some destinations previously showed verification screens. No claim of regulatory compliance, endorsement or production authorization is made. The website remains noindex/nofollow and must not be connected to the official domain or promoted as production without separate approval.
