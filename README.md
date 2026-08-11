# SystemVitals

SystemVitals is a diagnostic and recommendation engine for PC hardware. It uses a shared compatibility engine and parts database to support two complementary workflows:

- Local agent (Existing owner): a lightweight local scanner reads an existing machine and produces compatibility-aware diagnostics and upgrade recommendations.
- Web wizard (New builder): a guided, budget-aware wizard that generates a complete, compatible parts list for new builds.

Key features

- Automatic hardware detection and health checks (CPU, GPU, RAM, motherboard, storage, basic PSU detection)
- Compatibility validation against a central parts database
- Ranked upgrade recommendations targeted to the user's primary use case (gaming, rendering, development, general use)
- Exportable build lists and shop-ready summaries

Repository layout

- [backend](/home/dcsrt/Documents/DevOps/SystemVitals/backend) — Node.js / Express API and compatibility engine
- [frontend](/home/dcsrt/Documents/DevOps/SystemVitals/frontend) — Vite + React + TypeScript web UI
- [project_description.md](/home/dcsrt/Documents/DevOps/SystemVitals/project_description.md) — product concept, goals and design notes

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

Create a `.env` file in the `backend/` directory (do NOT commit it). At minimum set:

```
PORT=3000
SUPABASE_URL=<your-supabase-url>
SUPABASE_SERVICE_KEY=<your-supabase-service-key>
```

Start the backend in development mode:

```bash
npm run dev
```

Useful backend endpoints

- `GET /` — health check (returns `{"message":"API is working"}`)
- `GET /user` — reads the `users` table from Supabase and returns the rows

Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open the Vite dev server (typically at `http://localhost:5173`) and point the UI to the backend API (configure the frontend environment if necessary).

Development notes

- The backend uses Supabase; credentials are read from environment variables (`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`).
- The compatibility engine and parts database are the core of the product — see [project_description.md] for the product vision and design tradeoffs.

Contributing

Contributions and issues are welcome. Open issues for design discussion and submit PRs with clear descriptions of the changes.

License

No license file is included in the repository. Add an appropriate LICENSE file if you intend to publish or share this project.
