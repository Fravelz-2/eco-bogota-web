# auditoria-accesibilidad — eco-bogota-web

Contraste, teclado, lectores de pantalla y ARIA.

## Archivos clave

- `src/components/layout/PublicHeader.tsx`
- `src/components/auth/LoginForm.tsx`, `RegisterForm.tsx`
- `src/components/map/MapPageClient.tsx`
- `src/app/layout.tsx` — lang, landmarks

## Checklist

- [ ] ¿`<html lang="es">`?
- [ ] ¿Contraste texto/fondo WCAG AA?
- [ ] ¿Navegación por teclado en menú y formularios?
- [ ] ¿Labels en inputs (`htmlFor` / `aria-label`)?
- [ ] ¿Botones icon-only con `aria-label`?
- [ ] ¿Headings jerárquicos (h1 único por página)?
- [ ] ¿Mapa: alternativa textual o instrucciones para screen readers?
- [ ] ¿Focus visible en elementos interactivos?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info.
