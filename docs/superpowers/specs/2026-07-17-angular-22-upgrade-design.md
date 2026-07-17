# Design: Upgrade authgear-example-angular to Angular 22

**Date:** 2026-07-17
**Status:** Approved

## Goal

Bring this Authgear Angular example, currently on Angular 14.1 (mid-2022), up to
the latest Angular (22.0) and the latest `@authgear/web` SDK (5.1.0), while
modernizing it to current Angular idioms. The app's behavior must stay identical.

## Approach

Fresh scaffold at Angular 22, rewritten **in place** in the existing repo (git
history preserved, one commit shows the full upgrade diff). Port the three
components and the one service with modernized idioms; delete the old NgModule
plumbing.

## Target versions

| Package | From | To |
|---|---|---|
| `@angular/*` (core, common, forms, router, animations, platform-browser, compiler) | `^14.1.0` | `^22.0.0` |
| `@angular/cli`, `@angular-devkit/build-angular` → `@angular/build` | `~14.1.3` | `^22.0.0` |
| `@angular/compiler-cli` | `^14.1.0` | `^22.0.0` |
| `typescript` | `~4.7.2` | `~6.0.2` (pinned by Angular 22) |
| `rxjs` | `~7.5.0` | `~7.8.0` |
| `zone.js` | `~0.11.4` | **removed** — v22 is zoneless by default |
| `@authgear/web` | `1.0.1` | `5.1.0` |
| test tooling | Karma + Jasmine | **Vitest** + jsdom (v22 default) |

Node: Angular 22 requires `>=22.22.3` or `>=24.15.0`. The global asdf Node is
`22.20.0` (too old), but `24.16.0` is already installed. Repo pins `nodejs 24.16.0`
via a local `.tool-versions` so the global default is untouched.

## SDK compatibility (verified against Authgear docs)

All `@authgear/web` methods used by the app are unchanged in v5.x — the SDK jump
is a version bump with **no code changes**:
`configure({endpoint, clientID, sessionType})`, `delegate = { onSessionStateChange }`,
`fetchUserInfo()`, `startAuthentication({redirectURI, prompt})`,
`finishAuthentication()`, `logout({redirectURI})`, `open(Page.Settings)`.

## Structure changes (modernize idioms)

- **Standalone components.** Delete `app.module.ts` and `app-routing.module.ts`.
  Bootstrap in `main.ts` via
  `bootstrapApplication(AppComponent, { providers: [provideRouter(routes)] })`.
- **`app.routes.ts`** holds the two routes (unchanged): `''` → `HomeComponent`,
  `'auth-redirect'` → `AuthRedirectComponent`.
- Standalone components (the v22 default; no `standalone: true` needed) importing
  what their template needs (`RouterOutlet` on the root component).
- **`inject()`** replaces constructor injection (`UserService`, `Router`).
- **New control flow** (`@if`) in templates replacing `*ngIf`.
- **Zoneless + signals.** No `zone.js`, no polyfills. Component state that drives
  the template becomes signals so the UI updates without zone change detection:
  `UserService.isLoggedIn` → `signal(false)`; `HomeComponent.isLoading` /
  `greetingMessage` → signals. Templates read them as `x()`.
- **`@angular/build:application`** builder (esbuild) in `angular.json`;
  `serve` uses `buildTarget` and keeps port 4000.
- Assets move to a `public/` directory (v22 convention); `favicon.ico` moves there.
- `tsconfig*.json` regenerated to the v22 scaffold shape (TS 6, stricter defaults).

## What stays identical

- All Authgear logic and the login → redirect → finish → home flow.
- Greeting message, login button, logout button, user-settings button behavior.
- `ng serve --port 4000` and the `http://localhost:4000/auth-redirect` redirect URI.
- `endpoint` / `clientID` remain the `<your_app_endpoint>` / `<your_client_id>`
  placeholder strings.
- README setup steps — only version numbers/commands updated if they changed.

## Testing

Switch to **Vitest** (the v22 default, `@angular/build:unit-test` + jsdom); Karma
is deprecated. The three original spec files are stale CLI defaults — the
`app.component.spec.ts` asserts a `title` field and `.content span` that the real
`AppComponent` never had, so the old suite would have failed. Replace them with
correct minimal specs: `TestBed.configureTestingModule({ imports: [Component],
providers: [provideRouter([])] })` and a `should create` assertion per component.

## Verification (evidence before "done")

1. `rm -rf node_modules package-lock.json && npm install` — clean resolve.
2. `npm run build` (`ng build`) — succeeds.
3. `npm test` (Vitest, single run) — all specs pass.
4. `npm start` (`ng serve --port 4000`) — app boots, home page renders, no
   console errors (Authgear `configure` runs with placeholder values; login is
   not exercised since it needs a real tenant).

## Out of scope

- No new features, no styling changes, no CI config.
- Not wiring a real Authgear tenant — placeholders stay.
