import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readdirSync, readFileSync } from 'node:fs'
import { runnerImport } from 'vite'

const {
  module: { buildCatalog },
} = await runnerImport('./src/data/watches.ts')
const { module: discovery } = await runnerImport('./src/data/discovery.ts')
const data = JSON.parse(readFileSync('docs/data.json', 'utf8'))
const files = readdirSync('src/assets/watches')
const { watches } = buildCatalog(data, files)

test('all references retain order, unique IDs and photos', () => {
  assert.deepEqual(
    watches.map((w) => w.reference),
    data.watches.map((w) => w.reference),
  )
  assert.equal(new Set(watches.map((w) => w.id)).size, watches.length)
  for (const watch of watches) {
    assert.ok(watch.images.length)
    for (const { src } of watch.images) {
      assert.equal(
        readFileSync('src/assets/watches/' + src).toString('ascii', 8, 12),
        'WEBP',
      )
    }
  }
})

const entry = { reference: '001', name: 'Pro Diver', availability: 'available', specifications: {} }
const fixture = (...watches) => ({ ...data, watches })
test('reject invalid public records before bundling', () => {
  for (const change of [
    { cost: 1 },
    { specifications: { notes: '' } },
    { normalPrice: 1.5 },
    { normalPrice: 0 },
  ]) {
    assert.throws(() =>
      buildCatalog(fixture({ ...entry, ...change }), ['001.webp']),
    )
  }
  assert.throws(
    () => buildCatalog(fixture(entry, entry), ['001.webp']),
    /Duplicate/,
  )
  assert.throws(
    () => buildCatalog(fixture(entry), ['0012.webp']),
    /Missing images/,
  )
  assert.throws(() => buildCatalog({ ...data, updatedAt: '2026-02-30' }, files))
})

test('numeric photo order, optional price and leading zeros', () => {
  const [watch] = buildCatalog(fixture(entry), [
    '001-10.webp',
    '001-2.webp',
  ]).watches
  assert.equal(watch.id, 'invicta-001')
  assert.equal(watch.images[0].src, '001-2.webp')
  assert.equal(watch.price, undefined)
})

test('search and related results keep catalog semantics', () => {
  const sample = ['001', '002', '003', '004', '005'].map((reference) => ({
    ...entry,
    reference,
  }))
  const items = buildCatalog(
    fixture(...sample),
    sample.map((w) => w.reference + '.webp'),
  ).watches
  assert.deepEqual(
    discovery.filterCatalog(items, {
      ...discovery.defaults,
      query: ' DIVER 001 ',
    }),
    [items[0]],
  )
  assert.deepEqual(
    discovery.getRelatedWatches(items, items[4]),
    items.slice(0, 2),
  )
})

test('filters combine, decimal sizes match, unknown prices sort last', () => {
  const sample = buildCatalog(
    fixture(
      entry,
      {
        ...entry,
        reference: '002',
        normalPrice: 2,
        availability: 'incoming',
        specifications: {
          diameter: '39,5 mm',
          audience: 'Mujer',
          movement: 'Cuarzo',
        },
      },
      { ...entry, reference: '003', normalPrice: 3 },
    ),
    ['001.webp', '002.webp', '003.webp'],
  ).watches
  const search = (fields) =>
    discovery
      .filterCatalog(sample, { ...discovery.defaults, ...fields })
      .map((w) => w.reference)
  assert.deepEqual(search({ sort: 'asc' }), ['002', '003', '001'])
  assert.deepEqual(search({ sort: 'desc' }), ['003', '002', '001'])
  assert.deepEqual(
    search({
      size: '39.5',
      movement: 'Cuarzo',
      audience: 'Mujer',
    }),
    ['002'],
  )
  assert.deepEqual(search({ brand: 'TechnoMarine' }), [])
  assert.equal(sample[0].availability, 'available')
  assert.throws(
    () => buildCatalog(fixture({ ...entry, availability: 'bad' }), files),
    /availability/,
  )
})

test('refuses metadata leaks, mismatched sources and ambiguous galleries', () => {
  const valid = fixture(entry)
  assert.throws(
    () => buildCatalog({ ...valid, internal: true }, ['001.webp']),
    /schema/,
  )
  assert.throws(
    () =>
      buildCatalog(
        fixture({
          ...entry,
          source: 'https://www.invictawatch.com/watches/detail/002-bolt-men',
        }),
        ['001.webp'],
      ),
    /source/,
  )
  assert.throws(
    () => buildCatalog(valid, ['001-2.webp', '001-02.webp']),
    /Ambiguous/,
  )
})

test('published references require an explicit available or incoming state', async () => {
  const { module: { availability } } = await runnerImport('./src/components/catalog/availability.ts')
  for (const state of Object.keys(availability)) {
    const [watch] = buildCatalog(fixture({ ...entry, availability: state }), ['001.webp']).watches
    assert.equal(watch.availability, state)
  }
  for (const state of [undefined, 'sold-out', 'unknown']) {
    assert.throws(() => buildCatalog(fixture({ ...entry, availability: state }), ['001.webp']), /availability/)
  }
  assert.notEqual(availability.available.question, availability.incoming.question)
})
