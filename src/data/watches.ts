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
  normalPrice?: number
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
  ['20072-2.webp', 0.82],
  ['29709-2.webp', 0.82],
  ['TM-121154-4.webp', 0.82],
  ['70101-2.webp', 0.82],
  ['0133-2.webp', 0.5],

  // Referencias no disponibles
  // ['14330-4.webp', 0.82],
  // ['14330-5.webp', 0.82],
  // ['25522-2.webp', 0.82],
  // ['49021-2.webp', 0.82],
  // ['48598-2.webp', 0.82],
  // ['TM-225115-2.webp', 0.82],
  // ['50739-2.webp', 0.9],
  // ['50739-3.webp', 0.9],
  // ['15252-4.webp', 0.82],
  // ['15252-6.webp', 0.82],
  // ['15252-3.webp', 0.56],
  // ['20292-5.webp', 0.82],
])
const mainImageScales = new Map<string, number>([
  ['0133', 0.56],
  ['48142', 0.56],
  ['48114', 0.7],

  // Referencias no disponibles
  // ['15252', 0.78],
])
const cardImageScales = new Map<string, number>([
  ['9211', 0.7],

  // Referencias no disponibles
  // ['50739', 0.95],
])
const watchImageUrls = import.meta.glob<string>(
  [
    '../assets/watches/20072*.webp',
    '../assets/watches/29709*.webp',
    '../assets/watches/46037*.webp',
    '../assets/watches/70101*.webp',
    '../assets/watches/TM-121154*.webp',
    '../assets/watches/69003*.webp',
    '../assets/watches/1771*.webp',
    '../assets/watches/0133*.webp',
    '../assets/watches/25520*.webp',
    '../assets/watches/44594*.webp',
    '../assets/watches/47237*.webp',
    '../assets/watches/48142*.webp',
    '../assets/watches/48472*.webp',
    '../assets/watches/49010*.webp',
    '../assets/watches/70571*.webp',
    '../assets/watches/49605*.webp',
    '../assets/watches/8929OB*.webp',
    '../assets/watches/48117*.webp',
    '../assets/watches/49024*.webp',
    '../assets/watches/69663*.webp',
    '../assets/watches/69837*.webp',
    '../assets/watches/49031*.webp',
    '../assets/watches/69834*.webp',
    '../assets/watches/69838*.webp',
    '../assets/watches/50678*.webp',
    '../assets/watches/69660*.webp',
    '../assets/watches/9211*.webp',
    '../assets/watches/37634*.webp',
    '../assets/watches/48900*.webp',
    '../assets/watches/21660*.webp',
    '../assets/watches/34020*.webp',
    '../assets/watches/48114*.webp',

    // Referencias no disponibles
    // '../assets/watches/0071*.webp',
    // '../assets/watches/0073*.webp',
    // '../assets/watches/6621*.webp',
    // '../assets/watches/6983*.webp',
    // '../assets/watches/14330*.webp',
    // '../assets/watches/15252*.webp',
    // '../assets/watches/17885*.webp',
    // '../assets/watches/20292*.webp',
    // '../assets/watches/25522*.webp',
    // '../assets/watches/28122*.webp',
    // '../assets/watches/35680*.webp',
    // '../assets/watches/48477*.webp',
    // '../assets/watches/48598*.webp',
    // '../assets/watches/49021*.webp',
    // '../assets/watches/49851*.webp',
    // '../assets/watches/50739*.webp',
    // '../assets/watches/TM-225115*.webp',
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
      (normalPrice !== undefined &&
        (typeof normalPrice !== 'number' ||
          !Number.isFinite(normalPrice) ||
          normalPrice <= 0)) ||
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

    return {
      reference,
      name,
      ...(normalPrice === undefined ? {} : { normalPrice }),
      specifications: publicSpecifications,
    }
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

  return images.map(({ src, filename }, position) => ({
    src,
    displayScale: imageDisplayScales.get(filename),
    alt:
      position === 0
        ? `Reloj ${brand} referencia ${reference}`
        : `Vista ${position} del reloj ${brand} referencia ${reference}`,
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

export const watches = readCatalogWatches(catalogData.watches).flatMap(
  (catalogWatch): Watch[] => {
    const brand = getBrand(catalogWatch.reference)
    const images = getWatchImages(brand, catalogWatch.reference)
    if (!images.length) return []

    const name =
      brand === 'TechnoMarine'
        ? catalogWatch.name.replace(/^TechnoMarine\s+/, '')
        : catalogWatch.name

    return [
      {
        id: `${brand.toLowerCase()}-${catalogWatch.reference.toLowerCase()}`,
        brand,
        reference: catalogWatch.reference,
        name,
        collection: getCollection(catalogWatch.name),
        images,
        ...(catalogWatch.normalPrice === undefined
          ? {}
          : { price: watchPrice(catalogWatch.normalPrice) }),
        ...(brand === 'Invicta'
          ? { imageScale: mainImageScales.get(catalogWatch.reference) ?? 0.78 }
          : {}),
        cardImageScale: cardImageScales.get(catalogWatch.reference),
        specifications: getSpecifications(catalogWatch.specifications),
      },
    ]
  },
)
