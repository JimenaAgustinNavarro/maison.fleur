# Maison Fleur — Flores Eternas de Chenille

Catálogo web artesanal para **Maison Fleur** (*Atelier Chenille & Petals*), tienda peruana especializada en ramos y maceteros de flores eternas elaborados a mano con limpiapipas de chenille. Diseñado como experiencia **frontend pura** sin base de datos ni backend, con pedidos directos y personalizados vía WhatsApp.

## Funcionalidades clave

- **Landing editorial Atelier**: Hero, catálogo interactivo con filtros por categoría, beneficios artesanales, guía paso a paso de pedido y preguntas frecuentes.
- **Catálogo cerrado de 7 piezas reales**: Fuente única de verdad tipada en `src/data/products.ts`, con precios en soles peruanos (`S/. XX.XX`) formateados desde `src/config/site.ts`.
- **Fichas de producto dinámicas (`/producto/[slug]`)**: Galería interactiva, selector de colores o variantes de flor (con cambio dinámico de imagen), personalización opcional de envoltura/dedicatoria, pestañas de detalles/cuidados y productos relacionados.
- **Integración centralizada de WhatsApp**: Generación de mensajes prellenados por producto y variante mediante `buildWhatsAppUrl` en `src/config/site.ts`.
- **Resiliencia visual y SEO**: Fallback editorial en `CatalogImage` cuando falta una imagen local, vista `404` personalizada (`src/app/not-found.tsx`) y metadata OpenGraph / Twitter Card en `src/app/layout.tsx`.

## Stack técnico

- **Framework**: Next.js `16.5.0` (App Router)
- **UI**: React `19.3.1` + TypeScript `^5`
- **Estilos**: Tailwind CSS `v4` (`@tailwindcss/turbopack` `4.3.3`)
- **Iconografía**: `lucide-react` `^1.88.0`
- **Tipografías**: `Playfair Display` + `Plus Jakarta Sans` vía `next/font/google`

## Estructura del proyecto

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx              # Layout raíz, fuentes, Navbar/Footer/FAB y metadata OG
│   ├── not-found.tsx           # Vista 404 Atelier
│   ├── page.tsx                # Página principal
│   └── producto/[slug]/
│       └── page.tsx            # Ficha de detalle de producto (SSG con generateStaticParams)
├── components/
│   ├── home/                   # Secciones de la página principal
│   ├── layout/                 # Navbar, Footer y botón flotante de WhatsApp
│   ├── product/                # Galería, variantes, pestañas y relacionados
│   └── ui/                     # CatalogImage con fallback elegante
├── config/
│   └── site.ts                 # Marca, WhatsApp centralizado y formatPenPrice
└── data/
    ├── content.ts              # Textos editoriales, filtros, beneficios y FAQ
    └── products.ts             # Catálogo tipado de 7 productos y variantes
```

## Mapa exacto de imágenes reales (`public/images/`)

Para completar el catálogo visual con fotografías reales, coloca cada archivo exactamente en la ruta indicada dentro de `public/` (16 rutas únicas referenciadas en `src/components/layout/Navbar.tsx` y `src/data/products.ts`):

| # | Ruta exacta en código | Archivo en `public/images/` | Producto / Variante que representa |
| :-: | :--- | :--- | :--- |
| 1 | `/images/logo-maison-fleur.png` | `public/images/logo-maison-fleur.png` | Logotipo de Maison Fleur en el `Navbar` |
| 2 | `/images/products/bouquet-grande-maison.jpg` | `public/images/products/bouquet-grande-maison.jpg` | Bouquet Grande Maison (imagen principal y galería) |
| 3 | `/images/products/bouquet-clasico-6-flores.jpg` | `public/images/products/bouquet-clasico-6-flores.jpg` | Bouquet Clásico de 6 Flores (imagen por defecto) |
| 4 | `/images/products/bouquet-clasico-rosado.jpg` | `public/images/products/bouquet-clasico-rosado.jpg` | Bouquet Clásico de 6 Flores — Variante Rosado |
| 5 | `/images/products/bouquet-clasico-rojo.jpg` | `public/images/products/bouquet-clasico-rojo.jpg` | Bouquet Clásico de 6 Flores — Variante Rojo |
| 6 | `/images/products/bouquet-clasico-lila.jpg` | `public/images/products/bouquet-clasico-lila.jpg` | Bouquet Clásico de 6 Flores — Variante Lila |
| 7 | `/images/products/bouquet-tres-girasoles.jpg` | `public/images/products/bouquet-tres-girasoles.jpg` | Bouquet de 3 Girasoles (imagen principal y galería) |
| 8 | `/images/products/bouquet-lirio-tulipan.jpg` | `public/images/products/bouquet-lirio-tulipan.jpg` | Bouquet Lirio y Tulipán (imagen por defecto) |
| 9 | `/images/products/bouquet-lirio-tulipan-rosado.jpg` | `public/images/products/bouquet-lirio-tulipan-rosado.jpg` | Bouquet Lirio y Tulipán — Variante Rosado |
| 10 | `/images/products/bouquet-lirio-tulipan-rojo.jpg` | `public/images/products/bouquet-lirio-tulipan-rojo.jpg` | Bouquet Lirio y Tulipán — Variante Rojo |
| 11 | `/images/products/bouquet-un-girasol.jpg` | `public/images/products/bouquet-un-girasol.jpg` | Bouquet de 1 Girasol (imagen principal y galería) |
| 12 | `/images/products/bouquet-un-tulipan.jpg` | `public/images/products/bouquet-un-tulipan.jpg` | Bouquet de 1 Tulipán (imagen principal y galería) |
| 13 | `/images/products/macetero-girasol.jpg` | `public/images/products/macetero-girasol.jpg` | Flores en Macetero — Variante Girasol (y por defecto) |
| 14 | `/images/products/macetero-lily.jpg` | `public/images/products/macetero-lily.jpg` | Flores en Macetero — Variante Lily |
| 15 | `/images/products/macetero-gerbera.jpg` | `public/images/products/macetero-gerbera.jpg` | Flores en Macetero — Variante Gerbera |
| 16 | `/images/products/macetero-tulipanes.jpg` | `public/images/products/macetero-tulipanes.jpg` | Flores en Macetero — Variante Tulipanes |

## Comandos locales

En Windows PowerShell (si Node.js no está en el `PATH` de la sesión):

```powershell
$env:PATH = "C:\Program Files\nodejs;$env:PATH"
```

Comandos principales:

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Verificación de tipos y linter
npx tsc --noEmit
npm run lint

# Build de producción local (Windows)
npx next build --webpack
```

## Despliegue en Vercel

El proyecto es 100% estático/frontend y **no requiere base de datos ni variables de entorno**:

1. Importa el repositorio en [Vercel](https://vercel.com/).
2. Mantén el preset automático de **Next.js** (`Build Command: next build`, `Output Directory: .next`).
3. Despliega directamente sin configurar secretos ni servicios externos.
