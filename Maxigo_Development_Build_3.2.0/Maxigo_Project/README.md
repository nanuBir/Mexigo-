# MAXIGO — Development Build 3.2.0

**AI/developer entry point:** `MAXIGO_AI.md` — read this first.

## Current milestone
Build 3.2.0 carries the selected product identity (product ID, name, SKU and barcode) into automatic print-attempt history. It still records print-dialog invocation, not physical print confirmation.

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

## Current milestone: Label Studio typography controls
Build 1.2.0 adds letter spacing, line spacing, vertical alignment and multiline wrapping for text elements in the designer and PNG preview export. Build 1.1.0 appearance controls and previous object/layer workflows are retained.

This remains a development build. Printer connectivity, verified printer adapters, calibration workflows and production print accuracy are not implied. PNG export is a design preview/export. See `docs/STATUS.md` for verification limits and the next task.


Current development milestone: **2.1.0 — Printer Engine Foundation**. Adapter contracts and command samples exist; direct printer connections and hardware printing are not implemented yet. See `docs/STATUS.md`.
