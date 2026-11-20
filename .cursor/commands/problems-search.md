# problems-search — eco-bogota-web

Auditoría rápida de **este** repo Next.js (la raíz es el proyecto; no hay carpeta `web/` dentro). **No** commitear ni corregir salvo que el usuario lo pida. Informe en **español**, con ruta y una línea de arreglo por hallazgo.

## Qué correr

Desde la raíz del repo:

```bash
pnpm lint
pnpm typecheck
pnpm test
```

Si lint o tipos fallan, el informe empieza por esos errores. `pnpm test:e2e` solo si el usuario pide el flujo de navegador.

## Qué revisar en el código

| Nivel | Qué buscar |
|---|---|
| **P0** | Secretos en git (`.env`, tokens, claves de Sentry o de la API). `git ls-files \| grep -iE 'secret\|clave\|password\|token\|\.env'` |
| **P1** | `pnpm lint` o `pnpm typecheck` en rojo. `any` en `src/lib/auth` y `src/lib/api`. Datos de mapa o reportes que apunten a una URL muerta |
| **P2** | Componentes o archivos grandes en `src/components/` (landing, map, auth, admin, panel) y en `src/app/`. Imports rotos. Páginas públicas en `src/app/(public)` con enlaces internos que no existen |
| **P3** | Formato (`pnpm format:check`), nombres inconsistentes, comentarios que solo repiten el código |

## Informe

Agrupa P0 → P3. Si un nivel está limpio, dilo en una línea. No redirijas a otro comando: este es el diagnóstico.
