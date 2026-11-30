# Maxigo development status

## Current package
Build 1.5.0 — Precision Canvas & Object Controls (incremental source update).

## Implemented in source
- Label Studio text inspector offers five quick typography presets: Product Name, Price, Gold Weight, Purity and Small Metadata.
- Presets alter typography only; they preserve text, position, dimensions, colors, borders and layer properties. Applying a preset is undoable.
- Label Studio text objects support optional `letterSpacingPt`, `lineHeight`, and `verticalAlign` fields.
- Inspector exposes letter spacing (0–10 pt), line spacing presets (0.8–2.0), and top/middle/bottom vertical alignment.
- Text wraps within the element width in the on-canvas preview; explicit newlines are preserved.
- PNG preview export wraps text to the available object width, applies letter spacing, line spacing, horizontal alignment and vertical alignment.
- New fields are optional, so older saved templates retain their previous default appearance without a database migration.
- Build 1.1.0 fill, border and foreground styling, plus layer naming/visibility/stacking, rotation, lock, alignment, distribution, multi-select, copy/paste, undo/redo, barcode/QR preview and local save remain in the project.

## Verification status
- Source edits and package metadata updated for Build 1.3.0.
- `npm install --ignore-scripts --no-audit --no-fund` was attempted in this environment and timed out; dependencies are not available for build verification.
- `npm install` / dependency availability not confirmed in this environment; run `npm install`, then `npm run typecheck` and `npm run build` locally.
- TypeScript/Vite build, browser rendering, Android touch behavior, and PNG visual comparison are **not verified**.
- PNG remains a design preview/export, not calibrated printer output. No physical printer compatibility or calibration is claimed.

## Known limitations
- Text wrapping is word-based; a single unbroken long token may exceed the intended width in PNG output.
- Font metrics can vary between browser/system fonts and PNG canvas rendering. Check the exported PNG against the canvas for each target font before production use.
- Vertical alignment is approximate for overflowing text; if text is taller than its element, it starts at the top rather than clipping the content.

## Next smallest task
Validate text presets and typography rendering on desktop and Android. Then prioritize a consistent rendering engine shared by preview and export before any calibrated print pipeline work.


## Build 1.5.0 — Precision Canvas & Object Controls
- Snap increments selectable: 0.5, 1, 2, or 5 mm.
- Alignment now leaves locked objects unchanged.
- Existing X/Y/width/height mm inspector, rotate, lock, group drag, align, distribute, grid, zoom and selection are retained.
- No resize handles, object snapping to other objects, pan tool, or automatic fit-to-stage added in this incremental build.
- Verification: build/typecheck not yet run (dependency availability not confirmed).


## Build 1.6.0 — Printer Calibration (2026-11-29)
- Added local calibration profiles: profile name, optional printer/device name, media width/height, gap or continuous media, rotation, X/Y offset.
- Profiles can be saved, selected, edited and deleted in localStorage.
- Added a visual calibration sheet and browser print flow; it includes a 1 mm grid, perimeter, corner marks and a 10 mm reference label.
- Preview sheet reflects entered dimensions and offset/rotation.
- **Not implemented:** printer discovery, direct USB/Bluetooth/LAN communication, printer-specific feed commands, automatic calibration measurement, or a production print pipeline.
- Verification: source changes/package ZIP integrity verified; npm typecheck/build and physical printer test not run (dependencies not installed/verified).
