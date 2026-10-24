<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">EcoBogotá Web</h1>

<p align="center">
  <img src="public/og-image.png" alt="Imagen de presentación de EcoBogotá" width="100%">
</p>

<p align="center">Mapa y admin del piloto. Solo se entiende con la API.</p>

Sitio desplegado en [ecobogota.vercel.app](https://ecobogota.vercel.app), con CI y pruebas. El propio repo lo marca como piloto cerrado.

<p align="center">
  <a href="https://github.com/FraVelz/eco-bogota-web/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/eco-bogota-web/actions/workflows/ci.yml/badge.svg" alt="Estado de CI"></a>
</p>

<p align="center">
  <a href="https://skillicons.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm&theme=dark&perline=6">
      <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm&theme=light&perline=6">
      <img alt="Next.js, React, TypeScript, Tailwind, pnpm" src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm&perline=6">
    </picture>
  </a>
</p>

## ✨ Características

- Mapa público y admin.
- CI en `ci.yml`, `pnpm test` y pruebas de navegador.
- Piloto cerrado. La mitad que falta es eco-bogota-api.

> [!NOTE]
> El mapa pide la API. Abrir solo este repo no muestra el piloto entero.

## 🛠️ Tecnologías

- **Next.js y React** — sitio y admin.
- **Leaflet** — el mapa. No tiene icono en la grilla.
- **pnpm** — scripts del repo.

## 🚀 Inicio rápido

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!IMPORTANT]
> Copia `.env.example` a `.env.local`. Sin esa URL de API el mapa no tiene datos.

## 📖 Uso

`pnpm test` corre las pruebas de unidad. `pnpm test:e2e` pide el navegador de Playwright.

> [!TIP]
> Enséñalo junto a eco-bogota-api. Por separado parece un mapa suelto.

## 🤝 Contribuir

> [!CAUTION]
> El piloto está cerrado. Pulir la web no lo convierte en un servicio al que invitar gente.

Repositorio de [FraVelz](https://github.com/FraVelz).

> [!WARNING]
> No subas `.env.local`.

## 📄 Licencia

Este repositorio no incluye un archivo de licencia.
