# find(x) – Local Service Discovery App

Cross-platform marketplace connecting consumers with local service providers within a 30 km radius.

## Monorepo Layout
```
/workspace
├── backend/           # NestJS API (TypeScript, PostgreSQL + PostGIS, Redis)
├── infra/             # Docker Compose for Postgres (PostGIS) and Redis
└── mobile/            # Flutter client (Android/iOS)
```

## Prerequisites
- Node.js 20+
- npm 10+
- Flutter 3.22+
- Docker (to run Postgres + PostGIS + Redis locally)

## Quick Start

### 1) Start Infra (DB + Cache)
If you have Docker installed:
```bash
docker compose -f infra/docker-compose.yml up -d
```
This launches:
- Postgres + PostGIS at localhost:5432 (db: findx / user: findx / pass: findx)
- Redis at localhost:6379

### 2) Backend API
```bash
cd backend
cp .env.example .env   # adjust if needed
npm install
npm run start:dev
```
- Runs on `http://localhost:3001`
- Auto-synchronizes database schema (dev only)
- Key endpoints:
  - `POST /auth/register` — register with name, email, password
  - `POST /auth/login` — obtain JWT
  - `GET /search?lat&lng&radiusKm=30` — find providers within radius (PostGIS)
  - `POST /providers` — create provider with optional lat/lng (geolocation)
  - `GET /providers/:id/services` / `POST /providers/:id/services` — manage services
  - `GET/PUT /providers/:id/availability` — manage availability slots
  - `POST /bookings` — create booking; `POST /bookings/:id/(accept|start|complete|cancel)` — transitions
  - `POST /payments/:id/intent` — create Stripe PaymentIntent (manual capture)
  - `POST /payments/:id/capture` — capture funds; `POST /payments/:id/refund` — refund

Notes:
- Set `STRIPE_SECRET_KEY` in `backend/.env` to enable payments endpoints.
- WebSocket chat is available via Socket.IO gateway (room per `bookingId`).

### 3) Mobile App (Flutter)
```bash
cd mobile
flutter create .        # generates platform folders (first time only)
flutter pub get
flutter run             # choose emulator or device
```
- Default backend base URL: `http://localhost:3001`
- Screens: Login, Home, Search, Provider Detail (book), Bookings (placeholder)

## Seeding Basic Data
With the backend running, you can create a quick provider for testing:
1) Register + login to obtain a token
```bash
curl -s -X POST http://localhost:3001/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}'
```
2) Create provider (optionally add coordinates)
```bash
curl -s -X POST http://localhost:3001/providers \
  -H 'Content-Type: application/json' \
  -d '{"userId":"<YOUR_USER_ID>","bio":"Handyman","coverageRadiusKm":10,"lat":37.7749,"lng":-122.4194}'
```
3) Add a service
```bash
curl -s -X POST http://localhost:3001/providers/<PROVIDER_ID>/services \
  -H 'Content-Type: application/json' \
  -d '{"providerId":"<PROVIDER_ID>","category":"plumbing","title":"Pipe fix","basePriceCents":5000}'
```
4) Search nearby providers
```bash
curl -s 'http://localhost:3001/search?lat=37.7749&lng=-122.4194&radiusKm=30'
```

## Configuration
- `backend/.env` controls DB, Redis, JWT, and Stripe
- Default DB matches `infra/docker-compose.yml`

Example `backend/.env`:
```
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=findx
DB_PASS=findx
DB_NAME=findx
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev_jwt_secret_change_me
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

## Development Notes
- TypeORM `synchronize: true` is enabled in dev for speed; use migrations in prod.
- PostGIS is required for geospatial queries (ST_DWithin/ST_Distance).
- Chat uses Socket.IO with rooms keyed as `booking:<bookingId>`.

## Troubleshooting
- Docker not installed: install Postgres 16 + PostGIS and Redis locally and update `backend/.env` accordingly.
- Stripe errors: ensure `STRIPE_SECRET_KEY` is set and valid.
- Mobile cannot reach backend: use your machine’s LAN IP instead of `localhost` when running on a real device (e.g., `http://192.168.x.x:3001`).

## Roadmap (MVP)
- Provider KYC and payouts (Stripe Connect)
- Reviews UI and moderation tools
- Push notifications (FCM/APNs)
- Admin dashboard