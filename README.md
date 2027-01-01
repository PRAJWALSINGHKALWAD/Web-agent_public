# Vikram Embeddable Chat Widget

Lightweight, Shadow DOM–isolated AI chat widget compiled to a single IIFE bundle (`dist/widget.js`) with a matching source map (`dist/widget.js.map`).

## Source vs. Release Files
- **`src/*.ts`**, `package.json`, `vite.config.ts`, `index.html`: Build-time TypeScript sources and local testbed. **Not** loaded by customer websites.
- **`dist/widget.js` & `dist/widget.js.map`**: Production browser bundle (and optional debug source map) uploaded to the public CDN repo (`Web-agent_public`) under versioned release tags.

## Build
```powershell
npm install
npm run build
```
Outputs `dist/widget.js` and `dist/widget.js.map`.

## CDN Embed & Version Pinning
Always pin an immutable release tag on jsDelivr (avoid `@main`, which caches unpredictably) and always supply `data-api-url` when loading from a CDN:

```html
<script
  src="https://cdn.jsdelivr.net/gh/<owner>/Web-agent_public@v1.1.0/widget.js"
  integrity="sha384-<BASE64_SHA384_HASH>"
  crossorigin="anonymous"
  data-tenant="<workspace-slug>"
  data-tenant-key="<pk_live_key>"
  data-api-url="https://<your-backend-domain>"
  defer
></script>
```

Generate the Subresource Integrity (SRI) hash for a built `dist/widget.js` with Node:
```powershell
node -e "const fs=require('fs'),c=require('crypto');console.log('sha384-'+c.createHash('sha384').update(fs.readFileSync('dist/widget.js')).digest('base64'))"
```

## Customer Content Security Policy (CSP) & CORS
- Ensure the customer's **Allowed Domains** list in the Vikram Dashboard includes their live hostname (`yourdomain.com` or `*.yourdomain.com`).
- If the host site enforces a strict CSP header, allow:
  - `script-src`: `https://cdn.jsdelivr.net`
  - `connect-src`: `https://<your-backend-domain>`
  - `img-src`: `https:` and `data:` (if using a custom uploaded launcher icon)
