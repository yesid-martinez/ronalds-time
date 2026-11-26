# AGENTS.md — Ronald's Time

## Product

Ronald's Time is a mobile-first catalog for browsing men's watches from Invicta and TechnoMarine. The initial catalog is expected to contain around 30 products, using local frontend data and images.

The app helps visitors discover watches, search and filter the catalog, and view product details. It is not a store: do not add a cart, checkout, payments, accounts, inventory integrations, or a database unless the product direction changes.

## Product and data rules

- Show only product information confirmed by a trusted source. Do not invent prices, specifications, discounts, warranties, or availability for the published catalog. Explicitly authorized local-only example prices may be used during development if they are clearly documented as examples and replaced before publishing.
- Keep watch data separate from presentation. Use typed product data and stable identifiers; derive search, filters, and sorting from the catalog.
- Make product discovery clear: responsive watch cards, useful search and filters, sensible sorting, and helpful empty states.
- Use reference sites for research only. Do not copy their branding, text, images, or layouts; keep Ronald's Time visually distinct.

## Experience and implementation

- Design for mobile first, then adapt for larger screens.
- Keep the interface accessible: semantic controls, keyboard support, visible focus, readable contrast, and comfortable touch targets.
- Optimize product images for the catalog: reserve their display space and lazy-load images below the fold.
- Follow the existing project stack and conventions. Avoid unnecessary dependencies, abstractions, and unrelated refactors.
- Make one small, focused change at a time. Inspect the relevant code before editing and ask when product requirements or source data are unclear.

## Quality and collaboration

- Run the relevant project checks for each change and add tests for non-trivial catalog behavior.
- Do not create or merge pull requests, push, deploy, or commit without the user's explicit approval.
- Do not rewrite shared Git history or alter secrets and production settings.
- When reporting work, summarize the outcome, files changed, checks run, limitations, and Git state. Stop after the assigned task.
