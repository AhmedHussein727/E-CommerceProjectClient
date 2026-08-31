# E-Commerce Client

Angular front-end for the [E-Commerce Web API](https://github.com/AhmedHussein727/E-CommerceProjectApi).

## Requirements

- Node.js 14–16 (this app targets Angular 11)
- The API running locally on `https://localhost:7275`

## Getting started

```bash
npm install
npm start
```

The app is served at `http://localhost:4200`.

## Configuration

Environment settings live in `src/environments/`:

| Setting | Purpose |
| --- | --- |
| `apiUrl` | Base address of the API. Development points at `https://localhost:7275/api/`; production uses the relative `api/`, which assumes the API and the client are served from the same origin. Change it to an absolute URL if you deploy them separately. |
| `stripePublishableKey` | Stripe **publishable** key. It is meant to reach the browser, but it must be swapped for a `pk_live_...` key before going live — `environment.prod.ts` still carries the test key. |

## Building

```bash
npm run build -- --prod
```

Output goes to `dist/client`.

## Deploying

Angular resolves `environment.prod.ts` at **build time**, so the API address must
be set before building, not after.

1. Set `apiUrl` in `src/environments/environment.prod.ts` to your deployed API,
   e.g. `https://your-api.onrender.com/api/`.
2. `npm ci && npm run build -- --prod`
3. Publish `dist/client` to any static host (Netlify, Vercel, GitHub Pages).

Add the resulting origin to the API's `Cors__AllowedOrigins__0` variable, or the
browser will block every request.

`src/_redirects` ships with the build so Netlify serves `index.html` for
client-side routes. On other hosts configure the equivalent SPA fallback.

Alternatively, publish `dist/client` into the API's `wwwroot` and let the API
serve both from one origin. In that case leave `apiUrl` as the relative `api/`
and no CORS configuration is needed.

## Notes

- `ssl/server.key` is intentionally not committed. If you enable `ssl` in `angular.json`, generate your own:
  ```bash
  openssl req -x509 -newkey rsa:2048 -nodes -keyout ssl/server.key -out ssl/server.crt -days 365
  ```
- Angular 11 reached end of life in 2022. Upgrading is recommended before any production deployment.
