# MAXIGO — Development Build 0.1.0

**AI/developer entry point:** `MAXIGO_AI.md` — read this first.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

## Verify / build

```bash
npm run typecheck
npm run build
npm run preview
```

## Documentation order
- `MAXIGO_AI.md` — AI entrypoint, routing and safe-change rules
- `docs/PROJECT_MAP.md` — module locator
- `docs/STATUS.md` — current state and next task
- `docs/MASTER_MANUAL.md` — product requirements
- `docs/ARCHITECTURE.md` — boundaries
- `docs/WORKFLOW.md` — development rules

This is an initial UI foundation. Printer connectivity, label canvas, local database, cloud, subscriptions, and production features are not implemented yet. The build has not been verified because dependency installation timed out in the current environment.

## Current milestone
Foundation UI and local template storage are present. The template screen can list two starter formats and create/copy/delete user templates in browser-local IndexedDB. No designer, print pipeline, printer discovery, cloud sync, login, billing or admin services exist yet.

The Label Studio MVP is now accessible from Create → Open Label Studio. It can add/move/edit basic label elements and save locally; barcode/QR are placeholders and printing is not connected.
