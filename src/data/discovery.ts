import type { Watch } from '../types/watch'

export function getRelatedWatches(
  catalogWatches: readonly Watch[],
  watch: Watch,
) {
  const currentIndex = catalogWatches.findIndex(
    (candidate) => candidate.id === watch.id,
  )
  const followingWatches = [
    ...catalogWatches.slice(currentIndex + 1),
    ...catalogWatches.slice(0, currentIndex),
  ]

  const sameCollection = followingWatches.filter(
    (candidate) =>
      candidate.brand === watch.brand &&
      candidate.collection === watch.collection,
  )
  const sameCollectionLimit = sameCollection.length > 2 ? 2 : 1
  const otherCollectionsFromBrand = followingWatches.filter(
    (candidate) =>
      candidate.brand === watch.brand &&
      candidate.collection !== watch.collection,
  )
  const otherBrands = followingWatches.filter(
    (candidate) => candidate.brand !== watch.brand,
  )
  const candidates = [
    ...sameCollection.slice(0, sameCollectionLimit),
    ...otherCollectionsFromBrand,
    ...otherBrands,
  ]

  return candidates.slice(0, 3)
}

export const defaults = {
  query: '',
  brand: '',
  collection: '',
  movement: '',
  size: '',
  audience: '',
  sort: '',
}
export type Filters = typeof defaults

export function filterCatalog(watches: readonly Watch[], filters: Filters) {
  const {
    query,
    brand,
    collection,
    movement,
    size,
    audience,
    sort,
  } = filters
  const search = query.trim().toLocaleLowerCase('es')
  const results = watches.filter((watch) => {
    const text = [
      watch.brand,
      watch.collection,
      watch.name,
      watch.reference,
    ].join(' ')
    return (
      (!search || text.toLocaleLowerCase('es').includes(search)) &&
      (!brand || brand === watch.brand) &&
      (!collection || collection === watch.collection) &&
      (!movement || movement === watch.movement) &&
      (!audience || audience === watch.audience) &&
      (!size || watch.diameter === Number(size))
    )
  })
  if (sort) {
    results.sort((a, b) => {
      if (!a.price || !b.price) return Number(!!b.price) - Number(!!a.price)
      return (a.price.regular - b.price.regular) * (sort === 'asc' ? 1 : -1)
    })
  }
  return results
}
