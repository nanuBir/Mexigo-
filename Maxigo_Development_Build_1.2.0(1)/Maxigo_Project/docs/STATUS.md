# Maxigo development status

## Current package
Build 1.2.0 — Advanced Typography controls.

## Implemented in source
- Label Studio text objects support optional `letterSpacingPt`, `lineHeight`, and `verticalAlign` fields.
- Inspector exposes letter spacing (0–10 pt), line spacing presets (0.8–2.0), and top/middle/bottom vertical alignment.
- Text wraps within the element width in the on-canvas preview; explicit newlines are preserved.
- PNG preview export wraps text to the available object width, applies letter spacing, line spacing, horizontal alignment and vertical alignment.
- New fields are optional, so older saved templates retain their previous default appearance without a database migration.
- Build 1.1.0 fill, border and foreground styling, plus layer naming/visibility/stacking, rotation, lock, alignment, distribution, multi-select, copy/paste, undo/redo, barcode/QR preview and local save remain in the project.

## Verification status
- Source edits and package metadata updated for Build 1.2.0.
- `npm install` / dependency availability not confirmed in this environment; run `npm install`, then `npm run typecheck` and `npm run build` locally.
- TypeScript/Vite build, browser rendering, Android touch behavior, and PNG visual comparison are **not verified**.
- PNG remains a design preview/export, not calibrated printer output. No physical printer compatibility or calibration is claimed.

## Known limitations
- Text wrapping is word-based; a single unbroken long token may exceed the intended width in PNG output.
- Font metrics can vary between browser/system fonts and PNG canvas rendering. Check the exported PNG against the canvas for each target font before production use.
- Vertical alignment is approximate for overflowing text; if text is taller than its element, it starts at the top rather than clipping the content.

## Next smallest task
Add text formatting presets (e.g. product title, price, small metadata) only after validating typography behavior on desktop and Android. Then prioritize a consistent rendering engine shared by preview and export before any calibrated print pipeline work.
