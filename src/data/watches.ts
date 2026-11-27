import invicta20072 from '../assets/watches/20072.webp'
import invicta20072Detail from '../assets/watches/20072-2.webp'
import invicta20072Back from '../assets/watches/20072-3.webp'
import invicta23423 from '../assets/watches/23423.webp'
import invicta23423Detail from '../assets/watches/23423-2.webp'
import invicta23423Back from '../assets/watches/23423-3.webp'
import invicta25522 from '../assets/watches/25522.webp'
import invicta25522Detail from '../assets/watches/25522-2.webp'
import invicta25522Back from '../assets/watches/25522-3.webp'
import invicta14330 from '../assets/watches/14330.webp'
import invicta14330Detail from '../assets/watches/14330-2.webp'
import invicta14330Back from '../assets/watches/14330-3.webp'
import invicta14330Side from '../assets/watches/14330-4.webp'
import invicta14330Extra from '../assets/watches/14330-5.webp'
import invicta14330Final from '../assets/watches/14330-6.webp'
import invicta29709 from '../assets/watches/29709.webp'
import invicta29709Detail from '../assets/watches/29709-2.webp'
import invicta29709Back from '../assets/watches/29709-3.webp'
import invicta49021 from '../assets/watches/49021.webp'
import invicta49021Detail from '../assets/watches/49021-2.webp'
import invicta46037 from '../assets/watches/46037.webp'
import invicta46037Detail from '../assets/watches/46037-2.webp'
import invicta69707 from '../assets/watches/69707.webp'
import invicta69707Detail from '../assets/watches/69707-2.webp'
import invicta48595 from '../assets/watches/48595.webp'
import invicta48595Detail from '../assets/watches/48595-2.webp'
import invicta48595Back from '../assets/watches/48595-3.webp'
import invicta48598 from '../assets/watches/48598.webp'
import invicta48598Detail from '../assets/watches/48598-2.webp'
import invicta48598Back from '../assets/watches/48598-3.webp'
import technomarine121154 from '../assets/watches/TM-121154.webp'
import technomarine121154Detail from '../assets/watches/TM-121154-2.webp'
import technomarine121154Back from '../assets/watches/TM-121154-3.webp'
import technomarine121154Extra from '../assets/watches/TM-121154-4.webp'
import technomarine225115 from '../assets/watches/TM-225115.webp'
import technomarine225115Detail from '../assets/watches/TM-225115-2.webp'
import technomarine225126 from '../assets/watches/TM-225126.webp'
import type { Watch, WatchPrice } from '../types/watch'

function watchPrice(regular: number, promotional: number): WatchPrice {
  return {
    regular,
    promotional,
  }
}

function watchImages(
  brand: string,
  reference: string,
  images: string[],
  displayScales: Partial<Record<number, number>> = {},
) {
  return images.map((src, index) => ({
    src,
    displayScale: displayScales[index],
    alt:
      index === 0
        ? `Reloj ${brand} referencia ${reference}`
        : `Vista ${index + 1} del reloj ${brand} referencia ${reference}`,
  }))
}

export const watches: Watch[] = [
  {
    id: 'invicta-14330',
    brand: 'Invicta',
    reference: '14330',
    name: 'Specialty Triple Pulsera Cuero',
    collection: 'Specialty',
    images: watchImages('Invicta', '14330', [
      invicta14330,
      invicta14330Detail,
      invicta14330Back,
      invicta14330Side,
      invicta14330Extra,
      invicta14330Final,
    ]),
    price: watchPrice(380_000, 320_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-20072',
    brand: 'Invicta',
    reference: '20072',
    name: 'Speedway',
    collection: 'Speedway',
    images: watchImages('Invicta', '20072', [
      invicta20072,
      invicta20072Detail,
      invicta20072Back,
    ]),
    price: watchPrice(420_000, 380_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-23423',
    brand: 'Invicta',
    reference: '23423',
    name: 'Pro Diver',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '23423', [
      invicta23423,
      invicta23423Detail,
      invicta23423Back,
    ]),
    price: watchPrice(430_000, 330_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-25522',
    brand: 'Invicta',
    reference: '25522',
    name: 'Bolt',
    collection: 'Bolt',
    images: watchImages('Invicta', '25522', [
      invicta25522,
      invicta25522Detail,
      invicta25522Back,
    ]),
    price: watchPrice(450_000, 350_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-29709',
    brand: 'Invicta',
    reference: '29709',
    name: 'S1 Rally Dualshift',
    collection: 'S1 Rally',
    images: watchImages('Invicta', '29709', [
      invicta29709,
      invicta29709Detail,
      invicta29709Back,
    ]),
    price: watchPrice(600_000, 560_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-49021',
    brand: 'Invicta',
    reference: '49021',
    name: 'S1 Rally',
    collection: 'S1 Rally',
    images: watchImages('Invicta', '49021', [
      invicta49021,
      invicta49021Detail,
    ]),
    price: watchPrice(700_000, 650_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-46037',
    brand: 'Invicta',
    reference: '46037',
    name: 'Bolt',
    collection: 'Bolt',
    images: watchImages('Invicta', '46037', [
      invicta46037,
      invicta46037Detail,
    ], { 1: 0.78 }),
    price: watchPrice(450_000, 360_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-69707',
    brand: 'Invicta',
    reference: '69707',
    name: 'Racing',
    collection: 'Racing',
    images: watchImages('Invicta', '69707', [
      invicta69707,
      invicta69707Detail,
    ]),
    price: watchPrice(320_000, 280_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-48595',
    brand: 'Invicta',
    reference: '48595',
    name: 'Gran Diver Ocean Voyage Coke',
    collection: 'Ocean Voyage',
    images: watchImages('Invicta', '48595', [
      invicta48595,
      invicta48595Detail,
      invicta48595Back,
    ]),
    price: watchPrice(420_000, 320_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-48598',
    brand: 'Invicta',
    reference: '48598',
    name: 'Gran Diver Ocean Voyage Champagne',
    collection: 'Ocean Voyage',
    images: watchImages('Invicta', '48598', [
      invicta48598,
      invicta48598Detail,
      invicta48598Back,
    ]),
    price: watchPrice(420_000, 320_000),
    imageScale: 0.78,
  },
  {
    id: 'technomarine-tm-121154',
    brand: 'TechnoMarine',
    reference: 'TM-121154',
    name: 'Cruise',
    collection: 'Cruise',
    images: watchImages('TechnoMarine', 'TM-121154', [
      technomarine121154,
      technomarine121154Detail,
      technomarine121154Back,
      technomarine121154Extra,
    ]),
    price: watchPrice(520_000, 420_000),
  },
  {
    id: 'technomarine-tm-225115',
    brand: 'TechnoMarine',
    reference: 'TM-225115',
    name: 'Aqua Quadrant',
    collection: 'Aqua Quadrant',
    images: watchImages('TechnoMarine', 'TM-225115', [
      technomarine225115,
      technomarine225115Detail,
    ]),
    price: watchPrice(550_000, 480_000),
  },
  {
    id: 'technomarine-tm-225126',
    brand: 'TechnoMarine',
    reference: 'TM-225126',
    name: 'Manta Ray',
    collection: 'Manta Ray',
    images: watchImages('TechnoMarine', 'TM-225126', [technomarine225126]),
    price: watchPrice(450_000, 380_000),
  },
]
