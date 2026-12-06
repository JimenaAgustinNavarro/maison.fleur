# Reglas del Proyecto — Maison Fleur

- **Stack**: Next.js (App Router) + TypeScript + Tailwind CSS v4 + `lucide-react`, frontend puro sin base de datos.
- **Arquitectura de carpetas**:
  - `src/config`: configuración global y helpers (`site.ts`).
  - `src/data`: catálogo tipado como fuente única de verdad.
  - `src/components`: componentes de UI reutilizables.
  - `src/app`: rutas, layout raíz y estilos globales (`globals.css`).
- **Fuente única de verdad**:
  - Catálogo cerrado de 7 productos reales en `src/data`.
  - Datos de marca, WhatsApp y formateo de precios (`S/. XX.XX`) centralizados en `src/config/site.ts`. Prohibido hardcodear el número de WhatsApp fuera de `site.ts`.
- **Entorno PowerShell (Windows)**: anteponer siempre `$env:PATH = "C:\Program Files\nodejs;$env:PATH"` antes de ejecutar `node`, `npm` o `npx`.
- **Higiene estricta**: prohibido `as any`, `@ts-ignore`, `@ts-expect-error`, `console.log`, `TODO`, `alert()` y cualquier comando Git (`git add`, `git commit`, `git push`, `git reset`).
