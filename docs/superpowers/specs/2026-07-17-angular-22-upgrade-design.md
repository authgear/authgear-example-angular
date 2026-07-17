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
| `typescript` | `~4.7.2` | version pinned by Angular 22 (`~5.9`) |
| `rxjs` | `~7.5.0` | `~7.8.0` |
| `zone.js` | `~0.11.4` | version pinned by Angular 22 |
| `@authgear/web` | `1.0.1` | `5.1.0` |
| `@types/jasmine`, `jasmine-core`, `karma*` | v4/v6 era | versions from Angular 22 scaffold |

Node 22 is already installed locally (Angular 22 requires Node 20+). ✓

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
- Each component gets `standalone: true` (the v22 default) and imports what its
  template needs (`RouterOutlet` on the root component).
- **`inject()`** replaces constructor injection (`UserService`, `Router`).
- **New control flow** (`@if`/`@for`) in templates wherever `*ngIf`/`*ngFor`
  currently appears.
- **`@angular/build` (esbuild)** builder in `angular.json`; `browserTarget` →
  `buildTarget`; drop the separate `polyfills.ts` in favor of the `polyfills`
  array (zone.js) per the v22 scaffold.
- `tsconfig*.json` regenerated to the v22 scaffold shape (stricter defaults).

## What stays identical

- All Authgear logic and the login → redirect → finish → home flow.
- Greeting message, login button, logout button, user-settings button behavior.
- `ng serve --port 4000` and the `http://localhost:4000/auth-redirect` redirect URI.
- `endpoint` / `clientID` remain the `<your_app_endpoint>` / `<your_client_id>`
  placeholder strings.
- README setup steps — only version numbers/commands updated if they changed.

## Testing

Keep **Karma + Jasmine** (fully supported in Angular 22). Port the three existing
spec files (`app.component.spec.ts`, `home.component.spec.ts`,
`auth-redirect.component.spec.ts`) so they compile and pass against the standalone
setup (`TestBed.configureTestingModule({ imports: [Component] })` instead of
`declarations`).

## Verification (evidence before "done")

1. `rm -rf node_modules package-lock.json && npm install` — clean resolve.
2. `npm run build` (`ng build`) — succeeds.
3. `npm test -- --watch=false --browsers=ChromeHeadless` — all specs pass.
4. `npm start` (`ng serve --port 4000`) — app boots, home page renders, no
   console errors (Authgear `configure` runs with placeholder values; login is
   not exercised since it needs a real tenant).

## Out of scope

- No new features, no styling changes, no CI config.
- Not wiring a real Authgear tenant — placeholders stay.
