# Helpdesk Angular

An Angular 22 learning project and a foundation for future helpdesk applications. Source code, documentation, routes, and application interface text use English. A separate Brazilian Portuguese copy of the standalone prototype is also available.

## Requirements

- Node.js 24 and npm.
- A running Helpdesk backend for real authentication. The default local API address is `http://localhost:4321`, without an `/api` prefix.

## Local configuration

Copy `.env.example` to `.env` and set the API address:

```dotenv
API_URL=http://localhost:4321
```

Start the application:

```bash
npm install
npm start
```

Open `http://localhost:4200/login`.

The `prestart`, `prebuild`, and `prewatch` scripts run `scripts/generate-env.mjs`. The script reads `API_URL` from the process environment or `.env` and generates `src/environments/environment.generated.ts`. A process variable takes precedence over `.env`. Restart the development command after changing the value.

This is **build-time configuration**: the generated API URL is included in the frontend bundle. A deployed URL change requires another build. The `.env` and generated file are ignored by Git; `.env.example` documents the required variable. Frontend configuration is public, so it must not contain backend secrets.

Use npm scripts so configuration is generated before Angular starts. When running Angular CLI directly, first run `npm run env:generate`.

The backend must allow the frontend origin through credentialed CORS. Authentication uses HttpOnly cookies and `withCredentials: true`; tokens are not stored in localStorage.

## Current implementation

- Lazy-loaded `/login` route and an English login page based on the standalone prototype.
- Tailwind CSS v4 theme, responsive layout, and a password visibility toggle.
- Reactive Forms validation and protection against duplicate submissions.
- Authentication service with login and session-validation requests.
- Reusable SweetAlert2 error notifications using backend messages, configurable titles, and fallback text.

Successful-login navigation, shared session state, route guards, logout, and coordinated refresh remain to be implemented. See the [Angular roadmap](docs/angular-roadmap.md).

## Build and development commands

```bash
npm start
npm run build
npm run watch
npm test
```

Production builds are written to `dist/helpdesk-angular/browser`. Unit tests use Vitest through Angular CLI. No application test files are currently defined; add meaningful tests as the implementation grows. End-to-end tooling is not configured.

Generate Angular components with:

```bash
npx ng generate component features/example/pages/example
```

## Documentation and prototype

- [Documentation overview](docs/README.md)
- [Visual design and screen behavior](docs/design.md)
- [Current backend API contract](docs/api.md)
- [Planned API evolution](docs/api-evolution.md)
- [Angular learning roadmap](docs/angular-roadmap.md)
- [Standalone prototype](docs/prototype/index.html)
- [Standalone prototype in Brazilian Portuguese](docs/prototype-pt-br/index.html)

The prototype uses fictional in-memory data and does not call the API. Open its HTML directly, or serve it from the project root:

```bash
python3 -m http.server 8080 --directory docs/prototype
```

Visit `http://localhost:8080`. Optional Google Maps embedding requires a browser API key configured in `docs/prototype/config.js`.
