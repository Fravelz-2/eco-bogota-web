# auditoria-dx — eco-bogota-web

ESLint, Prettier, scripts y aliases.

## Comandos

```bash
cd web && pnpm lint && pnpm format:check && pnpm typecheck
```

## Archivos clave

- `package.json`
- `eslint.config.mjs`, `prettier.config.mjs`
- `tsconfig.json` — alias `@/*`

## Checklist

- [ ] ¿Lint + format + typecheck en CI?
- [ ] ¿Alias `@/*` usado consistentemente?
- [ ] ¿Scripts `dev`, `build`, `lint`, `typecheck`?
- [ ] ¿Husky? — gap si no hay
- [ ] ¿Reglas en `.cursor/rules/` alineadas con el código?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info.
