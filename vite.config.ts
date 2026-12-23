import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { buildCatalog } from './src/data/watches.ts'

const data = resolve('docs/data.json')
const photos = resolve('src/assets/watches')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'public-catalog',
      resolveId(id) {
        if (id === 'virtual:catalog') return '\0virtual:catalog'
      },
      hotUpdate({ file, modules }) {
        if (file !== data && dirname(file) !== photos) return
        const catalog =
          this.environment.moduleGraph.getModuleById('\0virtual:catalog')
        if (catalog) return [...modules, catalog]
      },
      load(id) {
        if (id !== '\0virtual:catalog') return
        const catalog = buildCatalog(
          JSON.parse(readFileSync(data, 'utf8')),
          readdirSync(photos),
        )
        // Only import the photos matched to validated public records.
        const files = catalog.watches.flatMap((watch) =>
          watch.images.map((image) => image.src),
        )
        const urls = files.map((src, i) => `"${src}": photo${i}`)
        return `
          ${files.map((src, i) => `import photo${i} from "/src/assets/watches/${src}?url"`).join('\n')}
          export const catalog = ${JSON.stringify(catalog)}
          const urls = { ${urls.join(',')} }
          for (const watch of catalog.watches) {
            for (const image of watch.images) image.src = urls[image.src]
          }
        `
      },
    },
  ],
})
