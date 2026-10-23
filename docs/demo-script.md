# Demo script — EcoBogotá hired (10–15 min)

**Scope del pitch:** web + API. Flujo crítico = **mapa → reporte → moderación**.

**Fuera del pitch (hasta DoD map-report-moderate):** Flutter como cliente crítico, challenges / retos / ecoPoints / gamificación (código conservado; ver ADR 0002 en meta). Redis/S3 no se venden (D6).

## Pre-requisitos

```bash
# Terminal 1 — API
cd eco-bogota-api && docker compose up -d
cp .env.example .env && pnpm install && pnpm exec prisma generate
pnpm exec prisma db push && pnpm run db:seed && pnpm run start:dev

# Terminal 2 — Web
cd eco-bogota-web && pnpm dev
```

Admin / moderador (seed): `admin@ecobogota.gov.co` / `admin123`

## Flujo demo hired

1. **Mapa** — `http://localhost:3000/mapa` — puntos ecológicos (bbox / cluster si aplica) + lista alternativa
2. **Reporte** — enviar reporte con foto + geo → estado `submitted` (aún no público en mapa)
3. **Moderación** — `http://localhost:3000/admin` — approve/reject; tras approve el reporte aparece en mapa
4. **Honestidad** — mencionar ADR Flutter frozen + challenges fuera del pitch hasta DoD piloto

## Narrativa (frase hired)

> Arquitectura multi-cliente y gamificación se pospusieron; el piloto web demuestra el dominio cívico con mapa, reporte y moderación real.
