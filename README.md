# SystemVitals

SystemVitals is a PC hardware diagnostics and upgrade recommendation platform. It is
designed around two workflows:

- **Existing owners:** scan a machine, identify compatibility and health concerns,
  and receive upgrade recommendations.
- **New builders:** assemble a complete, budget-aware parts list while checking
  compatibility between components.

The project currently contains a React web application and an Express API with
Supabase authentication and Prisma/PostgreSQL data access.

## Features

- Supabase sign-up, login, and session management
- Authenticated account dashboard
- Account profile updates
- Scan history for the authenticated user
- Free and shop-owner plan representation
- Prisma data models for users, shops, and scans
- Docker images for the frontend and backend

## Repository layout

```text
.
├── backend/              # Express API, authentication middleware, Prisma client
├── frontend/             # Vite + React + TypeScript web application
├── docker-compose.yaml    # Local container orchestration
├── project_description.md # Product concept and design notes
└── structure.md           # High-level project structure
```

## Prerequisites

- Node.js 22 or later (the Dockerfiles use Node 22)
- npm
- A PostgreSQL database
- A Supabase project for authentication
- Docker and Docker Compose (optional, for containerized development)

## Local development

### 1. Clone the repository

```bash
git clone https://github.com/Meetsuthar32778/SystemVitals.git
cd SystemVitals
```

### 2. Configure the backend

Create `backend/.env` locally. Do not commit this file.

```dotenv
PORT=5000
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>
# Optional: Prisma CLI connection URL when it differs from DATABASE_URL
DIRECT_URL=postgresql://<user>:<password>@<host>:5432/<database>
SUPABASE_URL=https://<project-ref>.supabase.co
```

`SUPABASE_URL` is used by the API to retrieve Supabase's JWT signing keys.
Never put a Supabase service-role key, database password, or other secret in
frontend variables or source control.

Install dependencies and generate the Prisma client:

```bash
cd backend
npm install
npx prisma generate
```

Apply existing migrations to the configured database:

```bash
npx prisma migrate deploy
```

Start the API from the `backend/` directory:

```bash
node server.js
```

For automatic restarts during development:

```bash
npx nodemon server.js
```

The API is available at `http://localhost:5000`.

### 3. Configure the frontend

Create `frontend/.env` locally with the public Supabase settings and the API
base URL:

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<supabase-anon-key>
VITE_API_BASE_URL=http://localhost:5000
```

Install dependencies and start Vite:

```bash
cd ../frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Docker Compose

Docker Compose runs the API on port `5000` and serves the production frontend
through Nginx on port `8080`.

1. Make sure `backend/.env` contains the backend variables described above.
2. Create a root `.env` file for the frontend build arguments:

   ```dotenv
   VITE_SUPABASE_URL=https://<project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<supabase-anon-key>
   VITE_API_BASE_URL=http://localhost:5000
   ```

3. Build and start both services:

   ```bash
   docker compose up --build
   ```

Visit `http://localhost:8080`. Stop the services with:

```bash
docker compose down
```

The Compose configuration does not provision PostgreSQL. `DATABASE_URL` must
point to an existing database reachable by the backend container.

## Available scripts

### Frontend

Run these commands from `frontend/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

### Backend

Run these commands from `backend/`:

| Command | Purpose |
| --- | --- |
| `node server.js` | Start the API |
| `npx nodemon server.js` | Start the API with automatic restarts |
| `npm test` | Run Node's test runner |
| `npx prisma generate` | Generate the Prisma client |
| `npx prisma migrate deploy` | Apply committed migrations |

## API endpoints

The API listens on `PORT` (default `5000`).

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | API health check |
| `GET` | `/account/me` | Bearer JWT | Get the current user's profile and plan |
| `PATCH` | `/account/me` | Bearer JWT | Update `displayName` |
| `GET` | `/account/scans` | Bearer JWT | List the current user's scans |
| `GET` | `/account/plan` | Bearer JWT | Get plan and subscription status |

Protected endpoints expect the Supabase access token:

```http
Authorization: Bearer <supabase-access-token>
```

## Database

The Prisma schema is in `backend/prisma/schema.prisma`. The current models are:

- `User` — Supabase-authenticated user profile
- `Shop` — optional shop-owner subscription information
- `Scan` — scan status and timestamps associated with a user

When changing the schema, create and review a migration during development,
then apply committed migrations with `npx prisma migrate deploy` in deployment
environments.

## Security and configuration

- Keep `backend/.env`, `frontend/.env`, and root `.env` out of commits.
- Only the Supabase anon key belongs in frontend build variables.
- Treat database URLs and server-side Supabase credentials as secrets.
- Use HTTPS and a production API URL when deploying outside local development.
- Do not expose PostgreSQL directly to the public internet unless it is
  protected by the database provider's recommended controls.

## Product direction

The compatibility engine and parts database are the core product. See
[`project_description.md`](./project_description.md) for the product concept,
target users, pricing direction, and open questions.

## Contributing

Issues and pull requests are welcome. For changes, include:

1. A clear description of the behavior being changed.
2. Setup or migration steps, if applicable.
3. Validation steps, such as `npm run lint`, `npm run build`, or `npm test`.

## License

This repository does not currently include a `LICENSE` file. Add an appropriate
license before publishing or redistributing the project.
