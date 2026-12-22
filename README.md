# ES Dashboard

Tree valuation dashboard for Berlin's Mierendorff Island. It compares the
ecosystem service value of four tree canopy scenarios, in German and English.

## Setup

You need Node 20 or 22, Yarn 1 and a Mapbox public access token.

```bash
cp .env.example .env
```

Add the token to `.env` as `VITE_MAPBOX_TOKEN`, then:

```bash
yarn install
```

```bash
yarn dev
```

`yarn build` writes the site to `dist`. `yarn lint` runs ESLint and `yarn test`
checks the dataset and translations.

## Changing content

- `src/data/scenarios.js` holds every figure once, for both languages.
- `src/locales/de.json` and `src/locales/en.json` hold all text.
- `src/data/*.geojson` holds the map data. The build serves these files, so a
  change goes live with the next deploy.

Add `?lang=en` or `?lang=de` to the URL to link to one language.
