# EcoBogotá Web

[Versión en español](./README.md)

Public site and admin for EcoBogotá: waste classification, map, and service administration. It talks to [eco-bogota-api](https://github.com/FraVelz/eco-bogota-api). The mobile app is [eco-bogota-app](https://github.com/FraVelz/eco-bogota-app). Shared workspace setup is [eco-bogota-meta](https://github.com/FraVelz/eco-bogota-meta).

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | This repository does not include a license file. |
| Sitio | https://ecobogota.vercel.app |

## Stack

- Next.js, React, TypeScript, Tailwind CSS
- Leaflet
- pnpm

## Base layout

Repository skeleton. Inner files change; these pieces stay.

```text
src/
  app/          routes (public, panel, admin)
  components/   UI
  lib/          API client
public/         static files
docs/           product notes
```

## Run

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

The API URL comes from the environment (`NEXT_PUBLIC_API_URL`).
