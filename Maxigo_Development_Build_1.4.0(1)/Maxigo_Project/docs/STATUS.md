# Maxigo development status

## Current package
Build 1.3.0 — Text Formatting Presets.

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

## Build 1.4.0 — Gold Jewellery Sizes & Physical Geometry (IN PROGRESS)
- Added the 12 requested official jewellery label sizes to starter catalogue.
- Starter layouts adapt for elongated (12/15 mm height), 25/40/50 mm and larger formats.
- Optional geometry records printable inset and fold-zone dimensions.
- Label Studio preview displays top/side rulers in mm, printable area boundary, fold-zone shading/dotted edge, and pointer coordinate feedback.
- **Not verified yet:** dependency installation, TypeScript/Vite build, browser screenshots, real tag-fold dimensions and physical print accuracy.
- The fold zone is a configurable preview convention (10 mm on elongated starter tags), not a verified manufacturer-specific die-cut drawing. Owner must confirm real stock geometry before using it for production.
