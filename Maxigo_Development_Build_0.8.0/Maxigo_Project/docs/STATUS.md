# Maxigo development status

## Current package
Build 0.8.0 — Label Studio object-control milestone.

## Implemented in this build
- Per-object rotation (15-degree toolbar increments and exact degree input).
- Lock/unlock to protect an object from accidental movement or rotation.
- Equal horizontal and vertical distribution for three or more selected objects.
- Rotation is applied to both canvas and PNG preview export.
- Retains Build 0.7 multi-select, group movement, alignment, copy/paste, undo/redo, and prior label tools.

## Verification status
- Source-level changes packaged from Build 0.7.0.
- Automated TypeScript/Vite build could not be completed in the current environment because dependencies were not available for installation.
- Test on desktop and Android browser before relying on this build for production label output.
- PNG is a design preview/export, not a printer calibration or verified print driver.

## Next smallest task
Add a robust layer list with reorder controls and explicit front/back ordering, then test selection and z-order on touch devices.
