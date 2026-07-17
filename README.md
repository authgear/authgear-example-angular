# Getting Started with Authgear Angular Tutorial Demo App

This repo is the sample code of this tutorial: https://docs.authgear.com/get-started/single-page-app/angular

You can follow the tutorial to learn how to integrate Authgear with your Angular single page applications.

Built with **Angular 22** (standalone, zoneless) and the **`@authgear/web`** SDK.

## Requirements

- Node.js `>=22.22.3` or `>=24.15.0` (this repo pins `nodejs 24.16.0` via `.tool-versions`).

## Environment setup

Copy `.env.template` to `.env` and fill in the values from your Authgear application:

```bash
cp .env.template .env
```

```
NG_APP_AUTHGEAR_ENDPOINT=<your_app_endpoint>
NG_APP_AUTHGEAR_CLIENT_ID=<your_client_id>
```

These are build-time, public values (they are inlined into the browser bundle).
A pre-build step (`scripts/generate-env.mjs`) reads them and generates
`src/environments/environment.ts`, which the app imports; it runs automatically
before `npm start`, `npm run build`, and `npm test`. Restart the dev server after
changing `.env`.

### Register the redirect URIs in Authgear

On your Authgear application, add:

- **Authorized Redirect URIs**: `http://localhost:4000/auth-redirect`
- **Post Logout Redirect URIs**: `http://localhost:4000/`

## Development server

Run `npm run start` for a dev server. Navigate to `http://localhost:4000/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `npm test` to execute the unit tests via [Vitest](https://vitest.dev).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/cli) page.
