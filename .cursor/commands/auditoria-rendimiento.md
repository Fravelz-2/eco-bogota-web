# auditoria-rendimiento — eco-bogota-web

Bundle, Core Web Vitals, imágenes y mapa Leaflet.

## Comandos

```bash
cd web && pnpm build
```

## Archivos clave

- `next.config.ts`
- `src/components/map/EcoMap.tsx`, `MapPageClient.tsx`
- `src/app/layout.tsx`
- Imágenes en `public/` y componentes landing

## Checklist

- [ ] ¿`next build` sin errores; revisar tamaño de chunks?
- [ ] ¿Mapa Leaflet con dynamic import / SSR deshabilitado donde corresponde?
- [ ] ¿Imágenes optimizadas (`next/image`)?
- [ ] ¿Lazy loading de secciones pesadas?
- [ ] ¿Fuentes sin bloquear render (google fonts / next/font)?
- [ ] ¿Evitar re-renders innecesarios en cliente del mapa?
- [ ] ¿LCP/CLS: hero y layout estables?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info. Sugerir Lighthouse manual si aplica.
