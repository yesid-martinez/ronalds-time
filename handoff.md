# Handoff — Ronald's Time

> Última actualización: 2026-12-04
> Objetivo: retomar el trabajo sin volver a descubrir el contexto.

## 1. Estado actual

- Rama única: `master`, sincronizada con `origin/master` en `674581e`.
- No existe `develop`; tampoco hay stash ni worktrees adicionales.
- La app es React 19 + TypeScript + Vite 8, sin backend ni base de datos.
- Catálogo activo: 16 relojes Invicta y TechnoMarine.
- Datos públicos: `docs/data.json`.
- Checks al día: TypeScript, ESLint y build pasan.

## 2. Qué se hizo en la última sesión

- Se unificó el dorado de marca en `#C4A154` (`--rt-gold` y `--rt-yellow`).
- `--rt-gold-deep` (`#80621F`) se conserva solo para texto pequeño sobre fondos claros, donde `#C4A154` no alcanza contraste AA. No reemplazarlo a ciegas.
- El CTA final del home usa `var(--rt-gold)`.
- Catálogo, detalle de reloj, opiniones, guía de resistencia al agua y "quiénes somos" se alinearon al lenguaje visual del home: titulares más grandes, tarjetas blancas sin bordes, acentos dorados, filtros y estados vacíos más limpios.
- Los contenedores de imágenes de relojes usan blanco puro `#FFFFFF` mediante `--rt-white-pure`. No cambiar el blanco de estas superficies a `--rt-white` (`#FFFEFA`).
- Los precios se muestran en COP sin decimales (`Intl.NumberFormat` con `minimumFractionDigits: 0` y `maximumFractionDigits: 0`).
- Se verificó en 320, 390, 768 y 1440 px: sin overflow horizontal, sin imágenes rotas y con las 16 imágenes de catálogo/detalle contenidas en su marco.
- Commits de la sesión:
  - `d771024` — `fix(catalog): format prices without decimals`
  - `674581e` — `style(ui): refresh catalog and pages with unified gold accent`
- Commits previos ya integrados: `e3db2ee`, `5635bdb`, `fb10292`, `6b75067`, `e521575`.

Limitación: la revisión visual se hizo con métricas del DOM y estilos computados, no con inspección pixel a pixel ni en dispositivo físico.

## 3. Rutas

- `/` — home.
- `/catalogo` — catálogo, búsqueda y filtros.
- `/catalogo#reloj/<id>` — detalle de reloj (ruta por hash).
- `/resistencia-al-agua` — guía educativa.
- `/opiniones` — opiniones (UI deshabilitada).
- `/quienes-somos` — página de marca.
- `/blackfriday` — redirige a `/catalogo` por compatibilidad.

## 4. Archivos clave

- `src/App.tsx`: selección de página por pathname, rutas hash de detalle, filtros y metadatos.
- `src/App.css`: sistema visual compartido. Contiene secciones duplicadas; el bloque de overrides al final gana por orden de fuente.
- `src/index.css`: tokens de color. Ahí viven `--rt-gold`, `--rt-yellow`, `--rt-gold-deep` y `--rt-white-pure`.
- `src/pages/HomePage.tsx` y `HomePage.css`: home y su lenguaje visual.
- `src/pages/AboutPage.tsx` y `AboutPage.css`.
- `src/pages/WaterResistanceGuide.tsx` y `WaterResistanceGuide.css`.
- `src/pages/OpinionsPage.tsx`.
- `src/components/catalog/`: tarjetas, filtros, detalle, galería, reseñas, header, footer y CTA de WhatsApp.
- `src/components/catalog/WatchPrice.tsx`: formato de precios sin decimales.
- `src/data/watches.ts` y `src/types/watch.ts`: catálogo tipado y derivación de datos públicos.
- `src/assets/watches/`: imágenes de producto, emparejadas por referencia.
- `docs/data.json`: fuente de verdad del catálogo público.
- `.github/skills/catalog-data-sync/SKILL.md`: flujo para sincronizar catálogo desde `docs/new-data.json`.

## 5. Reglas críticas

- Es un catálogo, no una tienda: no agregar carrito, checkout, pagos, cuentas, inventario ni base de datos.
- Publicar solo datos confirmados por una fuente confiable. No inventar precios, especificaciones, descuentos, garantías ni disponibilidad.
- No exponer costos ni datos privados de inventario. `docs/new-data.json` es del dueño y está fuera de Git; no editarlo ni regenerarlo.
- Mantener el catálogo separado de la presentación, con identificadores estables y datos tipados.
- No copiar branding, textos, imágenes ni layouts de sitios de referencia.
- Diseño mobile-first, controles semánticos, foco visible, contraste legible y objetivos táctiles cómodos.
- Las reseñas siguen deshabilitadas: no se recopilan, moderan ni almacenan opiniones todavía.
- No afirmar envíos, tiempos de entrega, garantías ni métodos de pago sin confirmación del dueño.

## 6. Detalles de implementación a preservar

- Las imágenes de producto dependen de `imageScale`, `displayScale`, `.watch-image--centered`, `.watch-image--desktop-contained` y las variables `--watch-image-*`. No romper esa lógica al tocar CSS.
- La galería del detalle usa `position: absolute; inset: 0; width/height: 100%; margin: auto; object-fit: contain` para contener imágenes cuadradas y verticales.
- Los filtros móviles se renderizan dentro del overlay del navbar. Los estilos nuevos de filtros están limitados a `.catalog-page` para no alterar ese overlay.
- `App.css` está duplicado por etapas históricas. Si un cambio no aplica, revisar el orden de las reglas y el bloque final de overrides.
- En `/mnt/c`, Vite puede quedarse con archivos viejos. Si un cambio no aparece, reiniciar el servidor de desarrollo.

## 7. Comandos útiles

```bash
npm install
npm run dev
npm run lint
npm run build
npx tsc --noEmit -p tsconfig.app.json
git status
git log --oneline --decorate -8
```

`npm run build` ya ejecuta `tsc -b` y `vite build`.

## 8. Pendientes recomendados

1. Hacer una revisión visual real en móvil y escritorio (no solo métricas del DOM).
2. Probar en iPhone/Safari y Brave físicos: safe-area, overscroll y menú móvil.
3. Confirmar precios y especificaciones de `docs/data.json` contra una fuente confiable antes de publicar.
4. Confirmar enlaces sociales, métodos de pago, garantía y mensajes de envío con el dueño.
5. Definir el flujo de opiniones antes de habilitar el formulario.
6. Revisar el contenido y los créditos de las imágenes de la guía de resistencia al agua.
7. Para agregar relojes, usar el flujo de `.github/skills/catalog-data-sync/SKILL.md` y volver a correr los checks.

## 9. Git y colaboración

- Estado esperado al retomar: `master` limpio y sincronizado con `origin/master`.
- No hay rama `develop`; trabajar sobre `master` salvo que se decida otra estrategia.
- No hacer commit, push, deploy ni PR sin aprobación explícita del usuario.
- No reescribir historia compartida ni tocar secretos o configuración de producción.
- Archivos no trackeados de la sesión anterior (`.impeccable/` y `src/assets/watches/49851*.webp`) se movieron temporalmente a `/tmp/opencode/rt-untracked-backup/` para dejar el repo limpio. No forman parte del proyecto ni de los commits.

## 10. Cómo retomar

1. Leer `AGENTS.md` y `PRODUCT.md`.
2. Ejecutar `git status` y confirmar que `master` está limpio.
3. Revisar este handoff y el último commit (`git show --stat HEAD`).
4. Arrancar con `npm run dev`.
5. Antes de cerrar cualquier cambio: `npm run lint`, `npm run build` y revisar el diff.
