<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">EcoBogotá Web</h1>

<p align="center">
  <img src="public/og-image.png" alt="EcoBogotá presentation image" width="100%">
</p>

<p align="center">Map and admin for the pilot. It only makes sense with the API.</p>

Site deployed at [ecobogota.vercel.app](https://ecobogota.vercel.app), with CI and tests. The repo itself marks it as a closed pilot.

<p align="center">
  <a href="https://github.com/FraVelz/eco-bogota-web/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/eco-bogota-web/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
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

## ✨ Features

- Public map and admin.
- CI in `ci.yml`, `pnpm test`, and browser tests.
- Closed pilot. The other half is eco-bogota-api.

> [!NOTE]
> The map needs the API. Opening only this repo does not show the whole pilot.

## 🛠️ Tech stack

- **Next.js and React** — site and admin.
- **Leaflet** — the map. It has no icon in the grid.
- **pnpm** — repo scripts.

## 🚀 Quick start

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!IMPORTANT]
> Copy `.env.example` to `.env.local`. Without that API URL the map has no data.

## 📖 Usage

`pnpm test` runs the unit tests. `pnpm test:e2e` needs the Playwright browser.

> [!TIP]
> Show it next to eco-bogota-api. Alone it looks like a loose map.

## 🤝 Contributing

> [!CAUTION]
> The pilot is closed. Polishing the site does not turn it into a service you invite people to use.

Repository by [FraVelz](https://github.com/FraVelz).

> [!WARNING]
> Do not commit `.env.local`.

## 📄 License

This repository does not include a license file.
