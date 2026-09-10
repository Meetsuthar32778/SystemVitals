# SystemVitals

SystemVitals is a diagnostic and recommendation engine for PC hardware. It provides two main workflows:

- Local scanner (existing owner): reads a machine and produces compatibility-aware diagnostics and upgrade recommendations.
- Web wizard (new builder): a guided, budget-aware wizard that assembles a complete, compatible parts list.

Key features

- Automatic hardware detection and health checks (CPU, GPU, RAM, motherboard, storage, basic PSU detection)
- Compatibility validation against a central parts database
- Ranked upgrade recommendations by primary use case (gaming, rendering, development, general use)
- Exportable build lists and shop-ready summaries

Repository layout

- backend/ — Node.js + Express API, Prisma adapter, and compatibility engine
- frontend/ — Vite + React + TypeScript web UI
- project_description.md — product concept, goals and design notes

Quick start (development)

Prerequisites

- Node.js (recommended >= 18)
- npm (or pnpm/yarn)

Clone the repo

```bash
git clone https://github.com/Meetsuthar32778/SystemVitals.git
cd SystemVitals
```

Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (do NOT commit it). Required variables used by the code:

```
PORT=5000
DATABASE_URL=postgresql://<user>:<pass>@<host>:5432/<db>
SUPABASE_URL=https://<your-supabase>.supabase.co
SUPABASE_SERVICE_KEY=<service-role-key>
SUPABASE_JWT_SECRET=<supabase-jwt-secret>
```

Start the backend (run from backend/):

```bash
# simple:
node server.js
# or use nodemon if installed:
npx nodemon server.js
```

Notes on backend functionality

- Authentication: routes use Supabase-issued JWTs (ES256) validated against the project's JWKS endpoint.
- Data access: Prisma is configured with the @prisma/adapter-pg adapter and reads DATABASE_URL.
- Implemented account routes (protected by JWT):
  - `GET /` — health check (JSON {"message":"API is working"})
  - `GET /account/me` — returns basic user profile (id, email, displayName, plan)
  - `PATCH /account/me` — update displayName (validated)
  - `GET /account/scans` — list scans for the authenticated user
  - `GET /account/plan` — subscription / plan summary

Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open the Vite dev server (typically at `http://localhost:5173`) and configure the frontend to point to the backend API (environment config in frontend/).

Development notes

- The backend depends on Supabase for auth and stores data via Prisma connected to the DATABASE_URL.
- Do not commit any secrets (service keys, DB URLs, JWT secrets) to the repository.
- The compatibility engine and parts database remain the core product; see project_description.md for design and tradeoffs.

Contributing

Contributions and issues are welcome. Open issues for design discussion and submit PRs with clear descriptions and test steps.

License

No LICENSE file is included. Add an appropriate license if you intend to publish or share this project.
