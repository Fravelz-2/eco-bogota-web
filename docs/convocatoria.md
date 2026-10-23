# EcoBogotá — Propuesta para convocatoria

## Visión

**Infraestructura digital ambiental para Bogotá** — no solo una app de reciclaje, sino una plataforma que genera datos ambientales para apoyar decisiones de la ciudad, colegios y recicladores de oficio.

## Repositorios

| Repo | Rol |
|------|-----|
| [eco-bogota-web](https://github.com/FraVelz/eco-bogota-web) | Next.js SEO + mapa + reporte + admin (**cliente crítico piloto**) |
| [eco-bogota-api](https://github.com/FraVelz/eco-bogota-api) | NestJS API (**crítico piloto**) |
| [eco-bogota-app](https://github.com/FraVelz/eco-bogota-app) | Flutter — **frozen no-2026** (fuera del path crítico) |

## Impacto medible (piloto)

- Mapa de puntos ecológicos oficiales (+ recicladores verificados cuando aplique)
- Reportes ciudadanos georreferenciados (basureros ilegales, contenedores llenos)
- Moderación: reporte `submitted` no público hasta approve
- Datos útiles para decisiones locales (export / dashboard básico)

**Fuera del pitch hired hasta DoD mapa → reporte → moderación:** challenges / retos / ecoPoints / gamificación (código existe; no se vende como feature actual — ADR 0002).

## Demo hired (10–15 min)

1. Mapa Bogotá → puntos / lista alternativa
2. Enviar reporte con foto + GPS → `submitted`
3. Moderador approve → aparece en mapa
4. Mencionar honestidad: Flutter y challenges pospuestos

## Métricas objetivo (piloto)

- 50+ puntos ecológicos en Bogotá
- 10+ recicladores verificados
- 100+ reportes ciudadanos
- Flujo moderación demostrable end-to-end

## Roadmap

- **Fase 0:** Repos GitHub, CI, `.cursor` ✅
- **Fase 1:** API NestJS + piloto web (mapa / reporte / moderación)
- **Fase 2:** Admin + SEO web
- **Fase 3 (post-DoD):** Modo escolar, open data, gamificación / challenges — solo tras DoD piloto
