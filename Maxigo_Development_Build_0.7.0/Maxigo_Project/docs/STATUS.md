# MAXIGO LIVE STATUS
**Last updated:** 2026-11-25  
**Specification:** v1.0  
**Repository maturity:** Phase 1 foundation + early Label Studio editing features implemented; printing, sync and hardware remain unimplemented.

## Overall
- [x] Brand assets included
- [x] Product requirements and architecture documentation
- [x] AI control/marker and project map
- [x] React + TypeScript + Vite starter configured
- [x] Responsive app shell and initial screens
- [x] Theme switch with local preference persistence
- [x] Local database layer (IndexedDB, template CRUD/duplicate)
- [x] Starter template data model
- [x] Starter catalog (2 seed layouts; not yet production tested)
- [x] Designer canvas (MVP)
- [x] Label canvas/designer (early editing MVP)
- [ ] Print rendering engine
- [ ] Verified printer adapters
- [ ] Cloud sync/auth
- [ ] Subscription/admin backend

## Phase
**Phase 1 — App Foundation / UI Shell**

## Completed in this build
- IndexedDB v1 local template store (browser-local)
- Template schema with dimensions/category/version/source/elements
- Two read-only starter templates (jewellery tag and product barcode)
- Create blank template form; validation and persistence
- Template library filters, copy starter to personal template, delete user template
- Main shell with desktop sidebar and mobile bottom navigation
- Home dashboard and quick actions
- Template, Create, History, Printer, Settings and Billora separate-product entry screens
- Dark/light theme selection saved in local storage
- Search bar UI and toast feedback
- Responsive layout and supplied logo asset
- Vite/React/TypeScript build configuration

## In progress
- Foundation UI polish and build verification

## Blocked
- No verified physical printer integration yet; printer access requires platform-specific adapter work and hardware testing.

## Next recommended task
1. Build and typecheck using Node/npm in an environment with dependencies available.
2. Fix any compile/build issues found.
3. Continue Designer: multi-select, alignment, copy/paste and export.
4. Implement print rendering and printer-profile/calibration flow.

## Feature state rule
`PLANNED`, `IN PROGRESS`, `IMPLEMENTED`, `TESTED`, `BLOCKED`.
UI placeholders are not production features; label engine, printer, cloud and account are not implemented.

## Build verification (attempted 2026-11-25)
- Node.js and npm are available in the working environment.
- `npm install --no-audit --no-fund` timed out; dependencies were not installed.
- A global TypeScript syntax/type-check attempt reported missing React and Lucide dependencies, as expected without `node_modules`; therefore a full app build is **NOT VERIFIED**.
- Next owner/developer action: run `npm install`, then `npm run typecheck` and `npm run build` in an internet-connected environment; fix any resulting errors before treating this build as verified.


## Phase 2 — Local template data foundation (2026-11-25)
- [x] IndexedDB local template store and starter template model already present in the project.
- [x] App shell connected to local template listing for the workspace count.
- [x] New-format form saves a template record through the template store.
- [x] Template format records now allow optional label gap and orientation metadata.
- [ ] Verify in browser and test create/reopen/delete behavior.
- [ ] Add editing and safe duplication workflows.
- [ ] Add actual visual canvas and design elements.

## Validation note
- TypeScript/TSX syntax transpilation check passed for all 6 source files.
- Full typecheck/build has not been verified because React/Lucide dependencies are not installed in this environment; dependency installation was unavailable/time-limited.

## Label Studio MVP
- [x] Designer route and toolbar
- [x] Physical-dimension canvas
- [x] Add text/barcode/QR placeholder objects
- [x] Drag repositioning and numeric geometry properties
- [x] Edit text/value, font size, bold
- [x] Duplicate/delete selected object
- [x] Local save and starter-template copy-on-edit
- [ ] Build/typecheck verification (dependencies unavailable)
- [ ] Real barcode/QR generation and export

## Label Studio reliability milestone (0.4 — 2026-11-25)
- [x] Undo/redo snapshots (bounded to 60 entries)
- [x] Keyboard shortcuts: undo/redo, duplicate, delete
- [x] Optional 5 mm drag snapping
- [x] Designer shortcut help and disabled undo/redo UI states
- [ ] Verify history behavior in browser; dependency installation remains blocked

## Label Studio visual controls milestone (0.5 — 2026-11-25)
- [x] Real CODE128 barcode preview via JsBarcode package (scannability must be tested on rendered/printed output).
- [x] QR code preview via qrcode package.
- [x] Text alignment (left/center/right).
- [x] Font-family choices (common system fonts).
- [x] Font properties persisted in template element model.
- [ ] Dependencies install and full typecheck/build.
- [ ] Scan-test barcodes/QR on actual labels/printers.
- [ ] Embedded fonts and thermal print rendering not implemented.


### 0.6.0
- Designer now offers PNG export of the current label, rendered at 12 pixels per millimetre. Text, CODE128 barcode and QR are drawn.
- Fixed missing selected-element reference in inspector.
- Export is a raster preview; printer calibration and print pipeline are not implemented.
- Build validation is pending because package installation was not available in this environment.

## Build 0.7.0
Label Studio now supports multi-select, group movement, group copy/paste, multi-delete and alignment. Existing single-object editing, undo/redo and PNG export remain in place. This source package was prepared from 0.6.0. Dependency installation/build verification could not be completed in this environment; run `npm install` then `npm run build` before release. Group selection uses Shift+click; dragging any selected item moves the selected group.
