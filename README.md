# Angular + Authgear Example

This example demonstrates how to integrate [Authgear](https://www.authgear.com/) authentication into an [Angular 22](https://angular.dev) single-page application using the [`@authgear/web`](https://www.npmjs.com/package/@authgear/web) SDK.

Built with standalone components, zoneless change detection, and signals.

## What's inside

- Login and logout via the Authgear hosted UI
- Display the authenticated user's ID (`sub`)
- Open the Authgear user settings page from the app
- Session state tracked reactively with Angular signals, configured once at bootstrap so the SDK is ready before any route renders

## Prerequisites

- An [Authgear](https://portal.authgear.com/) account with a project created (or a self-hosted Authgear instance)
- Node.js `>=22.22.3` or `>=24.15.0` — this repo pins `nodejs 24.16.0` via [`.tool-versions`](.tool-versions)

## Getting Started

### 1. Configure Authgear

In the [Authgear Portal](https://portal.authgear.com/), open your project and create an application:

1. Go to **Applications** → **Add Application**
2. Select **Single Page Application** (a public client using PKCE — no client secret)
3. Under **Authorized Redirect URIs**, add `http://localhost:4000/auth-redirect`
4. Under **Post Logout Redirect URIs**, add `http://localhost:4000/`
5. Note your **Endpoint** and **Client ID**

If your Authgear endpoint is on a different origin, make sure it allows CORS requests from `http://localhost:4000`.

### 2. Set up environment variables

```bash
cp .env.template .env
```

Fill in `.env`:

```bash
NG_APP_AUTHGEAR_ENDPOINT=https://your-project.authgear.cloud
NG_APP_AUTHGEAR_CLIENT_ID=your-client-id
NG_APP_AUTHGEAR_REDIRECT_URL=http://localhost:4000/auth-redirect
```

These are build-time, **public** values that get inlined into the browser bundle — do not put secrets here. A pre-build step (`scripts/generate-env.mjs`) reads them and generates `src/environments/environment.ts`, which the app imports. It runs automatically before `npm start`, `npm run build`, and `npm test`, so you rarely call it directly. Restart the dev server after editing `.env`.

### 3. Install dependencies and run

```bash
npm install
npm start
```

Open [http://localhost:4000](http://localhost:4000) in your browser. The app reloads automatically when you change source files.

## Project Structure

```
src/
├── app/
│   ├── app.config.ts                     # App providers; configures Authgear at bootstrap
│   ├── app.routes.ts                     # Routes: home and the auth redirect handler
│   ├── app.component.ts                  # Root shell (router outlet)
│   ├── home/                             # Home page: login/logout, user info, settings
│   ├── auth-redirect/                    # Handles the redirect back from Authgear
│   └── services/
│       └── user.service.ts               # Tracks session state via the SDK delegate (signal)
└── environments/
    └── environment.ts                    # Generated from .env — do not edit
```

## Running tests

```bash
npm test
```

Unit tests run on [Vitest](https://vitest.dev) via the Angular `@angular/build:unit-test` builder.

## Learn More

- [Authgear Angular Integration Tutorial](https://docs.authgear.com/get-started/single-page-app/angular) — step-by-step guide for this example
- [Authgear Documentation](https://docs.authgear.com/)
- [`@authgear/web` on npm](https://www.npmjs.com/package/@authgear/web)
- [Angular Documentation](https://angular.dev)
