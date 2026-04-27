# React + Node/Express Boilerplate

A starter template for building full-stack apps with a React/TypeScript frontend and a Node/Express backend. Runs as a single container in production — Express serves both the API and the built frontend.

## Stack

- **Frontend:** React 19, TypeScript 5.8, Vite 8, Tailwind CSS 4
- **Backend:** Node 22, Express 5, TypeScript 5.8, Zod 4
- **Other:** dotenv 17, cors, concurrently, Docker

## Local Development

Install everything and start both servers:

```bash
npm run setup-and-start
```

Or step by step:

```bash
npm run install:all
npm run build:all
npm run start
```

Frontend runs on `http://localhost:5173`, backend on `http://localhost:8000`.

## Docker

Build and run as a single container:

```bash
docker build -t react-node-app .
docker run -p 8080:8080 react-node-app
```

App will be at `http://localhost:8080`, API requests at `/api`.

## Deploy to Fly.io

```bash
brew install flyctl
fly auth login
fly launch   # first time
fly deploy   # subsequent deploys
```

## Environment Variables

Copy the sample file and fill it in:

```bash
cp frontend/.env.sample frontend/.env
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend URL (`http://localhost:8000` locally, `/api` in prod) |
| `VITE_AUTH_DOMAIN` | Auth provider domain |
| `VITE_AUTH_CLIENT_ID` | Auth provider client ID |
| `PORT` | Port the backend listens on (default 8000 locally, 8080 in Docker) |

## Scripts

| Command | What it does |
|---|---|
| `npm run start` | Start frontend + backend together |
| `npm run start:frontend` | Frontend only |
| `npm run start:backend` | Backend only |
| `npm run build:all` | Build both |
| `npm run install` | Install dependencies |
