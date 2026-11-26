# Handoff — Ronald's Time

## Project at a glance

Ronald's Time is a mobile-first catalog for browsing men's Invicta and TechnoMarine watches. It is not an online store. The app uses React, TypeScript, and Vite, with local typed catalog data and product images.

## Current experience

- `/catalogo` shows regular catalog prices; `/blackfriday` shows Black Friday prices.
- `/resistencia-al-agua` is an educational guide. Its visual table image is still a placeholder for the owner to supply.
- `/opiniones` and the review area on watch details are UI previews only. Ratings, comments, and submission are disabled; nothing is stored or published.
- Watch details use the existing hash route pattern. Search and catalog filters are client-side.
- The site has a black-and-gold visual identity, a full-screen mobile navigation menu, and a shared informational footer.
- The document uses `viewport-fit=cover` and a dark theme color. Root backgrounds are dark so iOS Safari/Brave overscroll does not reveal the former light background.

## Important product rules

These come from `AGENTS.md` and should be preserved:

- Keep the product focused on discovering watches. Do not add a cart, checkout, payment processing, accounts, inventory integrations, or a database unless the product direction changes.
- Keep watch data separate from presentation, typed, and keyed by stable identifiers. Derive search, filters, and sorting from the catalog.
- Publish only product facts confirmed by trusted sources. Do not invent prices, specifications, discounts, warranties, or availability.
- Some catalog prices are documented as local examples in `README.md`; verify and replace any examples before publishing. The locally specified prices for Invicta 6977 are COP 380,000 regular and COP 300,000 Black Friday.
- Do not expose internal costs or confidential source material. `docs/` is ignored by Git and may contain confidential data.
- Do not copy branding, text, imagery, or layouts from reference sites. Keep the Ronald's Time identity distinct.
- Maintain mobile-first responsive behavior, semantic controls, keyboard support, visible focus, readable contrast, comfortable touch targets, and reserved/lazy-loaded product imagery.
- Avoid unrelated refactors and unnecessary dependencies. Ask when product requirements or source data are unclear.

## Code map

- `src/App.tsx`: pathname-based page selection and shared page layout.
- `src/data/` and `src/types/watch.ts`: local catalog and product types.
- `src/components/catalog/`: catalog UI, navigation, footer, watch details, WhatsApp contact, and disabled review preview.
- `src/pages/WaterResistanceGuide.tsx`: educational guide content and reserved image slot.
- `src/pages/OpinionsPage.tsx`: disabled opinions preview.
- `src/App.css`, `src/index.css`, and `index.html`: shared visual system, responsive layout, root backgrounds, viewport and theme metadata.

## Follow-up and limitations

- The safe-area change passed lint and production build checks, but still needs confirmation on a physical iPhone in Safari and Brave.
- Confirm footer claims such as direct importing, secure purchases, nationwide shipping, and warranty coverage before publication.
- Add official social links, confirmed payment information, and real legal/help pages only when the owner supplies the details.
- Do not enable opinions until the owner defines how reviews are collected, moderated, and stored.
- The guide's general advice must not override a watch manufacturer's specific recommendations.

## Git and collaboration

- The requested code and documentation changes are committed on `develop` and merged into local `master`; no push was requested or performed.
- Return to `develop` for continued work. Preserve its commits; do not reset or rewrite shared history.
- The owner explicitly authorized commits and the local merge for this task. For future sessions, do not commit, push, deploy, or create/merge pull requests without explicit approval.
- `.agents/` and `skills-lock.json` are local untracked tooling files; they were intentionally left out of project commits and should not be deleted or committed without approval.
- Before making changes, read `AGENTS.md` and check `git status`. Run `npm run lint` and `npm run build` for relevant code changes.
