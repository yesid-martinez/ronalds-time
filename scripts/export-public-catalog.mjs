import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = path.join(projectRoot, 'docs/data.json')
const outputPath = path.join(projectRoot, 'src/data/catalog.public.json')

if (!fs.existsSync(sourcePath)) {
  throw new Error(
    'Private inventory not found at docs/data.json; it is intentionally gitignored.',
  )
}

const inventory = JSON.parse(fs.readFileSync(sourcePath, 'utf8'))
if (!Array.isArray(inventory.watches)) {
  throw new Error('docs/data.json must contain a watches array.')
}

const publicWatches = new Map()
for (const watch of inventory.watches) {
  if (watch.status !== 'Disponible') continue

  if (
    typeof watch.reference !== 'string' ||
    typeof watch.model !== 'string' ||
    typeof watch.collection !== 'string' ||
    !Array.isArray(watch.photos) ||
    watch.photos.length === 0 ||
    typeof watch.normalPrice !== 'number' ||
    !Number.isFinite(watch.normalPrice) ||
    watch.normalPrice <= 0
  ) {
    throw new Error(`Invalid public catalog data for inventory record ${watch.id}.`)
  }

  for (const photo of watch.photos) {
    if (
      typeof photo !== 'string' ||
      path.basename(photo) !== photo ||
      !fs.existsSync(path.join(projectRoot, 'src/assets/watches', photo))
    ) {
      throw new Error(
        `Invalid catalog photo for inventory record ${watch.id}: ${photo}`,
      )
    }
  }

  const specificationFields = [
    { key: 'movement', label: 'Movimiento' },
    { key: 'waterResistance', label: 'Resistencia al agua' },
    { key: 'diameter', label: 'Diámetro de caja' },
    { key: 'caseMaterial', label: 'Caja' },
    { key: 'strap', label: 'Correa / pulso' },
    { key: 'rotatingBezel', label: 'Bisel giratorio' },
    { key: 'chronograph', label: 'Cronógrafos' },
    { key: 'calendar', label: 'Calendario' },
  ]
  const specifications = specificationFields
    .filter(({ key }) => watch[key].trim())
    .map(({ key, label }) => ({ label, value: watch[key] }))

  const publicWatch = {
    brand: watch.reference.startsWith('TM-') ? 'TechnoMarine' : 'Invicta',
    reference: watch.reference,
    name: watch.model.replace(/^TechnoMarine\s+/, ''),
    gender: watch.gender,
    collection: watch.collection,
    photos: watch.photos,
    price: watch.normalPrice,
    specifications,
    imageScale: watch.imageScale ?? null,
    imageScales: watch.photos.map(
      (_, index) => watch.displayScales?.[index] ?? null,
    ),
  }
  const existing = publicWatches.get(watch.reference)

  if (
    existing &&
    JSON.stringify(existing) !== JSON.stringify(publicWatch)
  ) {
    throw new Error(
      `Conflicting public catalog data for reference ${watch.reference}.`,
    )
  }

  publicWatches.set(watch.reference, publicWatch)
}

if (
  !Array.isArray(inventory.catalogOrder) ||
  inventory.catalogOrder.length !== publicWatches.size ||
  new Set(inventory.catalogOrder).size !== inventory.catalogOrder.length ||
  inventory.catalogOrder.some((reference) => !publicWatches.has(reference))
) {
  throw new Error(
    'catalogOrder must list every available catalog reference exactly once.',
  )
}

const catalogOrder = new Map(
  inventory.catalogOrder.map((reference, index) => [reference, index]),
)
const output = {
  version: 1,
  watches: [...publicWatches.values()].sort(
    (first, second) =>
      catalogOrder.get(first.reference) - catalogOrder.get(second.reference),
  ),
}
const imageImports = []
const imageEntries = []
let imageIndex = 0

for (const watch of output.watches) {
  const imageNames = watch.photos.map((photo) => {
    const name = `watchImage${imageIndex}`
    imageIndex += 1
    imageImports.push(
      `import ${name} from ${JSON.stringify(`../assets/watches/${photo}`)}`,
    )
    return name
  })
  imageEntries.push(
    `  ${JSON.stringify(watch.reference)}: [${imageNames.join(', ')}],`,
  )
}

const imageModule = [
  ...imageImports,
  '',
  'const watchImagesByReference: Record<string, string[]> = {',
  ...imageEntries,
  '}',
  '',
  'export default watchImagesByReference',
  '',
].join('\n')

fs.writeFileSync(outputPath, `${JSON.stringify(output, null, 2)}\n`)
fs.writeFileSync(
  path.join(projectRoot, 'src/data/watch-images.generated.ts'),
  imageModule,
)
console.log(`Exported ${output.watches.length} public watches to src/data/catalog.public.json.`)
