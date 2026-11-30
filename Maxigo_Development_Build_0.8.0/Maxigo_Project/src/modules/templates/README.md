# Template module

## Current implementation
- `templateModel.ts`: versioned label template schema, element types and starter templates.
- `templateStore.ts`: IndexedDB persistence, official starter template protection, duplicate and delete operations.
- `TemplateForm.tsx`: modal form for creating a new physical label format.
- `App.tsx`: exposes the template library and new-format entry point.

## Data ownership
- Official templates are shipped as read-only starter definitions.
- User templates are stored locally in IndexedDB.
- A user must duplicate an official template before customization.
- The local template store is not yet synchronized to Firebase or another device.

## Current limitations
- The template list preview is a visual placeholder, not the final print renderer.
- The current element schema supports text, barcode and QR only.
- Editing canvas, image/font assets, roll geometry, calibration and printer output are not implemented yet.
- Test create/reopen/delete in a real browser before marking this module TESTED.
