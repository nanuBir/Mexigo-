# Maxigo
Label and tag designer/printer for jewellers and garment sellers in India. Offline-first installable PWA now; Capacitor (mobile) and Tauri (desktop) later.
Full architecture: docs/ARCHITECTURE.md. App UI language: English only.

## Rules
- Do not scan the whole repo. Use the module map in docs/ARCHITECTURE.md and open only the files of the module you change.
- Features talk only to src/core and src/data, never to each other. src/app wires features together.
- Templates are data (src/assets/templates/*.json), never hardcoded in components.
- Roll profile (physical sizes) and layout (design elements) stay separate.
- Any change to the local DB schema needs a new Dexie version() plus an upgrade step in src/data. Never edit an old version.
- Everything must work offline. Fonts, templates and logo are bundled. No runtime fetch for them.
- Subscription limits live in config (src/features/subscription/plans.ts), not in feature code.
- A new app version must not swap in mid-use (registerType is 'prompt').

## Commands
npm run dev | npm run build (type-checks first) | npm run preview

## Done means
Build passes, works offline, no console errors, docs updated if the structure changed.
