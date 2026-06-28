# MERN Task Tracker

Full-stack task tracker built with React, Node.js, Express, and MongoDB.

## Features

- Create, view, update, and delete tasks
- Frontend and backend validation
- REST API with MongoDB persistence
- Filtering, sorting, search, summary counts, and status quick updates
- Responsive React UI with dynamic updates after API actions

## Local Setup

Backend:

```bash
cd Backend
pnpm install
cp .env.example .env
pnpm dev
```

Frontend:

```bash
cd Frontend
pnpm install
cp .env.example .env
pnpm dev
```

Set `MONGODB_URI` in `Backend/.env` and `VITE_API_URL` in `Frontend/.env`.

## Deployment

Deploy the backend on Render/Railway with `pnpm start`, then deploy the frontend on Vercel/Netlify with `VITE_API_URL` pointing to the public backend URL.
