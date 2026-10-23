# auditoria-seguridad — eco-bogota-web

Sesión, cookies, XSS, env y cliente API.

## Comandos

```bash
cd web && grep -r "NEXT_PUBLIC\|password\|secret\|token" src --include='*.ts' --include='*.tsx' | head -30
```

## Archivos clave

- `src/lib/auth/session.ts`
- `src/app/actions/auth.ts`
- `src/components/auth/LoginForm.tsx`, `RegisterForm.tsx`
- `src/lib/api/client.ts`
- `.env.example`

## Checklist

- [ ] ¿Tokens/sesión en httpOnly cookies (no localStorage para JWT sensible)?
- [ ] ¿Server Actions validan input?
- [ ] ¿Sin secrets en `NEXT_PUBLIC_*`?
- [ ] ¿Sanitización de HTML user-generated (evitar `dangerouslySetInnerHTML` sin DOMPurify)?
- [ ] ¿CSRF considerado en mutations?
- [ ] ¿API URL desde env, no hardcoded?
- [ ] ¿Headers de seguridad en `next.config.ts` si aplica?

## Informe (chat, español)

Severidad: crítico | alto | medio | bajo | info.
