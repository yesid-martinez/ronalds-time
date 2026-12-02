import publicCatalog from './catalog.public.json'
import watchImagesByReference from './watch-images.generated'
import type { Watch, WatchBrand } from '../types/watch'

export const watches: Watch[] = publicCatalog.watches.map((watch) => {
  const brand: WatchBrand = watch.reference.startsWith('TM-')
    ? 'TechnoMarine'
    : 'Invicta'
  const imageSources = watchImagesByReference[watch.reference]

  if (!imageSources || imageSources.length !== watch.photos.length) {
    throw new Error(
      `Missing image imports for catalog reference ${watch.reference}.`,
    )
  }

  return {
    id: `${brand === 'Invicta' ? 'invicta' : 'technomarine'}-${watch.reference.toLowerCase()}`,
    brand,
    reference: watch.reference,
    name: watch.name,
    collection: watch.collection,
    images: imageSources.map((src, index) => ({
      src,
      displayScale: watch.imageScales[index] ?? undefined,
      alt:
        index === 0
          ? `Reloj ${brand} referencia ${watch.reference}`
          : `Vista ${index + 1} del reloj ${brand} referencia ${watch.reference}`,
    })),
    price: { regular: watch.price },
    specifications: watch.specifications,
    imageScale: watch.imageScale ?? undefined,
  }
})
