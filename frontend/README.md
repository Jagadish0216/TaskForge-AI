# TaskForge AI — Frontend

React 19 + Vite 8 single-page app (Tailwind CSS 4, React Router 7, dnd-kit, Recharts).
Routes are code-split with `React.lazy`; only the landing page ships in the initial chunk.

## Run locally

Requires Node 20.19+ (Vite 8).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run lint       # oxlint
```

## Configuration

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Backend API base, e.g. `http://localhost:8080/api/v1` |

See the [root README](../README.md) for architecture, demo accounts and deployment.
