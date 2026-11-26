# Ronald's Time

A digital watch catalog designed to make it easy to browse, compare, and discover products. The first release will focus on men's watches from **Invicta** and **TechnoMarine**.

> **Project status:** the catalog includes 27 watches, collection/model/reference search, brand and collection filters, and individual watch pages with related recommendations.

## What we're building

A visual, fast, and easy-to-use catalog, starting with mobile screens. Customers should be able to:

- Browse watches in a clear grid that adapts to different screen sizes.
- Find products with a simple search.
- Filter by brand or collection to compare options.
- Browse normal prices at `/catalogo` or Black Friday prices at `/blackfriday`.
- Read the water-resistance guide at `/resistencia-al-agua`.
- Open a watch page to browse its photos, confirmed specifications, and related watches.
- Ask about a specific watch from its detail page through a prefilled WhatsApp message.

## Run locally

Install Node.js and npm, then run these commands from the project directory:

```bash
npm install
npm run dev
```

Vite will print a local URL in the terminal. To run the available quality checks:

```bash
npm run lint
npm run build
```

## First-release scope

The catalog currently includes 27 men's watches from Invicta and TechnoMarine. Product data and images live in frontend files, so the MVP does not need a database.

For available watches, the catalog uses the customer-facing normal and Black Friday prices recorded for each reference; the normal price is crossed out and the Black Friday price is emphasized. Invicta 6977 uses the locally specified COP 380,000 normal price and COP 300,000 Black Friday price despite being marked sold in the source sheet. Purchase totals and other internal cost data are not displayed. Prices for other watches without an available row remain fictional local examples and must be replaced before publishing.

This is a catalog, not a store with a cart or payment flow, and it should not promise real-time availability.

## Visual references

These local product images are references for the project:

<p>
  <img src="src/assets/watches/20072.webp" alt="Invicta watch reference" width="160" />
  <img src="src/assets/watches/TM-520003.webp" alt="TechnoMarine watch reference" width="160" />
</p>

For ideas on product presentation and collection layout, see:

- [Ashford's Invicta collection](https://www.ashford.com/en-co/collections/invicta)
- [Invicta Colombia men's watches](https://invicta.com.co/collections/relojes-para-hombre)

These are research references only. Do not copy their designs, text, or images; Ronald's Time should have its own identity.

## Catalog principles

- Design for small screens first, then adapt the experience for tablets and desktop.
- Keep product data separate from visual components and give each watch a stable identifier.
- Show accurate product information; leave unconfirmed details blank.
- Derive search, filters, and sorting from the catalog rather than duplicating product data.
- Prioritize accessibility, fast loading, and reserved image space to prevent layout shifts.

For project guidelines and development rules, see [`AGENTS.md`](AGENTS.md).
