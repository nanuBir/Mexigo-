# MAXIGO AI PROJECT CONTROL FILE
**Read this file first before making ANY changes.**  
Project: Maxigo (label design, printing & business tools)  
Status: Living project index. Keep this file accurate after every completed task.

## 1. Your role
You are the maintainer of this project. Your job is to implement the requested change safely, understand the project map, and leave the project easier for the next AI/developer to continue.

## 2. Mandatory first steps (do not scan the entire repository)
1. Read this file (`MAXIGO_AI.md`).
2. Read `docs/PROJECT_MAP.md` for the file/module map.
3. Read `docs/STATUS.md` for the current phase, completed work, blockers and next task.
4. Read `docs/WORKFLOW.md` for safe change rules.
5. Open only the files identified in the map as relevant to the requested task. Expand the search only if the map is stale or the relevant code cannot be found.
6. Before edits, report a short plan: requested outcome, files expected to change, risks, and tests.

## 3. Scope rule
- Implement only the requested task and its necessary dependencies.
- Do not refactor, rename, reformat or replace unrelated code.
- Do not redesign the app or change its architecture without the owner's approval.
- If the requested change conflicts with this manual, stop and explain the conflict.
- If the map points to missing, moved, or stale files, update the map only after verifying the actual repository and report the discrepancy.

## 4. Project truth
The specification is the product intent; the actual source code is the implementation truth. Do not claim a feature exists just because it is specified. Mark features as `PLANNED`, `IN PROGRESS`, `IMPLEMENTED`, `TESTED`, or `BLOCKED` in the status file.
Do not invent test results, device compatibility, or production readiness.

## 5. Change safety
- Check git status and current changes before editing.
- Create a branch/checkpoint before risky changes when Git is available.
- Never overwrite user changes.
- Never delete data, migrations, user files, signing keys, credentials, or production resources.
- Never publish, deploy, release, charge, change account access, or perform destructive operations without explicit owner approval.
- Keep secrets out of the repository. Use environment configuration and secure storage.
- Do not edit generated files unless the task specifically requires it.
- Avoid large one-file code dumps; keep modules focused and follow existing patterns.

## 6. Change process
For each task:
1. Identify the exact module and files from `docs/PROJECT_MAP.md`.
2. Read their README/interface and only relevant code.
3. Define acceptance criteria.
4. Implement the smallest coherent change.
5. Run focused tests, typecheck/lint/build if available.
6. Update documentation, module map if paths/contracts changed, and status.
7. Add an entry to `CHANGELOG.md`.
8. Report: what changed, files changed, tests and results, risks/limitations, rollback/checkpoint, and next task.

## 7. Architecture boundaries
See `docs/ARCHITECTURE.md`. Modules should communicate through documented contracts. Printer adapters, platform bridges, cloud services, product modules and UI must remain isolated. Maxigo and Billora are separate products; the switcher does not share data, accounts, admin, or subscriptions.

## 8. Task routing (quick index)
| Request | Start here | Likely module |
|---|---|---|
| Screen/UI/navigation/theme | `src/app/`, `src/shared/` | App shell |
| Label canvas, objects, inspector, zoom | `src/modules/label-studio/` | Label Studio |
| Templates/catalog/format/version | `src/modules/templates/` | Templates |
| Products/barcodes/import | `src/modules/products/` | Products |
| Print history/reprint | `src/modules/records/` | Records |
| Printer search/connect/calibration | `src/modules/printers/`, `src/adapters/printing/` | Printer system |
| Rendering/output/print job | `src/core/`, `src/adapters/printing/` | Print engine |
| Login/cloud/offline sync | `src/services/` | Services |
| Plans/payment/device entitlement | `src/modules/subscription/`, `src/services/` | Subscription |
| Admin/users/permissions/templates | `src/modules/admin/` | Admin |
| Charts/usage insights | `src/modules/analytics/` | Analytics |
| Roll/consumables order | `src/modules/orders/` | Orders |
| Billora switch/locked access | `src/modules/billora-switcher/` | Product switcher |
| Backup/restore | `src/services/` | Backup |
| Platform packaging/native bridge | `src/adapters/`, platform-specific directories | Platform |

**If task spans modules:** list each module and the public interface that needs changing. Do not silently couple modules.

## 9. Required final response format
### Completed
- Plain-language summary

### Files changed
- Exact paths + purpose

### Verification
- Commands/tests actually run and outcomes
- Explicitly say “not run” if applicable

### Risks / notes
- Any limitations, migration or compatibility concerns

### Project status update
- Phase, task state, blockers and next task

## 10. Current maturity warning
The repository currently contains a specification and starter structure, not a finished production app. Do not represent placeholders as working features. Begin implementation according to the phased roadmap in `docs/MASTER_MANUAL.md`.

## 11. Current implementation marker (2026-11-25)
- Label Studio file: `src/modules/label-studio/Designer.tsx`.
- Features currently implemented in this file: template selection/copy-on-edit, physical-mm canvas preview, grid, zoom, add/edit text and placeholder barcode/QR, drag, geometry inspector, duplicate/delete, IndexedDB save, 60-step snapshot undo/redo, Ctrl/Cmd shortcuts, optional 5 mm snapping.
- Barcode/QR are not real codes. There is no print engine or export yet.
- When changing designer behavior, read its module README and `docs/STATUS.md`; keep this single entry file focused until the next modularization task is justified.

## 12. Source of truth order
1. Owner's latest explicit instruction
2. This control file and current project status
3. Master manual and architecture
4. Verified implementation and tests
5. Older notes/AI summaries

If two sources conflict, do not guess; tell the owner and ask which is authoritative.


## 13. Current implementation marker — Build 0.5.0 (2026-11-25)
- Designer source remains `src/modules/label-studio/Designer.tsx`.
- Preview components: `BarcodePreview` uses JsBarcode CODE128 SVG; `QRPreview` uses qrcode canvas.
- Text properties now include `textAlign` and `fontFamily`; common choices are selectable in the inspector.
- Model extension: text elements support optional `textAlign` and `fontFamily` fields; old records remain compatible because both are optional.
- Dependencies added: `jsbarcode`, `qrcode`, `@types/qrcode`.
- **Caution:** package installation, build and physical scanning/printing are unverified. These are preview renderers, not the final print pipeline.
- Next planned: multi-select, alignment, copy/paste, then export/print renderer.


## Current milestone: 0.6.0
- PNG export exists in `src/modules/label-studio/Designer.tsx` (`exportPNG`). Canvas output is 12 px/mm and includes text, CODE128 and QR; it is not print-calibrated.
- The inspector's selected element is derived from `template.elements` by selected ID.
- Current package version: 0.6.0.
- IMPORTANT: Do not claim the app builds or runs until dependencies install and `npm run build` succeeds.


## Build 0.9.0 update
The Label Studio inspector now begins with a Layers panel. It lists objects top-to-bottom, selects objects, and supports one-step reorder plus front/back stacking actions. Reordering uses the template elements array, so the same order is reflected in canvas rendering and PNG preview export. Keep all prior features intact.


## Build 1.0.0 update
- Current milestone: named layers and visibility controls in Label Studio.
- `LabelElementBase` supports optional `name` and `visible` fields; legacy templates without these fields remain visible and receive automatic layer labels.
- Layer list and inspector can toggle visibility. Hidden elements remain selectable from the layer list, but are not drawn on the canvas or included in PNG export.
- Renaming and visibility changes use the existing snapshot undo/redo mechanism and persist through the existing template store.
- Do not claim verified TypeScript/Vite build or Android browser behavior until those checks complete successfully.


## Build 1.2.0 update — Advanced Typography (2026-11-26)
- Current package version: 1.2.0.
- Text elements have optional `letterSpacingPt`, `lineHeight`, and `verticalAlign` properties. Older templates need no migration.
- Designer inspector controls letter spacing, line spacing presets and vertical alignment.
- Canvas preview and PNG preview export support multiline wrapping and typography settings.
- Current verification limits and known wrapping/font-metric caveats are in `docs/STATUS.md`. Do not claim a successful typecheck, build, Android test or calibrated print output unless actually verified.


## Build 1.3.0 update — Text Formatting Presets (2026-11-26)
- Current package version: 1.3.0.
- Label Studio exposes five one-click text style presets: Product Name, Price, Gold Weight, Purity and Small Metadata.
- Applying a preset changes typography only; text content, object geometry, color/fill/border and layer settings are preserved.
- Presets are applied through the existing update/undo path and do not add a new persisted schema field.
- Build/browser/device verification status is recorded in docs/STATUS.md.


## Build 1.5.0 update (2026-11-29)
- Snap movement now supports configurable 0.5, 1, 2, or 5 mm increments instead of fixed 5 mm.
- Alignment operations now preserve locked selected objects rather than moving them.
- Existing geometry inspector, alignment/distribution, multi-select, zoom, grid, and lock controls remain in place.
- Build verification is pending; do not claim typecheck/build until run.


## Build 1.6.0 update (2026-11-29)
- Printer setup now includes `src/modules/printers/PrinterCalibration.tsx`, local calibration profile CRUD, media geometry, gap mode, rotation, X/Y offset, and a browser-print calibration sheet.
- Calibration profile storage key: `maxigo-printer-calibration-v1`.
- Test sheet is a browser print only; direct printer connections and device commands remain unimplemented.
- Build/typecheck and physical output are not verified.


## Build 1.7.0 — Professional Template Library (2026-11-29)
- Official starter collection now includes 19 layouts across Jewellery, Garments, Barcode & QR, Shipping and General.
- Template library supports category filtering and text/dimension search. Official starters remain protected; users make personal copies before customization.
- Templates use the current simple element schema; placeholder text is not connected to product data. No fold zones, automatic field binding or production printing are implied.
- Verify package build and actual browser interaction before claiming tested.


## Build 1.8.0 implementation marker (2026-11-29)
- Product records are persisted in a separate IndexedDB database `maxigo-products-local` (schema v1) to avoid modifying the existing template DB.
- `src/modules/products/productModel.ts` defines product categories and fields; `productStore.ts` provides local list/save/delete/import.
- `ProductsPage.tsx` provides CRUD, category/search, JSON backup/import and CSV export.
- Product data is not yet dynamically bound into template fields; label creation from product records is a future integration.
- Do not claim cloud sync, barcode generation, typecheck/build or UI testing without verification.


## Build 1.9.0 update — Print History
- Implemented local manual print-history records in `src/modules/records/`.
- Records support product/item details, quantity, template/printer metadata, notes, reprint count and timestamp.
- Records page includes search/date filters, summaries, CSV/JSON export/import, manual entry and delete.
- **Not connected:** real print jobs, automatic capture, printer execution, actual reprinting. The reprint button only increments a local activity count.
- Full npm typecheck/build and browser tests are not verified.


## Build 2.0.0 marker — Product-to-label workflow (2026-11-29)
- Create screen connects local Products and Templates to Label Studio through a one-time session launch payload.
- Designer makes a personal template copy and replaces tokens with product data.
- Original starter/user templates remain unchanged.
- This does not implement physical print execution, printer connectivity, or automatic print history.


## Build 2.1.0 marker — Printer engine foundation
- Added adapter contracts and registry, but no physical adapter implementation is registered.
- Added sample command generators for TSPL/ZPL/EPL/ESC-POS and a command preview/export panel.
- Sample payloads are not device-certified; hardware printing is still unavailable.
- Current next milestone: rendering/output contract, then choose and implement the first tested platform adapter (recommend Windows system-driver path or Android USB/Bluetooth after platform decision).


## Printer USB implementation status (Build 2.2.0)
Experimental WebUSB adapter is implemented in `src/adapters/printing/webUsbAdapter.ts`, integrated in `src/modules/printers/UsbConnectionPanel.tsx`. It supports browser picker/authorized-device enumeration, bulk OUT endpoint claim and raw command transfer where compatible. Do not claim universal USB compatibility or successful physical printing; transfer acceptance is not printer acknowledgement. Native Android USB, Bluetooth, LAN/Wi-Fi and OS driver adapters remain unimplemented.


## Bluetooth implementation status (Build 2.3.0)
Experimental Web Bluetooth BLE GATT adapter is implemented at `src/adapters/printing/webBluetoothAdapter.ts`, with a Printer Setup panel at `src/modules/printers/BluetoothConnectionPanel.tsx`. It supports browser permission picker, authorized-device list, configurable service/characteristic UUIDs, connect/disconnect and 20-byte raw transfer chunks. Classic SPP thermal printers are not supported by Web Bluetooth. No automatic protocol discovery, device-specific framing, flow control, print acknowledgement, native Android Bluetooth bridge or physical model validation.


## Bluetooth Classic SPP bridge scaffold (Build 2.4.0)
- `src/adapters/printing/nativeBluetoothSppBridge.ts` optional Capacitor plugin detection/base64 payload.
- `src/modules/printers/NativeBluetoothSppPanel.tsx` native SPP setup panel; unavailable/disabled in browser-only runtime.
- `src/adapters/native/android/src/main/java/com/maxigo/printer/MaxigoBluetoothSppPlugin.kt` plugin source; host integration is required.
- Not integrated into a native app and not hardware-tested. Do not claim Classic SPP works in this web build.


## Build 2.5.0 update — Native Android Host + USB bridge (2026-11-30)
- Added Capacitor 7 config and Android host scaffold (`android/`) for Android Studio.
- Android MainActivity registers Bluetooth Classic SPP and native USB printer plugins.
- Added Android USB Host plugin source: device listing, permission request, bulk OUT interface claim, raw base64 payload transfer and disconnect.
- Added native USB bridge API and Printer Setup test panel. Browser-only builds clearly gate native access.
- USB implementation is experimental: first bulk OUT endpoint selection, no device-specific setup/status/acknowledgement/detach recovery.
- Dependencies/platform sync, Gradle/Kotlin compilation and physical device tests are pending. Do not claim a working APK until `npm install`, build, Capacitor sync and Android build pass.


## Build 2.6.0 update — Native LAN TCP bridge (2026-11-30)
- Added Capacitor native `MaxigoLanPrinter` plugin using raw TCP sockets for configured printer host/port; typical raw port defaults to 9100.
- Added JS bridge/validation and Printer Setup test-send panel. The Android host registers the LAN plugin.
- This is raw transport, not printer discovery or full driver support. Native APK/Kotlin compilation and physical LAN printer test remain pending; successful socket writes do not guarantee print output.


### Build 2.7.0 Printer Profiles
- Printer profiles in `src/modules/printers/PrinterProfiles.tsx`; localStorage key `maxigo-printer-profiles-v1`.
- Profiles are settings snapshots only, not proof of connection; calibration records remain separate.


## Build 2.8.0 implementation marker
- `src/modules/printers/PrintQueue.tsx` and `printQueueModel.ts`: locally persisted queue records and management controls.
- Queue statuses are local-only (`queued`, `cancelled`, `confirmed-complete`); no print transport is invoked. “Confirmed complete” is a user action, not a hardware acknowledgement.
- LocalStorage key `maxigo-print-queue-v1`; max 1,000 jobs, max 64 KB optional payload.
- Test: `node tests/print-queue-model.test.cjs`.


## Build 2.9.0 update — LAN print queue transmission
- Queue now offers direct raw TCP send for saved LAN/Wi-Fi profiles via the existing Android native LAN bridge.
- If payload is blank, it generates a basic protocol command using job title, profile media dimensions, gap, density and copy count. Manual payloads are sent as supplied.
- Queue states distinguish queued, sending, send-failed, sent-to-printer (socket accepted bytes; NOT physical print confirmation), cancelled and user-confirmed-complete.
- Failed send and re-send are guarded by duplicate-print warning; job transmission results are locally saved.
- This is LAN transport only; USB/Bluetooth jobs cannot be sent from the queue. Native build/hardware testing remains pending.


## Build 3.0.0 update — Designer print output
- Current package: 3.0.0. Label Studio now renders a raster print image at 12 px/mm (~304.8 DPI) and opens browser/OS print dialog.
- PNG export and print use shared renderer; print copies are separate pages and the user chooses copies 1–100.
- Physical size depends on print dialog media size and 100% / Actual Size (Fit-to-page disabled).
- Not yet native printer protocol output, not connected to Print Queue, no automatic history, no real printer test.
- Next task: connect Print action to Records; next follow up route print output through queue and adapters, test physically.


## Build 3.1.0 update — Automatic print-attempt records (2026-11-30)
- Label Studio now saves a local Print Record after rendering succeeds and immediately before opening the browser/OS print dialog.
- Records include template/design name, requested copies, printer field (`System Print Dialog`), label width/height in mm, timestamp, source marker and a note that printing is not confirmed.
- Records UI differentiates Designer print attempts from manual records, displays media size, and exports source/dimensions in CSV/JSON. Older records remain import-compatible.
- This records a print-dialog invocation only; no reliable callback confirms the dialog was accepted or the printer physically printed. No saved product identity is attached yet.
- Verification: record model 7 assertions passed; TS/TSX syntax transpile checks passed; ZIP integrity verified. Full typecheck/build and browser/physical printer testing not run.
