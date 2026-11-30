# Maxigo development status

## Current package
Build 1.1.0 — Object appearance styling.

## Implemented in this build
- Optional custom names for every object type, with automatic labels retained for older unnamed objects.
- Per-layer visibility toggles in the layer list and properties inspector.
- Hidden layers stay in the layer list but are not drawn on the canvas or included in PNG export.
- Rename and visibility changes participate in undo/redo and persist through local template storage.
- Larger visibility controls for touch screens.
- Live Layers panel for text, barcode and QR objects; topmost layer appears first.
- Selecting a layer selects its object and exposes its existing properties.
- One-step up/down reordering plus Bring to Front and Send to Back.
- Layer order is stored in the template's element array and used by both canvas rendering and PNG export.
- Layer reordering participates in undo/redo and retains object data and lock state.
- All Build 0.8.0 object controls and earlier features retained.

## Verification status
- Source updated from the saved Build 0.9.0 package.
- `npm install --ignore-scripts --no-audit --no-fund` timed out in this environment; dependencies were not installed, so TypeScript/Vite build verification could not run.
- Browser and Android touch verification remain required.
- PNG remains a design preview/export, not a calibrated printer output. No physical printer compatibility or calibration is claimed.

## Next smallest task
Add a proper object styling panel (fill, stroke, text color) with safe defaults, then test rendering consistency between canvas and PNG.


## Build 1.1.0 additions
- Per-object fill/background, border color, border width (mm), and foreground/text color controls.
- Text, barcode and QR previews use the configured colors.
- PNG export applies the same fills, borders and foreground colors.
- Appearance settings are part of the existing element data, so local save and undo/redo work without a database schema migration.
- Legacy elements keep default transparent text fill, white barcode/QR background and near-black foreground.
