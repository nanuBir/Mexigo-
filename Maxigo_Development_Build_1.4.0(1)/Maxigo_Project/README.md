# MAXIGO — Development Build 1.4.0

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

## Current milestone: Gold Jewellery formats & physical canvas preview
Build 1.4.0 adds 12 gold jewellery starter formats, a millimetre ruler on the top/side of the designer, pointer coordinate feedback, printable-area boundary, and a dotted/shaded fold-zone overlay for elongated tags. Fold dimensions are provisional until checked against physical tag stock. Existing designer editing, styling, layers, typography presets and local save remain.

This remains a development build. Printer connectivity, calibration, production print accuracy and device behavior are not verified. PNG export is a preview, not calibrated output. See `docs/STATUS.md`.
