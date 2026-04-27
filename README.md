# React + Node/Express Boilerplate

A starter template for building full-stack apps with a React/TypeScript frontend and a Node/Express backend.

## Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** Node, Express, TypeScript, Zod
- **Other:** dotenv, cors, concurrently

## Getting Started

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

## Environment Variables

Copy the sample files and fill them in:

```bash
cp frontend/.env.sample frontend/.env
```


 `VITE_API_URL`  Backend URL the frontend talks to
 `VITE_AUTH_DOMAIN` Auth provider domain
 `VITE_AUTH_CLIENT_ID` Auth provider client ID
 `PORT` Port the backend listens on

## Scripts

 `npm run start`  Start frontend + backend together 
 `npm run start:frontend`  Frontend only 
 `npm run start:backend`  Backend only 
 `npm run build:all`  Build both 
 `npm run install:all`  Install all dependencies 
