# Ronald’s Time

Catálogo de relojes Invicta y TechnoMarine con React, TypeScript y Vite. El contacto comercial se realiza por WhatsApp. Los datos públicos y las fotografías se mantienen en el repositorio.

## Desarrollo

Con Node.js 22.13 o posterior de la rama 22 y npm, ejecuta `npm ci` y `npm run dev`.

- `npm run lint` revisa el código.
- `npm test` ejecuta las pruebas del catálogo con Node y el cargador de TypeScript de Vite.
- `npm run build` comprueba tipos, valida el catálogo y genera `dist/`.
- `npm run preview` sirve el build localmente.

[Manual del catálogo](MANUAL-CATALOGO.md) · [Datos públicos](docs/data.json)

## Rutas y verificación

- `/`, `/catalogo` y `/catalogo#reloj/<id>` permiten explorar referencias, combinar filtros, ordenar por precio y consultar una ficha. Los filtros duran mientras se navega dentro de la aplicación.
- `/quienes-somos`, `/garantia`, `/preguntas-frecuentes` y `/resistencia-al-agua` reúnen las páginas informativas.
- `/blackfriday` conserva consulta y fragmento al pasar al catálogo. `/opiniones` muestra la página de la relojería y sus redes. Vercel sirve la SPA mediante `vercel.json`.

La portada de «Quiénes somos» admite una foto horizontal de la relojería en `src/assets/relojeria-bogota.webp`. Hasta incorporarla, el espacio muestra la marca. Al añadir la foto, ajusta su texto alternativo en `src/pages/AboutPage.tsx`.
