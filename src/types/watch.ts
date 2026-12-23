export type WatchBrand = 'Invicta' | 'TechnoMarine'
export type SitePage =
  | 'home'
  | 'catalog'
  | 'water-resistance'
  | 'help'
  | 'warranty'
  | 'about'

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
}

export type Availability = 'available' | 'incoming'

export interface Watch {
  availability: Availability
  source?: string
  diameter?: number
  movement?: string
  audience?: string
  id: string
  brand: WatchBrand
  reference: string
  name: string
  collection: string
  images: [WatchImage, ...WatchImage[]]
  price?: WatchPrice
  specifications: WatchSpecification[]
  imageScale?: number
  cardImageScale?: number
}
