# auditoria-arquitectura — eco-bogota-web

Separación App Router, componentes, lib y cliente API.

## Comandos

```bash
cd web && find src -type f -name '*.tsx' -o -name '*.ts' | head -60
```

## Archivos clave

- `src/app/` — route groups `(public)`, `(panel)`, `(admin)`
- `src/components/` — UI por dominio
- `src/lib/api/client.ts`, `src/lib/auth/session.ts`, `src/lib/data/`

## Checklist

- [ ] ¿Páginas en `app/` delgadas; lógica en `lib/` o server actions?
- [ ] ¿Componentes reutilizables sin fetch directo mezclado con presentación?
- [ ] ¿`lib/api/client.ts` centraliza llamadas HTTP?
- [ ] ¿Sin duplicar tipos que deberían venir de la API?
- [ ] ¿Route groups coherentes: público vs panel vs admin?
- [ ] ¿Anti-patrones: `Todo2.tsx`, componentes >400 líneas?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info.
