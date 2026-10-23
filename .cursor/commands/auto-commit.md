# Autocommit — eco-bogota-web (Next.js)

Usar con **`/auto-commit`** cuando el usuario pida commit explícito. **No push** salvo petición.

## Scopes

`admin`, `landing`, `seo`, `map`, `content`, `reports`, `dashboard`, `auth`, `api-client`, `cursor`, `ci`, `deps`.

## Excluir

`.env.local`, `.next/`

## Commit

```bash
cat > /tmp/commit-msg.txt <<'EOF'
feat(landing): add SEO pages for recycling materials in Bogotá

chore(cursor): add Next.js agent rules and auto-commit command
EOF
git commit -F /tmp/commit-msg.txt
git log -1 --format=%B
```

Mensaje en **inglés**; respuesta al chat en **español**.
