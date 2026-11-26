export type WatchBrand = 'Invicta' | 'TechnoMarine'
export type CatalogMode = 'catalog' | 'blackfriday'
export type SitePage = CatalogMode | 'water-resistance' | 'opinions'

export interface WatchImage {
  src: string
  alt: string
  displayScale?: number
}

export interface WatchSpecification {
  label: string
  value: string
}

export interface WatchPrice {
  regular: number
  promotional: number
}

export interface Watch {
  id: string
  brand: WatchBrand
  reference: string
  name?: string
  collection?: string
  images: WatchImage[]
  price?: WatchPrice
  specifications?: WatchSpecification[]
  imageScale?: number
}
