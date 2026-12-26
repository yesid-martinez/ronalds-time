# Manual del catálogo — Ronald's Time

El catálogo local se mantiene en estos archivos.

| Archivo | Para qué sirve |
| --- | --- |
| `docs/data.json` | Datos públicos del catálogo: referencia, nombre, precio (opcional) y especificaciones. |
| `src/assets/watches/` | Imágenes de producto. |
| `src/data/watches.ts` | Valida y transforma el catálogo y define las escalas de las fotos. |

> **Regla de oro:** en `docs/data.json` solo van datos públicos. Nunca agregues costos de compra, envíos, comisiones, fechas de compra, estado de inventario, notas ni datos privados.

---

## 1. Agregar un reloj nuevo

### Paso 1: preparar las imágenes

Guarda las imágenes en `src/assets/watches/` con el nombre exacto de la referencia:

- Portada recomendada: `<referencia>.webp`
- Vistas adicionales: `<referencia>-2.webp`, `<referencia>-3.webp`, etc.
- También sirven nombres desde `<referencia>-1.webp`: la app ordena las imágenes por número y usa la primera como portada.

Ejemplo para la referencia `15252`:

```text
src/assets/watches/15252.webp      ← portada
src/assets/watches/15252-2.webp
src/assets/watches/15252-3.webp
```

Recomendaciones:

- Formato `.webp`.
- Sin espacios ni acentos en el nombre. Usa exactamente el mismo texto de la referencia, respetando mayúsculas y guiones (por ejemplo `TM-121154.webp`).
- Fondo blanco o transparente y el reloj centrado.
- Tamaño sugerido: 850 px en el lado más largo.
- La referencia debe tener al menos una imagen: si no tiene ninguna, la app falla con `Missing images for catalog reference ...`.

> **Importante:** no renombres una imagen existente para otra referencia. Si dos relojes comparten una foto, usa otro nombre de archivo o pide una imagen propia.

### Paso 2: agregar el registro en `docs/data.json`

Abre `docs/data.json` y agrega un objeto dentro de `watches`:

```json
{
  "reference": "15252",
  "name": "Pro Diver Dama",
  "normalPrice": 350000,
  "availability": "available",
  "specifications": {}
}
```

Reglas:

- `reference`: texto, único en todo el catálogo. No puede repetirse.
- `name`: nombre visible del reloj.
- `availability`: obligatorio. Usa `available` para entrega inmediata o `incoming` para una referencia en camino. Cuando se venda, retira el registro del catálogo.
- `normalPrice`: opcional. Número entero mayor que cero, en pesos colombianos (sin puntos ni símbolos). Si no tienes precio confirmado, omite el campo: la ficha se muestra sin precio.
- `specifications`: objeto con las especificaciones confirmadas. Puede quedar vacío (`{}`).

Orden recomendado:

- Los Invicta van antes de las TechnoMarine.
- Las TechnoMarine (`TM-...`) van al final.
- Conserva el orden existente del resto del catálogo.

### Paso 3: verificar la referencia y la fecha

Vite vincula las fotos por referencia exacta y sufijo numérico. Solo incluye las fotos de referencias del JSON. Una referencia duplicada, dos fotos con el mismo índice o un producto sin imágenes impiden compilar.

Mantén `version` en 1 y `updatedAt` con la fecha real de la actualización del catálogo (AAAA-MM-DD o fecha y hora UTC terminada en Z). Conserva la fecha al trabajar únicamente en la interfaz.

Fuente opcional por reloj

- `source` enlaza la ficha oficial de la referencia en Invicta o TechnoMarine. Confirma el modelo exacto y el enlace antes de añadirlo.

### Paso 4: ajustar el tamaño visual (opcional)

Para reemplazar una foto de un reloj existente, sobrescribe el archivo WebP en `src/assets/watches/` con el mismo nombre. Así se conserva su posición en la galería y se aplica cualquier ajuste de escala asociado al archivo. Si la nueva foto tiene otra proporción, revisa su tamaño en la tarjeta y en la ficha.

Hay tres mapas en `src/data/watches.ts`:

#### `mainImageScales` — tamaño base de la portada

Controla la portada tanto en la tarjeta de `/catalogo` como en la portada del detalle.

- Los Invicta usan `0.78` por defecto.
- Un valor mayor agranda la imagen; un valor menor la reduce.
- Las TechnoMarine no usan este mapa.

```ts
const mainImageScales = new Map<string, number>([
  ['15252', 0.78],
])
```

#### `cardImageScales` — solo la tarjeta de `/catalogo`

Sirve para agrandar o reducir la portada únicamente en el listado, sin cambiar la portada del detalle.

```ts
const cardImageScales = new Map<string, number>([
  ['50739', 0.95],
])
```

En este ejemplo, la referencia `50739` se ve un poco más grande en `/catalogo`, pero su portada en el detalle conserva el tamaño base.

#### `imageDisplayScales` — vistas adicionales en el detalle

Controla el tamaño de las imágenes secundarias en `/catalogo#reloj/<id>`.

- Si una vista no tiene entrada aquí, se muestra al `0.78` por defecto.
- Valores mayores agrandan la vista; por ejemplo `0.82` o `0.9`.
- Para imágenes muy alargadas y horizontales suele funcionar `0.82`.
- Para imágenes muy altas y angostas suele funcionar `0.56`.

```ts
const imageDisplayScales = new Map<string, number>([
  ['50739-2.webp', 0.9],
  ['50739-3.webp', 0.9],
])
```

> Al definir una escala para una vista secundaria, la app la centra y la contiene dentro del marco según su altura. Sin entrada, usa el tamaño por defecto de `0.78`.

### Paso 5: verificar

```bash
npm run lint
npm test
npm run build
```

Si `npm run build` pasa, revisa `/catalogo` y el detalle del reloj. No publiques si falta la portada; si el precio no está confirmado, omítelo.

### Cambiar la disponibilidad de un reloj existente

Busca la `reference` en `docs/data.json` y edita su campo `availability`.

| Situación | Cambio | Qué verá el cliente |
| --- | --- | --- |
| El reloj está por llegar | `"availability": "incoming"` | «En camino» y «Consultar llegada» en la ficha |
| El reloj está listo para entrega inmediata | `"availability": "available"` | «Disponible» y «Comprar por WhatsApp» en la ficha |
| El reloj se vendió | Retira la referencia según la sección 3 | El reloj deja de aparecer en el catálogo |

Cuando llegue un reloj, cambia `incoming` a `available` sin mover su registro. Actualiza `updatedAt` con la fecha real del cambio, ejecuta las comprobaciones del paso 5 y revisa la etiqueta en la tarjeta y en la ficha.

---

## 2. Agregar o editar especificaciones

Las especificaciones se editan únicamente en `docs/data.json`, dentro del objeto `specifications` de cada reloj. La interfaz decide el orden y las etiquetas desde `specificationLabels` en `src/data/watches.ts`.

### Claves permitidas

| Clave en JSON | Etiqueta visible |
| --- | --- |
| `movement` | Movimiento |
| `waterResistance` | Resistencia al agua |
| `diameter` | Diámetro de caja |
| `caseMaterial` | Caja |
| `strap` | Correa / pulso |
| `rotatingBezel` | Bisel giratorio |
| `chronograph` | Cronógrafo |
| `calendar` | Calendario |
| `thickness` | Grosor de caja |
| `crystal` | Cristal |
| `adjustable` | Ajuste del pulso |
| `functions` | Funciones |
| `audience` | Género según la ficha del modelo |
| `style` | Estilo |
| `packaging` | Contenido del empaque |

Todas las claves son opcionales. Las que no existan o estén vacías no se muestran.

### Ejemplo completo

```json
{
  "reference": "15252",
  "name": "Pro Diver Dama",
  "normalPrice": 350000,
  "availability": "available",
  "specifications": {
    "movement": "Cuarzo",
    "waterResistance": "100 metros",
    "diameter": "38 milímetros",
    "caseMaterial": "Acero inoxidable",
    "strap": "Acero inoxidable",
    "rotatingBezel": "No",
    "chronograph": "No",
    "calendar": "Sí"
  }
}
```

### Ejemplo parcial

Si solo tienes algunos datos confirmados, agrega solo esos:

```json
"specifications": {
  "movement": "Cuarzo",
  "caseMaterial": "Acero inoxidable"
}
```

Así se evita inventar información y la sección muestra únicamente lo confirmado.

### Reglas de formato

- Todos los valores deben ser texto entre comillas: `"43 milímetros"`, no `43`.
- Incluye la unidad dentro del texto: `"200 metros"`, `"43 milímetros"`.
- Usa `"Sí"` o `"No"` para los campos de sí/no.
- No agregues claves fuera de la tabla: la app falla con `Invalid specification`.
- No cambies el orden del JSON para cambiar el orden visual; el orden lo define `specificationLabels`.
- Mantén `"specifications": {}` si todavía no hay datos confirmados.

---

## 3. Eliminar un reloj

### Paso 1: quitarlo de `docs/data.json`

Borra el objeto completo de ese reloj dentro de `watches`. Verifica que no quede una coma suelta antes o después y actualiza `updatedAt`.

### Paso 2: revisar la selección de inicio

Si el reloj aparecía en el inicio, revisa las listas de la [sección 4](#4-cambiar-los-relojes-de-la-página-principal) para elegir su reemplazo.

### Paso 3: limpiar ajustes visuales (opcional)

Si el reloj tenía entradas en `mainImageScales`, `cardImageScales` o `imageDisplayScales`, puedes borrarlas:

```ts
['50739', 0.86],
['50739-2.webp', 0.9],
```

No es obligatorio, pero deja el archivo más limpio.

### Paso 4: borrar las imágenes (opcional)

Si ya no se usarán, elimina sus archivos de `src/assets/watches/`:

```text
src/assets/watches/<referencia>.webp
src/assets/watches/<referencia>-2.webp
src/assets/watches/<referencia>-3.webp
```

No borres imágenes que otra referencia siga usando.

### Paso 5: verificar

```bash
npm run lint
npm test
npm run build
```

Revisa que el catálogo y el detalle sigan funcionando y que no queden enlaces a la referencia eliminada.

---

## 4. Cambiar los relojes de la página principal

Abre [`src/pages/HomePage.tsx`](src/pages/HomePage.tsx) y busca estas dos listas cerca del comienzo del archivo.

| Lista | Selección actual | Cómo cambiarla |
| --- | --- | --- |
| `showcase` | `['70101', '69663', '70571']` | Escribe tres referencias distintas en el orden en que quieres verlas. La primera será la portada inicial del carrusel. |
| `picks` | `['47237', '8929OB', 'TM-121154', '49024']` | Escribe hasta cuatro referencias distintas en el orden en que quieres que aparezcan en «Relojes destacados». |

Cambia solo los valores entre corchetes y conserva el `.flatMap(...)` que sigue a cada lista. Copia cada `reference` exactamente como aparece en [`docs/data.json`](docs/data.json), entre comillas y con sus ceros o guiones. Ambas secciones reutilizan la portada de cada referencia.

El carrusel omite las referencias que ya no están en el catálogo. Si la lista de destacados tiene menos de cuatro referencias válidas y distintas, se completa con otros relojes siguiendo el orden del catálogo. Abre el inicio con `npm run dev`, recorre las tres fotos con las flechas y comprueba el orden y los enlaces de los destacados.

---

## 5. Errores comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| `Missing images for catalog reference ...` | No existe ninguna imagen de esa referencia en `src/assets/watches/`. | Agrega al menos `<referencia>.webp` o `<referencia>-N.webp`. |
| `Duplicate catalog reference` | La referencia está repetida en `docs/data.json`. | Deja una sola entrada por referencia. |
| `Invalid availability at index ...` | Falta la disponibilidad o tiene un valor no admitido. | Usa `available` o `incoming`. Si el reloj se vendió, retira su registro. |
| `Invalid public catalog data at index ...` | Falta un campo, el nombre está vacío o el precio es 0 o negativo. | Completa `reference` y `name`; usa un `normalPrice` mayor que cero u omítelo. |
| `Invalid specification ...` | Hay una clave no permitida o un valor que no es texto. | Usa solo las claves de la tabla y valores entre comillas. |
| La imagen se ve muy pequeña | Falta un ajuste en `mainImageScales`, `cardImageScales` o `imageDisplayScales`. | Ajusta la escala según la sección 1, paso 4. |
| El archivo de imagen no se reconoce | Tiene espacios, otro formato o un nombre distinto. | Renómbralo a `<referencia>.webp` o `<referencia>-N.webp`. |

---

## 6. Checklist rápido

- [ ] Al menos una imagen de la referencia (`<referencia>.webp` o `<referencia>-N.webp`) en `src/assets/watches/`.
- [ ] Vistas adicionales con el patrón `<referencia>-N.webp`.
- [ ] Registro agregado en `docs/data.json`.
- [ ] `availability` confirmada y `updatedAt` actualizado.
- [ ] `normalPrice` confirmado y mayor que cero, u omitido si aún no hay precio.
- [ ] Especificaciones solo con datos confirmados y claves permitidas.
- [ ] Ajustes visuales revisados si hace falta.
- [ ] `npm run lint` y `npm run build` sin errores.
- [ ] Revisión visual en `/catalogo` y en el detalle.

## Procedencia y revisión V2

Las URL de fabricante se guardan en `source`. Para la referencia [69003](https://www.invictawatch.com/watches/detail/69003-s1-rally-men) se corrigió el diámetro de 48 a 43 mm según Invicta. Invicta Stores también indica 43 mm, pero el título menciona blanco y la foto local muestra un reloj negro. Confirmar la foto contra el reloj físico antes de publicar.

Fichas adicionales de Invicta Stores usadas para contrastar movimiento, género y cristal. Los precios y condiciones de esas tiendas son ajenos al catálogo de Ronald’s Time.

[47237](https://invictastores.com/collections/watches/products/invicta-pro-diver-atlas-men-s-watch-48mm-pf21000-47237), [48117](https://invictastores.com/ms/collections/knock-out-deals/products/invicta-pro-diver-men-s-watch-43mm-steel-48117), [8929OB](https://invictastores.com/products/invicta-pro-diver-automatic-men-s-watch-40mm-gold-8929ob), [25520](https://invictastores.com/zh/collections/shop-all-invicta-watches/products/invicta-bolt-men-s-watch-52mm-iridescent-25520), [1771](https://invictastores.com/collections/shop-invicta-for-men/products/invicta-pro-diver-men-s-watch-43mm-steel-1771), [70571](https://invictastores.com/pt/products/invicta-s1-jail-break-limited-edition-automatic-mens-watch-48mm-white-70571), [70101](https://invictastores.com/fil/collections/featured-best-sellers/products/invicta-celestial-automatic-mens-watch-46mm-white-with-interchangeable-strap-70101), [44594](https://invictastores.com/collections/full-size-watches/products/invicta-cerberus-men-s-watch-w-abalone-dial-47mm-steel-44594), [TM-121154](https://invictastores.com/collections/watches-over-40/products/technomarine-cruise-men-s-watch-45mm-white-tm-121154), [46037](https://invictastores.com/collections/watches/products/invicta-bolt-men-s-watch-50mm-yellow-black-46037), [48142](https://invictastores.com/fil/collections/dress-watches/products/invicta-angel-women-s-watch-19-5mm-steel-48142), [49010](https://invictastores.com/zh/collections/collectors-vault-for-men/products/invicta-s1-rally-automatic-men-s-watch-w-skeleton-dial-41mm-pf22247-49010), [49024](https://invictastores.com/collections/sport-watches/products/invicta-s1-rally-automatic-men-s-watch-w-skeleton-dial-41mm-pf22250-49024), [69663](https://invictastores.com/collections/all-invicta/products/invicta-invicta-racing-mens-watch-44mm-orange-69663), [69660](https://invictastores.com/pt/collections/invicta-racing-watches/products/invicta-invicta-racing-mens-watch-44mm-white-69660), [69837](https://invictastores.com/fil/collections/full-size-watches/products/invicta-speedway-mens-watch-50mm-blue-69837), [69834](https://invictastores.com/collections/featured-best-sellers/products/invicta-speedway-mens-watch-50mm-white-69834), [69838](https://invictastores.com/fil/collections/speedway-watches/products/invicta-speedway-mens-watch-50mm-black-69838), [50678](https://invictastores.com/collections/watches/products/invicta-speedway-mens-watch-50mm-light-red-50678), [37634](https://invictastores.com/collections/wild-wednesday-watches-under-50/products/invicta-aviator-men-s-watch-49mm-white-37634), [34020](https://invictastores.com/collections/wild-wednesday-watches/products/invicta-i-force-axis-men-s-watch-50mm-pf14092-34020).

Pendientes al revisar la V2

- Tipo de movimiento de 49605, 48472, 0133, 49031, 9211, 48900, 21660 y 48114. El calibre por sí solo no se utilizó para asignar una categoría.
- Cristal de 8929OB y 69003. Para todos los modelos, completar según evidencia el grosor, ajuste del pulso, funciones faltantes, estilo y accesorios. El filtro por movimiento agrupa cuarzo y cuarzo suizo. Las fichas conservan la precisión original.
