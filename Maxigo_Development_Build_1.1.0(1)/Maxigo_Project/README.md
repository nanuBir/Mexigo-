# MAXIGO — Development Build 1.0.0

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

## Current milestone: Label Studio object management
Build 1.0.0 adds custom layer names and per-object visibility controls. Hidden objects remain in the layer list for restoration but are excluded from the canvas and PNG export. The 0.9.0 stacking panel, object rotation, lock/unlock, equal distribution, multi-select, group movement, alignment, copy/paste, undo/redo, barcode/QR previews, PNG export and local template saving are retained.

This remains a development build. Printer connectivity, verified printer adapters, calibration workflows and production print accuracy are not implied. PNG export is a design preview/export. See `docs/STATUS.md` for verification limits and the next task.
