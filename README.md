# n8n PR Review Agent – MERN Demo

A MERN (MongoDB, Express, React, Node) project used to test an AI pull-request review agent built in n8n.
Every PR opened here is picked up by the n8n workflow, which reviews the diff and posts inline comments.

## Project structure

```
client/   React + Vite landing page
server/   Express API + MongoDB (Mongoose)
```

## Run locally

Requires Node 18+ and a running MongoDB.

```bash
# API
cd server
cp .env.example .env
npm install
npm run dev        # http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev        # http://localhost:5173 (proxies /api to the server)
```

## API

| Method | Route                     | Description            |
| ------ | ------------------------- | ---------------------- |
| GET    | `/api/health`             | Health check           |
| POST   | `/api/subscribers`        | Join the waitlist      |
| GET    | `/api/subscribers/count`  | Number of subscribers  |
| POST   | `/api/contact`            | Send a contact message (3/min per IP) |
