# Hono Cloudflare API

A Hono REST API that runs on Cloudflare Workers and uses PostgreSQL through Drizzle ORM.

```bash
git clone https://github.com/eleven1011/test.git
cd test
```

## Features

- Hono application built for Cloudflare Workers
- PostgreSQL database access with Drizzle ORM
- Zod request validation
- Company and user API routes
- Request logging middleware
- TypeScript configuration

## Prerequisites

- Node.js and npm
- A PostgreSQL database
- The `cf` CLI dependencies installed with the project

## Installation

```bash
npm install
```

Create a local environment file in the project root:

```text
.env
```

Set the PostgreSQL connection string:

```text
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

The database must contain `companies` and `users` tables matching the Drizzle schema in `src/db/schema.ts`.

## Development

Start the Cloudflare development environment:

```bash
npm run dev
```

The API is available locally through the `cf` CLI. Open `/` for route information or `/health` for a health check.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API route information |
| `GET` | `/health` | Health check |
| `POST` | `/users` | Create a user |
| `GET` | `/users` | List users |
| `GET` | `/users/:id` | Get a user by ID |
| `POST` | `/companies` | Create a company |
| `GET` | `/companies` | List companies |
| `GET` | `/companies/:id` | Get a company by ID |

### Create a company

```bash
curl -X POST http://localhost:8787/companies ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Example Ltd\",\"address\":\"1 Example Street\"}"
```

### Create a user

```bash
curl -X POST http://localhost:8787/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Alex\",\"email\":\"alex@example.com\",\"companyId\":\"00000000-0000-4000-8000-000000000000\"}"
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Cloudflare development environment |
| `npm run build` | Build the Worker |
| `npm run typecheck` | Generate Cloudflare Worker types and run TypeScript |
| `npm run deploy` | Deploy the Worker with `cf` |

## Cloudflare Configuration

Worker settings and bindings are declared in `cloudflare.config.ts`. The project currently has no configured KV, D1, R2, text, or secret bindings.

After adding bindings to `cloudflare.config.ts`, run:

```bash
npm run typecheck
```

This generates the environment types used by the application.

## Project Structure

```text
.
├── src/
│   ├── db/
│   │   ├── index.ts       # PostgreSQL and Drizzle setup
│   │   └── schema.ts      # User and company tables
│   ├── routes/
│   │   ├── company.ts     # Company endpoints
│   │   └── user.ts        # User endpoints
│   └── index.ts           # Hono app and route registration
├── cloudflare.config.ts   # Cloudflare Worker configuration
├── package.json
├── tsconfig.json
└── vite.config.ts
```
