# Manual del catálogo — Ronald's Time

Guía para agregar, editar o eliminar relojes sin tocar la interfaz. El catálogo es local: no hay base de datos ni panel de administración. Todo se controla desde tres lugares:

| Archivo | Para qué sirve |
| --- | --- |
| `docs/data.json` | Datos públicos del catálogo: referencia, nombre, precio (opcional) y especificaciones. |
| `src/assets/watches/` | Imágenes de producto. |
| `src/data/watches.ts` | Carga las imágenes y define ajustes visuales por referencia. |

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
  "specifications": {}
}
```

Reglas:

- `reference`: texto, único en todo el catálogo. No puede repetirse.
- `name`: nombre visible del reloj.
- `normalPrice`: opcional. Número entero mayor que cero, en pesos colombianos (sin puntos ni símbolos). Si no tienes precio confirmado, omite el campo: la ficha se muestra sin precio.
- `specifications`: objeto con las especificaciones confirmadas. Puede quedar vacío (`{}`).

Orden recomendado:

- Los Invicta van antes de las TechnoMarine.
- Las TechnoMarine (`TM-...`) van al final.
- Conserva el orden existente del resto del catálogo.

### Paso 3: registrar las imágenes en `src/data/watches.ts`

Dentro de `watchImageUrls`, agrega una línea con el patrón de esa referencia:

```ts
'../assets/watches/15252*.webp',
```

Con eso la app carga la portada y todas las vistas que empiecen con `15252`.

### Paso 4: ajustar el tamaño visual (opcional)

Hay dos mapas en `src/data/watches.ts`:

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

- Si una vista no tiene entrada aquí, se muestra al `0.68` por defecto.
- Valores mayores agrandan la vista; por ejemplo `0.82` o `0.9`.
- Para imágenes muy alargadas y horizontales suele funcionar `0.82`.
- Para imágenes muy altas y angostas suele funcionar `0.56`.

```ts
const imageDisplayScales = new Map<string, number>([
  ['50739-2.webp', 0.9],
  ['50739-3.webp', 0.9],
])
```

> Al definir una escala para una vista secundaria, la app la centra y la contiene dentro del marco con `transform: scale(...)`. Sin entrada, usa el tamaño por defecto de `0.68`.

### Paso 5: verificar

```bash
npm run lint
npm run build
```

Si `npm run build` pasa, revisa `/catalogo` y el detalle del reloj. No publiques si falta la portada; si el precio no está confirmado, omítelo.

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
| `chronograph` | Cronógrafos |
| `calendar` | Calendario |

Todas las claves son opcionales. Las que no existan o estén vacías no se muestran.

### Ejemplo completo

```json
{
  "reference": "15252",
  "name": "Pro Diver Dama",
  "normalPrice": 350000,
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

Borra el objeto completo de ese reloj dentro de `watches`. Verifica que no quede una coma suelta antes o después.

### Paso 2: quitar su patrón de imágenes de `src/data/watches.ts`

Elimina la línea correspondiente dentro de `watchImageUrls`:

```ts
'../assets/watches/<referencia>*.webp',
```

Si no la quitas, las imágenes se seguirán incluyendo en el build aunque el reloj ya no aparezca.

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
npm run build
```

Revisa que el catálogo y el detalle sigan funcionando y que no queden enlaces a la referencia eliminada.

---

## 4. Errores comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| `Missing images for catalog reference ...` | No existe ninguna imagen de esa referencia en `src/assets/watches/`. | Agrega al menos `<referencia>.webp` o `<referencia>-N.webp`. |
| `Duplicate catalog reference` | La referencia está repetida en `docs/data.json`. | Deja una sola entrada por referencia. |
| `Invalid public catalog data at index ...` | Falta un campo, el nombre está vacío o el precio es 0 o negativo. | Completa `reference` y `name`; usa un `normalPrice` mayor que cero u omítelo. |
| `Invalid specification ...` | Hay una clave no permitida o un valor que no es texto. | Usa solo las claves de la tabla y valores entre comillas. |
| La imagen no aparece | El patrón glob no incluye esa referencia. | Agrega `'../assets/watches/<referencia>*.webp'`. |
| La imagen se ve muy pequeña | Falta un ajuste en `mainImageScales`, `cardImageScales` o `imageDisplayScales`. | Ajusta la escala según la sección 1, paso 4. |
| El archivo de imagen no se reconoce | Tiene espacios, otro formato o un nombre distinto. | Renómbralo a `<referencia>.webp` o `<referencia>-N.webp`. |

---

## 5. Checklist rápido

- [ ] Al menos una imagen de la referencia (`<referencia>.webp` o `<referencia>-N.webp`) en `src/assets/watches/`.
- [ ] Vistas adicionales con el patrón `<referencia>-N.webp`.
- [ ] Registro agregado en `docs/data.json`.
- [ ] `normalPrice` confirmado y mayor que cero, u omitido si aún no hay precio.
- [ ] Especificaciones solo con datos confirmados y claves permitidas.
- [ ] Patrón glob agregado en `src/data/watches.ts`.
- [ ] Ajustes visuales revisados si hace falta.
- [ ] `npm run lint` y `npm run build` sin errores.
- [ ] Revisión visual en `/catalogo` y en el detalle.
