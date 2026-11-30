# Maxigo development status

## Current package
Build 0.9.0 — Layers panel and stacking order.

## Implemented in this build
- Live Layers panel for text, barcode and QR objects; topmost layer appears first.
- Selecting a layer selects its object and exposes its existing properties.
- One-step up/down reordering plus Bring to Front and Send to Back.
- Layer order is stored in the template's element array and used by both canvas rendering and PNG export.
- Layer reordering participates in undo/redo and retains object data and lock state.
- All Build 0.8.0 object controls and earlier features retained.

## Verification status
- Source updated from the saved Build 0.8.0 package.
- Run `npm install` then `npm run build` to verify TypeScript and Vite output.
- Browser and Android touch verification remain required.
- PNG remains a design preview/export, not a calibrated printer output. No physical printer compatibility or calibration is claimed.

## Next smallest task
Add reliable object naming/rename and visibility toggles to the layer stack, then verify selection, stacking and touch interactions on narrow screens.
