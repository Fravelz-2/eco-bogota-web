# EcoBogotá Web

[English version](./README.EN.md)

Sitio público y panel de EcoBogotá: clasificar residuos, ver el mapa y administrar el servicio. Habla con [eco-bogota-api](https://github.com/FraVelz/eco-bogota-api). La app móvil está en [eco-bogota-app](https://github.com/FraVelz/eco-bogota-app). El entorno compartido está en [eco-bogota-meta](https://github.com/FraVelz/eco-bogota-meta).

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | No hay archivo de licencia en el repositorio. |
| Sitio | https://ecobogota.vercel.app |

## Tecnologías

- Next.js, React, TypeScript, Tailwind CSS
- Leaflet
- pnpm

## Estructura base

Esqueleto del repositorio. El contenido interno cambia; estas piezas se mantienen.

```text
src/
  app/          rutas (público, panel, admin)
  components/   interfaz
  lib/          cliente de la API
public/         estáticos
docs/           notas del producto
```

## Puesta en marcha

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

La URL de la API va en el entorno (`NEXT_PUBLIC_API_URL`).
