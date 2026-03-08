# JavaFi

JavaFi is a crowdsourced coffee shop WiFi speed app for remote workers. The MVP focuses on practical speed data, fast browsing, and anonymous report submission.

## Phase 1 Status

Phase 1 establishes product scope, repo architecture, and the monorepo structure. Backend routes, Prisma models, and frontend pages will be implemented in later phases.

## MVP Scope

### In scope

- Browse coffee shops in a list view
- View a coffee shop detail page
- Show average download, upload, and ping metrics
- Show report count and most recent report time
- Submit anonymous speed reports
- Attach an optional short note to a report
- Sort shops by fastest average download speed
- Seed realistic coffee shop and report data
- Support city/state metadata for U.S.-wide expansion

### Out of scope

- Authentication or user profiles
- Maps or geolocation
- Photo galleries, business hours, or menus
- Admin moderation UI
- In-app speed tests
- Third-party business data sync
- Advanced trust or reputation systems

## Product Defaults

- Anonymous report submission
- Notes are optional and capped at 280 characters
- Coffee shops are seeded manually in the MVP
- Freshness is based on the most recent report timestamp
- Default ranking is based on average download speed

## Architecture

JavaFi uses an `npm` workspace monorepo:

- `apps/api`: Express + Prisma backend
- `apps/web`: React + Vite + Tailwind frontend
- `packages/shared`: shared TypeScript contracts

### Backend design

- Routes parse HTTP requests
- Controllers coordinate request/response flow
- Services hold business logic
- Repositories isolate Prisma queries
- Zod validates request payloads

### Frontend design

- React Router for page routing
- React Query for server state
- Plain React state for forms
- Feature-by-page layout for the MVP

## Data Model

### CoffeeShop

- `id`
- `name`
- `slug`
- `address`
- `city`
- `state`
- `postalCode`
- `latitude` nullable
- `longitude` nullable
- `createdAt`
- `updatedAt`

### SpeedReport

- `id`
- `coffeeShopId`
- `downloadMbps`
- `uploadMbps`
- `pingMs`
- `note` nullable
- `createdAt`

Aggregates are computed from raw reports in the service layer. The MVP will not use a separate aggregate table.

## Planned API Contracts

### Endpoints

- `GET /health`
- `GET /api/shops`
- `GET /api/shops/:slug`
- `POST /api/shops/:slug/reports`

### `GET /api/shops`

Query params:

- `sort`: `fastest` | `recent`
- `city`: optional string
- `state`: optional string
- `limit`: optional number
- `page`: optional number

Response includes:

- shop identity and location fields
- aggregate averages
- report count
- last reported timestamp
- freshness label

### `GET /api/shops/:slug`

Response includes:

- full shop info
- aggregate stats
- latest reports
- recent notes

### `POST /api/shops/:slug/reports`

Request body:

- `downloadMbps: number`
- `uploadMbps: number`
- `pingMs: number`
- `note?: string`

Validation rules:

- numeric values must be positive
- note is trimmed
- note max length is 280

## Ranking and Freshness Defaults

### Ranking

- default sort is `fastest`
- primary order is descending average download speed
- tie-breakers:
  - higher average upload speed
  - lower average ping
  - more recent report timestamp

### Freshness labels

- `fresh`: last report within 3 days
- `recent`: last report within 14 days
- `stale`: older than 14 days or no reports

## Repository Structure

```text
javafi/
  package.json
  tsconfig.base.json
  .gitignore
  README.md
  apps/
    api/
      package.json
      tsconfig.json
      README.md
      prisma/
      src/
    web/
      package.json
      tsconfig.json
      README.md
      src/
  packages/
    shared/
      package.json
      tsconfig.json
      README.md
      src/
```

## Delivery Phases

### Phase 1

- lock MVP scope
- lock architecture
- lock folder structure
- define API contracts at a planning level

### Phase 2

- scaffold the API app
- add Prisma schema and seed data
- implement shop and report endpoints

### Phase 3

- scaffold the web app
- build the home, list, detail, and submit pages
- connect the web app to the API

### Phase 4

- add ranking polish
- add freshness labels
- improve UI polish and mobile responsiveness
