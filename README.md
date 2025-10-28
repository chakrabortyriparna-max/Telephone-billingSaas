# Telephone Billing System (frontend scaffold)

This repository contains a React + TailwindCSS frontend scaffold for a web-based Telephone Billing System.

Quick start:

1. Install dependencies:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

Or start both the frontend and mock server with one command (requires installing root dev deps and server deps):

```powershell
# install frontend deps
npm install
# install server deps
cd server; npm install; cd ..
# then run both
npm run dev:all
```

This runs Vite and the mock Express server concurrently.

Notes:
- Backend endpoints are placeholders in `src/api/api.js`. The app uses localStorage to simulate persistence.
- Login is simulated: use any email and password (password >= 6 chars). Use `admin@example.com` to simulate an admin user.

This scaffold is frontend-only by default. There is no backend included now.

If you later want a mock backend, I can add it back and wire the frontend to it.
