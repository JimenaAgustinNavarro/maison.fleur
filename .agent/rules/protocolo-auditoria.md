# Protocolo de Auditoría Operativa

- **Lectura focalizada**: inspeccionar solo los archivos estrictamente necesarios para la tarjeta activa.
- **Lista cerrada en Fase 2**: modificar o crear únicamente los archivos aprobados en el plan; pedir autorización previa antes de tocar cualquier archivo adicional.
- **Quality Gate secuencial único al final** (tope máximo de 2 reintentos ante errores propios):
  1. `npx tsc --noEmit`
  2. `npm run lint`
  3. `npm run build`
  4. Barrido de higiene en `src/` (0 coincidencias de `as any`, `@ts-ignore`, `@ts-expect-error`, `console.log`, `TODO`, `alert(`).
- **Entregable (`walkthrough.md`)**: resumen conciso y factual sin relleno (archivos, versiones reales, salidas del Quality Gate, higiene y oráculos).
- **Restricción absoluta**: prohibido ejecutar comandos Git en todo el flujo.
