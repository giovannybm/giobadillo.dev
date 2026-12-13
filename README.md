# giobadillo.dev

Sitio personal de **Giovanny Alberto Badillo Morales** construido con **Astro**, **Tailwind CSS** y **pnpm**, optimizado para **SEO** y **GEO** (JSON-LD, sitemap y `/llms.txt`).

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Build de producción

```bash
pnpm build
pnpm preview
```

## Despliegue en Cloudflare (Workers / Pages) con pnpm

El repositorio está preparado para desplegarse automáticamente en Cloudflare usando `pnpm`:

- **Build command:** `pnpm build`
- **Output directory (Pages) / Assets directory (Workers):** `dist`
- **Node version:** configurado en `.node-version` (`22`)
- **Package manager:** `pnpm@12.18.0` fijado en `package.json` (`packageManager`)
- **Configuración Workers Static Assets:** [wrangler.jsonc](./wrangler.jsonc)
- **Cabeceras de seguridad y caché:** [public/_headers](./public/_headers)
