# Simple Library Management (GraphQL)

Lightweight library management API built with TypeScript, Apollo GraphQL server, and SQLite.

## Features

- GraphQL API using `apollo-server`.
- JWT authentication.
- SQLite database with seeders (admin seeder included).
- Clean architecture: application usecases, domain entities, and infrastructure implementations.

## Tech stack

- Node.js + TypeScript
- Apollo Server (GraphQL)
- SQLite (via local database file)

## Repository structure (high level)

- `src/` — application source
  - `interface/graphql/` — `typeDefs`, `resolvers`, auth helpers
  - `application/` — DTOs and usecases (book, member)
  - `domain/` — entities and repository interfaces
  - `infrastructure/` — database, auth, and repository implementations
  - `server.ts` — application entry point

## Prerequisites

- Node.js 16+ (recommended)
- npm or yarn

## Setup

1. Install dependencies

```bash
npm install
# or
yarn install
```

2. Create environment variables (example `.env`):

```
JWT_SECRET=your_jwt_secret
PORT=4000
```

3. Run seeder (the server also calls seed on startup): the project includes a simple admin seeder at `.github/seeders/Admin` implemented under `src/infrastructure/database/seeders/Admin`.

## Run (development)

```bash
npm run dev
# or
yarn dev
```

The server entry is `src/server.ts`. It starts Apollo Server on `PORT` (default `4000`).

## Build & Run (production)

```bash
npm run build
npm start
```

## SonarLint / Quality

Project provides a short SonarLint guide: [.github/sonarlint.md](.github/sonarlint.md)

Recommended: run SonarLint locally in VS Code before opening PRs.

## Contributing

- Follow existing code patterns under `src/`.
- Run linters and SonarLint locally before submitting PRs.

## Next steps (suggested)

- Add `.vscode/settings.json` with SonarLint settings (I can add this for you).
- Add a CI job to run tests and SonarQube analysis.

---
If you want, I can also add a small `Makefile` or npm scripts to simplify running seeders and server startup.
