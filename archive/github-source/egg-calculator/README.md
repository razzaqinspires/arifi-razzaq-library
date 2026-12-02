# Whiskay Egg Calculator

A standalone, mobile-first Indonesian rupiah calculator for small retail transactions. It calculates whole eggs, total cost, change, and the shortfall for one additional egg. It is designed to run as a separate service from the WhiskayBot WhatsApp process.

## Features

- Professional responsive UI with dark forest-green styling.
- Buyer cash and per-egg price inputs, common price presets, and immediate validation.
- Whole-unit floor calculation using integer rupiah values.
- Total, change, remaining cash, and additional-egg shortfall.
- Copy/share transaction summary and a five-item local browser history.
- Stateless JSON API, health endpoint, security headers, bounded request body, and graceful shutdown.
- No production dependencies, database, analytics, account, or server-side transaction history.
- Node.js built-in test suite and GitHub Actions smoke checks.

## Requirements

- Node.js 20 or newer.
- HTTPS reverse proxy for public production access.

## Start locally

```bash
cp .env.example .env
npm test
npm run check
npm start
```

Open <http://localhost:8788>. Environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `HOST` | `0.0.0.0` | Interface to bind |
| `PORT` | `8788` | HTTP port behind a reverse proxy |

## API

- `GET /healthz` — health and uptime.
- `GET /api/health` — health alias.
- `GET /api/info` — service metadata.
- `POST /api/calculate` — calculate a transaction.

```bash
curl -sS http://localhost:8788/api/calculate \
  -H 'content-type: application/json' \
  -d '{"money":10000,"price":1700}'
```

The example yields 5 eggs, total Rp8.500, and change Rp1.500. The API accepts safe integer rupiah amounts. `money` and `price` must be greater than zero. Optional `quantity` requests a specific affordable number of eggs.

## Production deployment

Deploy this directory as its own service, run `npm start` under systemd/PM2/Docker, and put Nginx/Caddy or a managed HTTPS proxy in front. The app does not terminate TLS itself. Configure a public HTTPS URL in the bot's `.env`:

```env
EGG_CALCULATOR_URL=https://calculator.your-domain.example/
```

Then restart WhiskayBot and use `.telur`. Integration and serializer details are in the parent repository's `docs/EGG-CALCULATOR.md`.

## Data and privacy

The server is stateless. Up to five recent calculations are saved in browser `localStorage` on that device/profile only. Clear the history in the UI or clear site data in the browser to remove it. No login or database is used.

## License

MIT. See [`LICENSE`](LICENSE).

### Container deployment

A hardened Docker setup is included (`Dockerfile`, `docker-compose.yml`). It runs as a non-root user, uses a read-only filesystem, drops Linux capabilities, and binds the host port to `127.0.0.1:8788` for a local HTTPS reverse proxy:

```bash
docker compose up -d --build
docker compose ps
curl http://127.0.0.1:8788/healthz
```

For a VPS without Docker, a sample hardened systemd unit is in `deploy/whiskay-egg-calculator.service`. Review and adjust its user and installation path before enabling it.
