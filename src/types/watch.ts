export type WatchBrand = 'Invicta' | 'TechnoMarine'

export interface WatchImage {
  src: string
  alt: string
}

export interface WatchSpecification {
  label: string
  value: string
}

export interface Watch {
  id: string
  brand: WatchBrand
  reference: string
  images: WatchImage[]
  specifications?: WatchSpecification[]
  imageScale?: number
}
