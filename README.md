# Softrix Secret Messages

Softrix is a web app for creating password-protected text and voice messages and sharing them with a link or QR code. The receiver needs the message link and password to unlock the content.

## Run locally

Requirements: Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Create a `.env` file from `.env.example` and connect it to a Supabase project before using secret creation and unlock features. The app uses Supabase Postgres and private Storage from its server functions. Set `MESSAGE_ENCRYPTION_KEY` to a long, random, stable value (at least 32 characters); losing it makes existing secrets unreadable.

## Build and preview

```sh
npm run build
npm run preview
```

The production build uses TanStack Start and Nitro. The installed Vite integration supports Vercel's TanStack Start detection. Import this GitHub repository as a Vercel project and let Vercel detect the framework/build settings; server rendering and server functions need to remain enabled. A static-only deployment cannot run secret creation and unlock endpoints. Set `VITE_SITE_URL` to the public HTTPS origin for canonical and social metadata.

## Required environment

See `.env.example` for the variable names. Add the variables to Vercel's Environment Variables for every environment you plan to use (Production, and Preview/Development as needed). `SUPABASE_SERVICE_ROLE_KEY` and `MESSAGE_ENCRYPTION_KEY` are server-only secrets; never expose them as `VITE_` variables. The publishable key and URL are used by the browser Supabase client as well as the server.

The connected Supabase project must have the `secret_messages` and `rate_limits` tables, the `hit_rate_limit` and `register_failed_attempt` functions, plus a private `voice-secrets` Storage bucket expected by `src/lib/secrets.functions.ts`. These backend objects are required; a fresh Supabase project does not have them automatically. Review and provision the database and storage setup for your own project before launch. Do not use production secrets in local development.

## Project areas

- `src/routes/`: landing page, create/share/receiver routes, and informational pages.
- `src/components/softrix/`: shared Softrix layout and content components.
- `src/lib/secrets.functions.ts`: server-side secret creation, lookup, and unlocking.
- `src/lib/crypto.server.ts`: server-side encryption helpers.
- `src/integrations/supabase/`: Supabase clients and generated integration files.

Encryption and storage behavior are implemented in the server functions. Keep changes to presentation separate from those operations unless you are intentionally redesigning the backend and its security model.

## Scripts

- `npm run dev`: local development server.
- `npm run build`: production build.
- `npm run preview`: preview the production build locally.
- `npm run lint`: run ESLint.
- `npm test`: run unit and routing tests.
