---
name: catalog-data-sync
description: Sync Ronald's Time's public watch catalog when the user reports new watches, photos, specifications, prices, or availability changes. Use docs/new-data.json as the user's manually maintained source and inspect docs/watches/ only for incoming watch images.
---

# Sync the public watch catalog

Use this skill when the user says the catalog has new watches, photos, specifications, prices, or availability changes. The user manually updates `docs/new-data.json`; treat it as the sole source for product data. `docs/data.json` is the minimal public catalog consumed by the frontend.

## Required workflow

1. Read the current `docs/data.json` and the relevant fields in `docs/new-data.json`. Never edit or regenerate `docs/new-data.json`; the user owns it.
2. Inspect `docs/watches/` for incoming images and references. Do not search other directories to discover new watch photos. If this directory is missing, report that; do not guess an image source.
3. Include only source records whose `status` is exactly `Disponible` or `En camino`. Exclude sold records and every other status. Compare publishable references and public fields with `docs/data.json`.
4. Deduplicate by `reference`. If duplicate available records agree on public fields, include one record. If they conflict, stop and report the reference and conflicting public fields instead of choosing one.
5. Before changing the catalog, require a matching cover image named `<reference>.webp` in `docs/watches/` for every newly available reference. Additional views may use `<reference>-2.webp`, `<reference>-3.webp`, and so on. If a new reference has no cover, report the missing asset and do not publish an incomplete catalog entry.
6. Copy only new image files from `docs/watches/` into `src/assets/watches/`, keeping filenames and bytes unchanged. Never delete or overwrite an existing image unless the user explicitly asks to replace it. If a same-named incoming file differs from the existing asset, stop and ask before replacing it.
7. Synchronize `docs/data.json` from the publishable source records. Preserve the existing order of watches; insert new Invicta watches before the TechnoMarine section and keep TechnoMarine watches at the end. Refresh `updatedAt` using an ISO-8601 UTC timestamp.
8. Vite includes matching images for each published reference automatically. Do not alter unrelated image scales, crops, layout, or existing watch photos.
9. Validate the JSON and confirm that its unique references exactly match the publishable references in `new-data.json`, and that every record contains only the approved public fields. Run the relevant project checks, including `npm run lint`, `npm run build`, and `git diff --check`.
10. Report only public catalog changes and any missing/ambiguous inputs. Do not commit, push, or deploy unless the user explicitly asks.

## Public data allowlist

`docs/data.json` must keep its existing shape:

```json
{
  "version": 1,
  "updatedAt": "ISO-8601 UTC timestamp",
  "watches": [
    {
      "reference": "string",
      "name": "string",
      "normalPrice": 123,
      "availability": "available",
      "specifications": {}
    }
  ]
}
```

For each available source record, map only:

- `reference` → `reference`
- `model` → `name`
- `normalPrice` → `normalPrice`
- Confirmed public availability: `Disponible` → `available`, `En camino` → `incoming`. Omit sold references. Preserve existing verified manufacturer sources and specifications.
- Non-empty confirmed specification fields from `new-data.json` → nested `specifications` fields with the same keys

Use the public specification keys defined in `src/data/watches.ts` and described in `MANUAL-CATALOGO.md`. Keep their source values as strings. Omit empty specifications and preserve `"specifications": {}` when a watch has none. If the source introduces an unknown specification key, do not silently discard or rename it; report it before changing the frontend schema.

**Never copy costs or operational/private inventory data into `docs/data.json`, frontend data, logs, or the final report.** This includes `purchasePrice`, `shippingCost`, `exchangeFee`, `cost`, `salePrice`, taxes, purchase/sold dates, status, gender, notes, IDs, photo metadata, and any equivalent fields. Use the private status only to determine eligibility and the approved public availability value. Use only `normalPrice` for the public price; do not infer a price from any other field.

## Safety and scope

- Do not invent product names, prices, specifications, availability, or photos.
- If an available reference or public value is missing or contradictory, stop and report what needs clarification.
- Do not bring sold products into the public catalog.
- Do not delete images merely because they are not currently referenced.
- Keep changes limited to the public data, new assets required by the available catalog, and the directly related image-loading code.
