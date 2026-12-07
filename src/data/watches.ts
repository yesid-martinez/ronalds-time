import catalogData from '../../docs/data.json'
import type {
  Watch,
  WatchBrand,
  WatchPrice,
  WatchSpecification,
} from '../types/watch'

interface CatalogWatch {
  reference: string
  name: string
  normalPrice: number
  specifications: Record<string, string>
}

const specificationLabels = {
  movement: 'Movimiento',
  waterResistance: 'Resistencia al agua',
  diameter: 'Diámetro de caja',
  caseMaterial: 'Caja',
  strap: 'Correa / pulso',
  rotatingBezel: 'Bisel giratorio',
  chronograph: 'Cronógrafos',
  calendar: 'Calendario',
} satisfies Record<string, string>

const specificationFields = Object.entries(specificationLabels).map(
  ([key, label]) => ({ key, label }),
)
const allowedWatchKeys = new Set([
  'reference',
  'name',
  'normalPrice',
  'specifications',
])
const allowedSpecificationKeys = new Set(Object.keys(specificationLabels))
const imageDisplayScales = new Map<string, number>([
  ['14330-4.webp', 0.82],
  ['14330-5.webp', 0.82],
  ['20072-2.webp', 0.82],
  ['23423-2.webp', 0.82],
  ['25522-2.webp', 0.82],
  ['29709-2.webp', 0.82],
  ['49021-2.webp', 0.82],
  ['69707-2.webp', 0.82],
  ['48598-2.webp', 0.82],
  ['48446-2.webp', 0.82],
  ['8929OB-5.webp', 0.82],
  ['8929OB-6.webp', 0.82],
  ['TM-225115-2.webp', 0.82],
  ['TM-121154-4.webp', 0.82],
  ['70101-2.webp', 0.82],
  ['70571-2.webp', 0.82],
  ['50739-2.webp', 0.9],
  ['50739-3.webp', 0.9],
  ['48117-4.webp', 0.9],
  ['48117-3.webp', 0.9],
  ['9211-4.webp', 0.82],
  ['15252-4.webp', 0.82],
  ['15252-6.webp', 0.82],
  ['9211-3.webp', 0.56],
  ['15252-3.webp', 0.56],
  ['25857-2.webp', 0.82],
  ['25857-3.webp', 0.82],
  ['25857-4.webp', 0.68],
  ['25857-5.webp', 0.82],
  ['6981-3.webp', 0.82],
  ['6981-4.webp', 0.82],
  ['6981-5.webp', 0.68],
  ['6981-6.webp', 0.82],
])
const mainImageScales = new Map<string, number>([
  ['15252', 0.78],
  ['9211', 0.78],
  ['69707', 0.78],
])
const cardImageScales = new Map<string, number>([
  ['50739', 0.95],
])
const watchImageUrls = import.meta.glob<string>(
  [
    '../assets/watches/14330*.webp',
    '../assets/watches/20072*.webp',
    '../assets/watches/23423*.webp',
    '../assets/watches/25522*.webp',
    '../assets/watches/29709*.webp',
    '../assets/watches/49021*.webp',
    '../assets/watches/46037*.webp',
    '../assets/watches/69707*.webp',
    '../assets/watches/48598*.webp',
    '../assets/watches/48446*.webp',
    '../assets/watches/48715*.webp',
    '../assets/watches/8929OB*.webp',
    '../assets/watches/9211*.webp',
    '../assets/watches/15252*.webp',
    '../assets/watches/70101*.webp',
    '../assets/watches/50739*.webp',
    '../assets/watches/70571*.webp',
    '../assets/watches/48117*.webp',
    '../assets/watches/TM-121154*.webp',
    '../assets/watches/TM-225115*.webp',
    '../assets/watches/25857*.webp',
    '../assets/watches/6981*.webp',
    '../assets/watches/6983*.webp',
    '../assets/watches/69003*.webp',
    '../assets/watches/1771*.webp',
    '../assets/watches/17885*.webp',
  ],
  { eager: true, import: 'default', query: '?url' },
)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readCatalogWatches(value: unknown): CatalogWatch[] {
  if (!Array.isArray(value)) {
    throw new Error('docs/data.json must contain a watches array.')
  }

  const references = new Set<string>()
  const watches = value.map((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(`Invalid catalog record at index ${index}.`)
    }

    if (Object.keys(entry).some((key) => !allowedWatchKeys.has(key))) {
      throw new Error(
        `Catalog record ${index} contains fields outside the public catalog schema.`,
      )
    }

    const { reference, name, normalPrice, specifications } = entry
    if (
      typeof reference !== 'string' ||
      !reference.trim() ||
      typeof name !== 'string' ||
      !name.trim() ||
      typeof normalPrice !== 'number' ||
      !Number.isFinite(normalPrice) ||
      normalPrice <= 0 ||
      !isRecord(specifications)
    ) {
      throw new Error(`Invalid public catalog data at index ${index}.`)
    }

    if (references.has(reference)) {
      throw new Error(`Duplicate catalog reference: ${reference}.`)
    }
    references.add(reference)

    const publicSpecifications: Record<string, string> = {}
    for (const [key, specification] of Object.entries(specifications)) {
      if (
        !allowedSpecificationKeys.has(key) ||
        typeof specification !== 'string'
      ) {
        throw new Error(
          `Invalid specification "${key}" for catalog reference ${reference}.`,
        )
      }
      if (specification.trim()) publicSpecifications[key] = specification
    }

    return { reference, name, normalPrice, specifications: publicSpecifications }
  })

  return watches
}

function getBrand(reference: string): WatchBrand {
  return reference.startsWith('TM-') ? 'TechnoMarine' : 'Invicta'
}

function getCollection(name: string): string {
  const model = name.replace(/^TechnoMarine\s+/, '')
  const collections = [
    { prefix: 'Gran Diver Ocean Voyage', name: 'Ocean Voyage' },
    { prefix: 'Pro Diver', name: 'Pro Diver' },
    { prefix: 'S1 Rally', name: 'S1 Rally' },
    { prefix: 'Speedway', name: 'Speedway' },
    { prefix: 'Specialty', name: 'Specialty' },
    { prefix: 'Bolt', name: 'Bolt' },
    { prefix: 'Racing', name: 'Racing' },
    { prefix: 'Cruise', name: 'Cruise' },
    { prefix: 'Aqua Quadrant', name: 'Aqua Quadrant' },
  ]

  return (
    collections.find(({ prefix }) => model.startsWith(prefix))?.name ?? model
  )
}

function getImageIndex(filename: string, reference: string): number | null {
  if (filename === `${reference}.webp`) return 0

  const numberedPrefix = `${reference}-`
  if (!filename.startsWith(numberedPrefix) || !filename.endsWith('.webp')) {
    return null
  }

  const number = filename.slice(numberedPrefix.length, -'.webp'.length)
  return /^\d+$/.test(number) ? Number(number) : null
}

function getWatchImages(brand: WatchBrand, reference: string) {
  const images = Object.entries(watchImageUrls)
    .flatMap(([path, src]) => {
      const filename = path.slice(path.lastIndexOf('/') + 1)
      const index = getImageIndex(filename, reference)
      return index === null ? [] : [{ src, index, filename }]
    })
    .sort((first, second) => first.index - second.index)

  if (images.length === 0 || images[0].index !== 0) {
    throw new Error(`Missing cover image for catalog reference ${reference}.`)
  }

  return images.map(({ src, index, filename }) => ({
    src,
    displayScale: imageDisplayScales.get(filename),
    alt:
      index === 0
        ? `Reloj ${brand} referencia ${reference}`
        : `Vista ${index - 1} del reloj ${brand} referencia ${reference}`,
  }))
}

function watchPrice(regular: number): WatchPrice {
  return { regular }
}

function getSpecifications(
  specifications: Record<string, string>,
): WatchSpecification[] {
  return specificationFields.flatMap(({ key, label }) => {
    const value = specifications[key]
    return value ? [{ label, value }] : []
  })
}

export const watches: Watch[] = readCatalogWatches(catalogData.watches).map(
  (catalogWatch) => {
    const brand = getBrand(catalogWatch.reference)
    const name =
      brand === 'TechnoMarine'
        ? catalogWatch.name.replace(/^TechnoMarine\s+/, '')
        : catalogWatch.name

    return {
      id: `${brand.toLowerCase()}-${catalogWatch.reference.toLowerCase()}`,
      brand,
      reference: catalogWatch.reference,
      name,
      collection: getCollection(catalogWatch.name),
      images: getWatchImages(brand, catalogWatch.reference),
      price: watchPrice(catalogWatch.normalPrice),
      ...(brand === 'Invicta'
        ? { imageScale: mainImageScales.get(catalogWatch.reference) ?? 0.78 }
        : {}),
      cardImageScale: cardImageScales.get(catalogWatch.reference),
      specifications: getSpecifications(catalogWatch.specifications),
    }
  },
)
