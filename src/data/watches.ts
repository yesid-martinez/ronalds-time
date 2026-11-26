import invicta20072 from '../assets/watches/20072.webp'
import invicta20072Detail from '../assets/watches/20072-2.webp'
import invicta20072Back from '../assets/watches/20072-3.webp'
import invicta22823 from '../assets/watches/22823.webp'
import invicta22823Detail from '../assets/watches/22823-2.webp'
import invicta22823Back from '../assets/watches/22823-3.webp'
import invicta22823Side from '../assets/watches/22823-4.webp'
import invicta22823Extra from '../assets/watches/22823-5.webp'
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
import invicta17566 from '../assets/watches/17566.webp'
import invicta17566Detail from '../assets/watches/17566-2.webp'
import invicta17566Back from '../assets/watches/17566-3.webp'
import invicta17566Side from '../assets/watches/17566-4.webp'
import invicta6977 from '../assets/watches/6977.webp'
import invicta6977Detail from '../assets/watches/6977-2.webp'
import invicta6977Back from '../assets/watches/6977-3.webp'
import invicta6977Side from '../assets/watches/6977-4.webp'
import invicta6977Extra from '../assets/watches/6977-5.webp'
import invicta6977Final from '../assets/watches/6977-6.webp'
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
import invicta42322 from '../assets/watches/42322.webp'
import invicta42322Detail from '../assets/watches/42322-2.webp'
import invicta46037 from '../assets/watches/46037.webp'
import invicta46037Detail from '../assets/watches/46037-2.webp'
import invicta48019 from '../assets/watches/48019.webp'
import invicta48019Detail from '../assets/watches/48019-2.webp'
import invicta48019Back from '../assets/watches/48019-3.webp'
import invicta70572 from '../assets/watches/70572.webp'
import invicta70572Detail from '../assets/watches/70572-2.webp'
import invicta48864 from '../assets/watches/48864.webp'
import invicta48864Detail from '../assets/watches/48864-2.webp'
import invicta48864Back from '../assets/watches/48864-3.webp'
import invicta69707 from '../assets/watches/69707.webp'
import invicta69707Detail from '../assets/watches/69707-2.webp'
import invicta48170 from '../assets/watches/48170.webp'
import invicta48170Detail from '../assets/watches/48170-2.webp'
import invicta48170Back from '../assets/watches/48170-3.webp'
import invicta48446 from '../assets/watches/48446.webp'
import invicta48446Detail from '../assets/watches/48446-2.webp'
import invicta48446Back from '../assets/watches/48446-3.webp'
import invicta48715 from '../assets/watches/48715.webp'
import invicta48715Detail from '../assets/watches/48715-2.webp'
import invicta48715Back from '../assets/watches/48715-3.webp'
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
import technomarine121156 from '../assets/watches/TM-121156.webp'
import technomarine121156Detail from '../assets/watches/TM-121156-2.webp'
import technomarine121156Back from '../assets/watches/TM-121156-3.webp'
import technomarine225115 from '../assets/watches/TM-225115.webp'
import technomarine225115Detail from '../assets/watches/TM-225115-2.webp'
import technomarine225126 from '../assets/watches/TM-225126.webp'
import technomarine520003 from '../assets/watches/TM-520003.webp'
import technomarine520003Detail from '../assets/watches/TM-520003-2.webp'
import technomarine520003Back from '../assets/watches/TM-520003-3.webp'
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
    id: 'invicta-17566',
    brand: 'Invicta',
    reference: '17566',
    name: 'Pro Diver',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '17566', [
      invicta17566,
      invicta17566Detail,
      invicta17566Back,
      invicta17566Side,
    ]),
    price: watchPrice(400_000, 330_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-6977',
    brand: 'Invicta',
    reference: '6977',
    name: 'Pro Diver',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '6977', [
      invicta6977,
      invicta6977Detail,
      invicta6977Back,
      invicta6977Side,
      invicta6977Extra,
      invicta6977Final,
    ]),
    price: watchPrice(380_000, 300_000),
    imageScale: 0.78,
  },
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
    id: 'invicta-22823',
    brand: 'Invicta',
    reference: '22823',
    name: 'Pro Diver Pepsi',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '22823', [
      invicta22823,
      invicta22823Detail,
      invicta22823Back,
      invicta22823Side,
      invicta22823Extra,
    ]),
    price: watchPrice(400_000, 330_000),
    specifications: [
      { label: 'Movimiento', value: 'Cuarzo' },
      { label: 'Resistencia al agua', value: '200 m' },
      { label: 'Diámetro de caja', value: '47 mm' },
      { label: 'Caja', value: 'Acero inoxidable' },
      { label: 'Correa / pulso', value: 'Acero inoxidable' },
      { label: 'Bisel giratorio', value: 'Sí' },
      { label: 'Cronógrafos', value: 'No' },
      { label: 'Calendario', value: 'Sí' },
    ],
    imageScale: 0.78,
  },
  {
    id: 'invicta-20290',
    brand: 'Invicta',
    reference: '20290',
    name: 'Pro Diver',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '20290', [
      invicta20290,
      invicta20290Detail,
      invicta20290Back,
    ]),
    price: watchPrice(380_000, 300_000),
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
    id: 'invicta-23424',
    brand: 'Invicta',
    reference: '23424',
    name: 'Pro Diver',
    collection: 'Pro Diver',
    images: watchImages('Invicta', '23424', [
      invicta23424,
      invicta23424Detail,
      invicta23424Back,
    ]),
    price: watchPrice(400_000, 330_000),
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
    id: 'invicta-42322',
    brand: 'Invicta',
    reference: '42322',
    name: 'NHL Pittsburgh Penguins',
    images: watchImages('Invicta', '42322', [
      invicta42322,
      invicta42322Detail,
    ], { 1: 0.78 }),
    price: watchPrice(300_000, 220_000),
    specifications: [
      { label: 'Movimiento', value: 'Cuarzo' },
      { label: 'Resistencia al agua', value: '100 m' },
      { label: 'Diámetro de caja', value: '48 mm' },
      { label: 'Caja', value: 'Acero inoxidable' },
      { label: 'Correa / pulso', value: 'Silicona, acero inoxidable' },
      { label: 'Bisel giratorio', value: 'Sí' },
      { label: 'Cronógrafos', value: 'No' },
      { label: 'Calendario', value: 'No' },
    ],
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
    id: 'invicta-70572',
    brand: 'Invicta',
    reference: '70572',
    name: 'S1 Rally Jailbreak',
    collection: 'S1 Rally',
    images: watchImages('Invicta', '70572', [
      invicta70572,
      invicta70572Detail,
    ]),
    price: watchPrice(700_000, 650_000),
    specifications: [
      { label: 'Movimiento', value: 'Automático' },
      { label: 'Resistencia al agua', value: '50 m' },
      { label: 'Diámetro de caja', value: '48 mm' },
      { label: 'Caja', value: 'Acero inoxidable' },
      { label: 'Correa / pulso', value: 'Acero inoxidable' },
    ],
    imageScale: 0.78,
  },
  {
    id: 'invicta-48864',
    brand: 'Invicta',
    reference: '48864',
    name: 'Bolt',
    collection: 'Bolt',
    images: watchImages('Invicta', '48864', [
      invicta48864,
      invicta48864Detail,
      invicta48864Back,
    ]),
    price: watchPrice(430_000, 350_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-48019',
    brand: 'Invicta',
    reference: '48019',
    name: 'Ocean Voyage Black Dial',
    collection: 'Ocean Voyage',
    images: watchImages('Invicta', '48019', [
      invicta48019,
      invicta48019Detail,
      invicta48019Back,
    ]),
    price: watchPrice(420_000, 300_000),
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
    id: 'invicta-48170',
    brand: 'Invicta',
    reference: '48170',
    name: 'Venom Bulldog Edición limitada',
    images: watchImages('Invicta', '48170', [
      invicta48170,
      invicta48170Detail,
      invicta48170Back,
    ]),
    price: watchPrice(850_000, 720_000),
    specifications: [
      { label: 'Movimiento', value: 'Cuarzo suizo' },
      { label: 'Caja', value: 'Acero inoxidable' },
      { label: 'Correa / pulso', value: 'Acero inoxidable' },
    ],
    imageScale: 0.78,
  },
  {
    id: 'invicta-48446',
    brand: 'Invicta',
    reference: '48446',
    name: 'Racing',
    collection: 'Racing',
    images: watchImages('Invicta', '48446', [
      invicta48446,
      invicta48446Detail,
      invicta48446Back,
    ], { 1: 0.78 }),
    price: watchPrice(360_000, 260_000),
    imageScale: 0.78,
  },
  {
    id: 'invicta-48715',
    brand: 'Invicta',
    reference: '48715',
    name: 'Racing',
    collection: 'Racing',
    images: watchImages('Invicta', '48715', [
      invicta48715,
      invicta48715Detail,
      invicta48715Back,
    ]),
    price: watchPrice(400_000, 330_000),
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
    id: 'technomarine-tm-121156',
    brand: 'TechnoMarine',
    reference: 'TM-121156',
    name: 'Cruise',
    collection: 'Cruise',
    images: watchImages('TechnoMarine', 'TM-121156', [
      technomarine121156,
      technomarine121156Detail,
      technomarine121156Back,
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
  {
    id: 'technomarine-tm-520003',
    brand: 'TechnoMarine',
    reference: 'TM-520003',
    name: 'Reef Sun',
    collection: 'Reef Sun',
    images: watchImages('TechnoMarine', 'TM-520003', [
      technomarine520003,
      technomarine520003Detail,
      technomarine520003Back,
    ]),
    price: watchPrice(500_000, 380_000),
  },
]
