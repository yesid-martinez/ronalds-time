import invicta20072 from '../assets/watches/20072.webp'
import invicta20072Detail from '../assets/watches/20072-2.webp'
import invicta20072Back from '../assets/watches/20072-3.webp'
import invicta20290 from '../assets/watches/20290.webp'
import invicta20290Detail from '../assets/watches/20290-2.webp'
import invicta20290Back from '../assets/watches/20290-3.webp'
import invicta23423 from '../assets/watches/23423.webp'
import invicta23423Detail from '../assets/watches/23423-2.webp'
import invicta23423Back from '../assets/watches/23423-3.webp'
import invicta23424 from '../assets/watches/23424.webp'
import invicta23424Detail from '../assets/watches/23424-2.webp'
import invicta23424Back from '../assets/watches/23424-3.webp'
import invicta25522 from '../assets/watches/25522.webp'
import invicta25522Detail from '../assets/watches/25522-2.webp'
import invicta25522Back from '../assets/watches/25522-3.webp'
import invicta42322 from '../assets/watches/42322.webp'
import invicta42322Detail from '../assets/watches/42322-2.webp'
import invicta46037 from '../assets/watches/46037.webp'
import invicta46037Detail from '../assets/watches/46037-2.webp'
import invicta48170 from '../assets/watches/48170.webp'
import invicta48170Detail from '../assets/watches/48170-2.webp'
import invicta48170Back from '../assets/watches/48170-3.webp'
import invicta48446 from '../assets/watches/48446.webp'
import invicta48446Detail from '../assets/watches/48446-2.webp'
import invicta48446Back from '../assets/watches/48446-3.webp'
import technomarine121154 from '../assets/watches/TM-121154.webp'
import technomarine121154Detail from '../assets/watches/TM-121154-2.webp'
import technomarine121154Back from '../assets/watches/TM-121154-3.webp'
import technomarine121156 from '../assets/watches/TM-121156.webp'
import technomarine121156Detail from '../assets/watches/TM-121156-2.webp'
import technomarine121156Back from '../assets/watches/TM-121156-3.webp'
import technomarine225126 from '../assets/watches/TM-225126.webp'
import technomarine520003 from '../assets/watches/TM-520003.webp'
import type { Watch } from '../types/watch'

function watchImages(
  brand: string,
  reference: string,
  images: string[],
) {
  return images.map((src, index) => ({
    src,
    alt:
      index === 0
        ? `Reloj ${brand} referencia ${reference}`
        : `Vista ${index + 1} del reloj ${brand} referencia ${reference}`,
  }))
}

export const watches: Watch[] = [
  {
    id: 'invicta-20072',
    brand: 'Invicta',
    reference: '20072',
    images: watchImages('Invicta', '20072', [
      invicta20072,
      invicta20072Detail,
      invicta20072Back,
    ]),
    imageScale: 0.78,
  },
  {
    id: 'invicta-20290',
    brand: 'Invicta',
    reference: '20290',
    images: watchImages('Invicta', '20290', [
      invicta20290,
      invicta20290Detail,
      invicta20290Back,
    ]),
  },
  {
    id: 'invicta-23423',
    brand: 'Invicta',
    reference: '23423',
    images: watchImages('Invicta', '23423', [
      invicta23423,
      invicta23423Detail,
      invicta23423Back,
    ]),
  },
  {
    id: 'invicta-23424',
    brand: 'Invicta',
    reference: '23424',
    images: watchImages('Invicta', '23424', [
      invicta23424,
      invicta23424Detail,
      invicta23424Back,
    ]),
  },
  {
    id: 'invicta-25522',
    brand: 'Invicta',
    reference: '25522',
    images: watchImages('Invicta', '25522', [
      invicta25522,
      invicta25522Detail,
      invicta25522Back,
    ]),
  },
  {
    id: 'invicta-42322',
    brand: 'Invicta',
    reference: '42322',
    images: watchImages('Invicta', '42322', [
      invicta42322,
      invicta42322Detail,
    ]),
  },
  {
    id: 'invicta-46037',
    brand: 'Invicta',
    reference: '46037',
    images: watchImages('Invicta', '46037', [
      invicta46037,
      invicta46037Detail,
    ]),
  },
  {
    id: 'invicta-48170',
    brand: 'Invicta',
    reference: '48170',
    images: watchImages('Invicta', '48170', [
      invicta48170,
      invicta48170Detail,
      invicta48170Back,
    ]),
  },
  {
    id: 'invicta-48446',
    brand: 'Invicta',
    reference: '48446',
    images: watchImages('Invicta', '48446', [
      invicta48446,
      invicta48446Detail,
      invicta48446Back,
    ]),
  },
  {
    id: 'technomarine-tm-121154',
    brand: 'TechnoMarine',
    reference: 'TM-121154',
    images: watchImages('TechnoMarine', 'TM-121154', [
      technomarine121154,
      technomarine121154Detail,
      technomarine121154Back,
    ]),
  },
  {
    id: 'technomarine-tm-121156',
    brand: 'TechnoMarine',
    reference: 'TM-121156',
    images: watchImages('TechnoMarine', 'TM-121156', [
      technomarine121156,
      technomarine121156Detail,
      technomarine121156Back,
    ]),
  },
  {
    id: 'technomarine-tm-225126',
    brand: 'TechnoMarine',
    reference: 'TM-225126',
    images: watchImages('TechnoMarine', 'TM-225126', [technomarine225126]),
  },
  {
    id: 'technomarine-tm-520003',
    brand: 'TechnoMarine',
    reference: 'TM-520003',
    images: watchImages('TechnoMarine', 'TM-520003', [technomarine520003]),
  },
]
