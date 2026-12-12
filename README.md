# Ronald's Time

A digital watch catalog designed to make it easy to browse, compare, and discover products. The first release will focus on men's watches from **Invicta** and **TechnoMarine**.

> **Project status:** the catalog includes 21 available watches, collection/model/reference search, brand and collection filters, and individual watch pages with related recommendations.

## What we're building

A visual, fast, and easy-to-use catalog, starting with mobile screens. Customers should be able to:

- Browse watches in a clear grid that adapts to different screen sizes.
- Find products with a simple search.
- Filter by brand or collection to compare options.
- Browse catalog prices at `/catalogo`.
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

The catalog currently includes 21 available watches from Invicta and TechnoMarine. `docs/data.json` is the source of truth for each watch's name, reference, normal price, and confirmed specifications. Product images live in `src/assets/watches/` and are matched by reference; the MVP does not need a database.

The catalog displays normal prices only. Purchase totals and other internal cost data are not part of the catalog data.

This is a catalog, not a store with a cart or payment flow, and it should not promise real-time availability.
