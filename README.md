# shathwik — Portfolio (shathwik.fyi)

macOS-desktop-style personal portfolio built with React 19 + Vite 8 + TypeScript.

Live: https://shathwik.fyi (deployed on Oracle `oracle-stock`, served by Caddy from a static `dist/` build).

## Stack

- React 19.3 + Vite 8, strict TypeScript (`tsc --noEmit` in `build`)
- CSS modules per component, macOS-style blur/translucency
- No backend — all content in [`src/content.ts`](src/content.ts)

## Develop

```bash
npm install
npm run dev        # http://localhost:8080
npm run typecheck
npm run lint
npm run build      # typechecks + outputs dist/
npm run preview
```

Requires a minimum viewport of 1280×600 (see `#error` in `index.html`).

## Deploy (oracle-stock)

Production is a static build served by Caddy on `oracle-stock` (`129.225.78.203`):

```bash
npm run build
rsync -avz --delete dist/ oracle-stock:/srv/shathwik-portfolio/frontend/
# Caddy vhost shathwik.fyi + www.shathwik.fyi -> root /srv/shathwik-portfolio/frontend + try_files
sudo systemctl reload caddy
```

DNS: `shathwik.fyi` + `www.shathwik.fyi` → `A 129.225.78.203`.
