# Glascontainer Magdeburg

Karte und Liste der Glascontainer in Magdeburg, ein Projekt von [Code for Magdeburg](https://github.com/code-for-magdeburg).

Gebaut mit [Angular](https://angular.dev) 22, Angular Material und [Leaflet](https://leafletjs.com).
Alle Seiten werden beim Build vorgerendert (statische Ausgabe, kein Server nötig) und als statische Assets
über Cloudflare Workers ausgeliefert.

## Voraussetzungen

Node.js 24 (siehe `.nvmrc`, mindestens 24.15).

```bash
npm ci
```

## Entwicklung

```bash
npm start            # Dev-Server auf http://localhost:4200/
npm test             # Unit-Tests (Vitest)
npm run build        # Produktionsbuild + Prerendering nach dist/glascontainer-magdeburg/browser
```

## Daten

- `public/container.geojson`: Standorte der Container (Karte)
- `src/app/shared/containers.ts`: Containerliste (Liste)

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) baut bei jedem Push auf `develop` oder `prod` und
veröffentlicht mit Wrangler (`wrangler.toml`):

| Branch    | Worker    |
| --------- | --------- |
| `prod`    | `prod`    |
| `develop` | `develop` |

Benötigte Repository-Secrets: `API_KEY` (Cloudflare Global API Key) und `EMAIL`.
