# Sentry — EcoBogotá Web (E2-2)

## Behavior

- Client: [`src/instrumentation-client.ts`](../../src/instrumentation-client.ts)
- Server: [`src/instrumentation.ts`](../../src/instrumentation.ts)
- **No DSN → no-op**

## Env

```bash
NEXT_PUBLIC_SENTRY_DSN=https://…@….ingest.sentry.io/…
# Optional server-only override:
# SENTRY_DSN=https://…@….ingest.sentry.io/…
```

Vercel → Project → Environment Variables (Production + Preview).

## CSP

`next.config.ts` allows `*.sentry-cdn.com` and `*.ingest.sentry.io` (incl. us/de).

## Sample rates

| Signal | Rate |
|--------|------|
| `tracesSampleRate` | `0.05` |
| Session replay | `0` |

## Verify

1. Set DSN in Vercel; redeploy.
2. Browser console: `throw new Error("sentry-smoke-eco-web")`.
3. Confirm event in Sentry Issues.
