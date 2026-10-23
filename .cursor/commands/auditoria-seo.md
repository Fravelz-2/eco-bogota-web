# auditoria-seo — eco-bogota-web

Metadata, sitemap, robots, Open Graph y URLs (relevante también para productos tipo IcfesMaster).

## Comandos

```bash
cd web && ls src/app/sitemap.ts src/app/robots.ts 2>/dev/null; grep -r "metadata\|generateMetadata" src/app --include='*.tsx' | head -20
```

## Archivos clave

- `src/app/layout.tsx`
- `src/app/sitemap.ts`, `src/app/robots.ts`
- `src/app/(public)/material/[slug]/page.tsx`
- `src/app/(public)/reciclaje/[material]/bogota/page.tsx`
- `src/app/(public)/puntos/[slug]/page.tsx`
- `src/app/(public)/aprender/[slug]/page.tsx`

## Checklist

- [ ] ¿`title` y `description` por página (metadata API)?
- [ ] ¿`generateMetadata` en rutas dinámicas?
- [ ] ¿Sitemap incluye URLs públicas importantes?
- [ ] ¿robots.txt correcto (no bloquear landing)?
- [ ] ¿Open Graph / Twitter cards?
- [ ] ¿Canonical URLs?
- [ ] ¿Un h1 descriptivo por página SEO?
- [ ] ¿URLs legibles (`/reciclaje/plastico/bogota`)?
- [ ] ¿Schema.org JSON-LD donde aporte (Organization, Article)?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info.
