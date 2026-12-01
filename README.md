# shathwik — Portfolio (shathwik.fyi)

macOS-desktop-style personal portfolio built with React + Vite.

Live: https://shathwik.fyi (deployed on Oracle `oracle-stock`, served by Caddy from a static `dist/` build).

## Stack

- React 19 + Vite 6
- Plain CSS modules per component
- No backend — all content in [`src/config.js`](/Users/shathwik/Downloads/Shathwik-main/src/config.js)

## Develop

```bash
npm install
npm run dev      # http://localhost:8080
npm run lint
npm run build    # outputs dist/
npm run preview
```

Requires a minimum viewport of 1280×600 (see `#error` in [`index.html`](/Users/shathwik/Downloads/Shathwik-main/index.html)).

## Deploy (oracle-stock)

Production is a static build served by Caddy on `oracle-stock` (`129.225.78.203`):

```bash
npm run build
rsync -avz --delete dist/ oracle-stock:/srv/shathwik-portfolio/frontend/
# Caddy vhost shathwik.fyi + www.shathwik.fyi -> root /srv/shathwik-portfolio/frontend + try_files
sudo systemctl reload caddy
```

DNS: `shathwik.fyi` + `www.shathwik.fyi` → `A 129.225.78.203`.
