import type {
  Watch,
  Availability,
  WatchBrand,
  WatchSpecification,
} from '../types/watch.ts'

interface CatalogWatch {
  reference: string
  name: string
  normalPrice?: number
  diameter?: number
  availability: Availability
  source?: string
  specifications: Record<string, string>
}

const specificationLabels = {
  movement: 'Movimiento',
  crystal: 'Cristal',
  thickness: 'Grosor de caja',
  adjustable: 'Ajuste del pulso',
  functions: 'Funciones',
  audience: 'Género',
  style: 'Estilo',
  packaging: 'Contenido del empaque',
  waterResistance: 'Resistencia al agua',
  diameter: 'Diámetro de caja',
  caseMaterial: 'Caja',
  strap: 'Correa / pulso',
  rotatingBezel: 'Bisel giratorio',
  chronograph: 'Cronógrafo',
  calendar: 'Calendario',
} satisfies Record<string, string>

const specificationFields = Object.entries(specificationLabels).map(
  ([key, label]) => ({ key, label }),
)
const allowedWatchKeys = new Set([
  'reference',
  'name',
  'normalPrice',
  'availability',
  'source',
  'specifications',
])
const allowedSpecificationKeys = new Set(Object.keys(specificationLabels))
const imageDisplayScales = new Map<string, number>([
  ['20072-2.webp', 0.82],
  ['29709-2.webp', 0.82],
  ['TM-121154-4.webp', 0.82],
  ['70101-2.webp', 0.82],
  ['0133-2.webp', 0.5],
])
const mainImageScales = new Map<string, number>([
  ['0133', 0.56],
  ['48142', 0.56],
  ['48114', 0.7],
])
const cardImageScales = new Map<string, number>([['9211', 0.7]])

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isOfficialSource(url: string, reference: string) {
  if (reference.startsWith('TM-'))
    return url === `https://www.technomarine.com/watches/${reference}`
  const prefix = `https://www.invictawatch.com/watches/detail/${reference}-`
  return (
    url.startsWith(prefix) && /^[a-z0-9-]+$/i.test(url.slice(prefix.length))
  )
}

function readCatalogWatches(value: unknown): CatalogWatch[] {
  if (!Array.isArray(value)) {
    throw new Error('docs/data.json must contain a watches array.')
  }

  const references = new Set<string>()
  const watches: CatalogWatch[] = value.map((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(`Invalid catalog record at index ${index}.`)
    }

    if (Object.keys(entry).some((key) => !allowedWatchKeys.has(key))) {
      throw new Error(
        `Catalog record ${index} contains fields outside the public catalog schema.`,
      )
    }

    const {
      reference,
      name,
      normalPrice,
      specifications,
      source,
      availability,
    } = entry
    if (availability !== 'available' && availability !== 'incoming') {
      throw new Error(`Invalid availability at index ${index}`)
    }
    if (
      typeof reference !== 'string' ||
      !/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/i.test(reference) ||
      typeof name !== 'string' ||
      !name.trim() ||
      (normalPrice !== undefined &&
        (typeof normalPrice !== 'number' ||
          !Number.isSafeInteger(normalPrice) ||
          normalPrice <= 0)) ||
      !isRecord(specifications)
    ) {
      throw new Error(`Invalid public catalog data at index ${index}.`)
    }

    if (
      source !== undefined &&
      (typeof source !== 'string' || !isOfficialSource(source, reference))
    ) {
      throw new Error(`Invalid manufacturer source for ${reference}`)
    }
    if (references.has(reference.toLowerCase())) {
      throw new Error(`Duplicate catalog reference: ${reference}.`)
    }
    references.add(reference.toLowerCase())

    const publicSpecifications: Record<string, string> = {}
    let diameter: number | undefined
    for (const [key, specification] of Object.entries(specifications)) {
      if (
        !allowedSpecificationKeys.has(key) ||
        typeof specification !== 'string'
      ) {
        throw new Error(
          `Invalid specification "${key}" for catalog reference ${reference}.`,
        )
      }
      const text = specification.trim()
      if (!text) continue
      const unit = key === 'waterResistance' ? 'm' : 'mm'
      if (['diameter', 'thickness', 'waterResistance'].includes(key)) {
        const pattern =
          unit === 'm'
            ? /^(\d+(?:[.,]\d+)?)\s*(?:m|metros?)$/i
            : /^(\d+(?:[.,]\d+)?)\s*(?:mm|milímetros?)$/i
        const amount = Number(text.match(pattern)?.[1].replace(',', '.'))
        if (!(amount > 0) || !Number.isFinite(amount))
          throw new Error(`Invalid ${key} for ${reference}`)
        if (key === 'diameter') diameter = amount
        publicSpecifications[key] = `${amount.toLocaleString('es-CO')} ${unit}`
      } else {
        publicSpecifications[key] = text
      }
    }

    return {
      reference,
      name,
      availability,
      source,
      diameter,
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

function getSpecifications(
  specifications: Record<string, string>,
): WatchSpecification[] {
  return specificationFields.flatMap(({ key, label }) => {
    const value = specifications[key]
    return value ? [{ label, value }] : []
  })
}

export function buildCatalog(data: unknown, files: string[]) {
  if (
    !isRecord(data) ||
    data.version !== 1 ||
    Object.keys(data).some(
      (key) => !['version', 'updatedAt', 'watches'].includes(key),
    )
  ) {
    throw new Error('Invalid public catalog schema or version')
  }
  const { updatedAt } = data
  if (
    typeof updatedAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?Z)?$/.test(updatedAt) ||
    !Number.isFinite(Date.parse(updatedAt)) ||
    new Date(updatedAt).toISOString().slice(0, 10) !== updatedAt.slice(0, 10)
  ) {
    throw new Error('Invalid catalog updatedAt')
  }

  const used = new Set<string>()
  const watches = readCatalogWatches(data.watches).map((entry): Watch => {
    const { reference, normalPrice } = entry
    const brand = getBrand(reference)
    const photos = files
      .flatMap((filename) => {
        const index = getImageIndex(filename, reference)
        return index === null ? [] : [{ filename, index }]
      })
      .sort((a, b) => a.index - b.index)

    const [cover, ...views] = photos.map(({ filename, index }, position) => {
      if (used.has(filename) || photos[position - 1]?.index === index) {
        throw new Error(`Ambiguous catalog image: ${filename}`)
      }
      used.add(filename)
      return {
        src: filename,
        displayScale: imageDisplayScales.get(filename),
        alt:
          position === 0
            ? `Reloj ${brand} referencia ${reference}`
            : `Vista ${position} del reloj ${brand} referencia ${reference}`,
      }
    })
    if (!cover)
      throw new Error(`Missing images for catalog reference ${reference}`)
    return {
      id: `${brand.toLowerCase()}-${reference.toLowerCase()}`,
      brand,
      reference,
      name:
        brand === 'TechnoMarine'
          ? entry.name.replace(/^TechnoMarine\s+/, '')
          : entry.name,
      availability: entry.availability,
      source: entry.source,
      movement:
        entry.specifications.movement === 'Cuarzo suizo'
          ? 'Cuarzo'
          : entry.specifications.movement,
      audience: entry.specifications.audience,
      diameter: entry.diameter,
      collection: getCollection(entry.name),
      images: [cover, ...views],
      price: normalPrice === undefined ? undefined : { regular: normalPrice },
      imageScale:
        brand === 'Invicta'
          ? (mainImageScales.get(reference) ?? 0.78)
          : undefined,
      cardImageScale: cardImageScales.get(reference),
      specifications: getSpecifications(entry.specifications),
    }
  })
  return { updatedAt, watches }
}
