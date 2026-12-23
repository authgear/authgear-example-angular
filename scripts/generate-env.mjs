// Generates src/environments/environment.ts from environment variables.
//
// Values are read from process.env first (e.g. set by CI), then from a local
// `.env` file. These are BUILD-TIME, PUBLIC values that get inlined into the
// browser bundle — do not put secrets here.
//
// Runs automatically before `npm start` / `npm run build` / `npm test`
// (see the pre* scripts in package.json), or on demand via `npm run generate:env`.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = resolve(root, '.env');

// Minimal .env parser (KEY=VALUE per line, # comments, optional quotes).
const fileEnv = {};
if (existsSync(envPath)) {
  for (const rawLine of readFileSync(envPath, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fileEnv[key] = value;
  }
}

const read = (key) => process.env[key] ?? fileEnv[key] ?? '';
const endpoint = read('NG_APP_AUTHGEAR_ENDPOINT');
const clientID = read('NG_APP_AUTHGEAR_CLIENT_ID');
const redirectURI = read('NG_APP_AUTHGEAR_REDIRECT_URL');

const outPath = resolve(root, 'src/environments/environment.ts');
mkdirSync(dirname(outPath), { recursive: true });

const contents = `// GENERATED FILE - do not edit.
// Produced by scripts/generate-env.mjs from environment variables / .env.
export const environment = {
  authgearEndpoint: ${JSON.stringify(endpoint)},
  authgearClientID: ${JSON.stringify(clientID)},
  authgearRedirectURI: ${JSON.stringify(redirectURI)},
};
`;

writeFileSync(outPath, contents);
console.log(
  `[generate-env] wrote ${outPath} (endpoint=${endpoint || '<empty>'}, clientID=${
    clientID ? '<set>' : '<empty>'
  }, redirectURI=${redirectURI || '<empty>'})`
);
