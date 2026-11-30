# Maxigo development status

## Current package
Build 3.1.0 — Label Studio print-dialog invocation automatically saved to local print history.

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

## Next milestone
Design and implement a shared label-rendering/output contract, then begin the platform adapter architecture for USB, Bluetooth, LAN/Wi-Fi and OS printing. No printer connection is enabled yet; each adapter requires device-specific testing.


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


## Build 1.7.0 — Professional Template Library (2026-11-29)
- Expanded protected official starters from 2 to 19 across Jewellery, Garments, Barcode & QR, Shipping and General.
- Jewellery starter sizes now cover 38×12, 63×12, 90×12, 90×15, 92×12, 92×15, 100×12, 100×15, 50×25, 40×40, 50×50, 100×100 and 100×150 mm. Other categories include garment, retail, barcode and shipping layouts.
- Starter layouts use editable placeholder tokens (for example `{{product_name}}`, `{{weight}}`, `{{purity}}`, `{{price}}`, `{{barcode}}`, `{{recipient_address}}`) in the existing text/barcode/QR schema.
- Added search by template name, category and dimensions. Category filters, copy-on-customize and protected starter behavior are retained.
- Official starter catalog is source-defined and read-only; making a copy creates a personal template in IndexedDB.
- **Limitations:** no automatic token replacement from a product database yet; no folded jewellery-tag model; catalog previews remain simplified; shipping fields are manually editable placeholders; no print output.
- Verification: ZIP integrity and source syntax checks attempted; full npm typecheck/build and browser UI checks not run because dependency installation is not available/verified in this environment.


## Build 1.8.0 — Local Product Database (2026-11-29)
- Added a separate IndexedDB database `maxigo-products-local` with a products store; existing template database is untouched.
- Product records include name/category, SKU, barcode value, brand, price, description, purity, gross/net/stone weight, size, color, stock quantity and timestamps.
- Added create/edit/delete, local search and category filtering, summary counts, CSV export and JSON backup/import.
- Products is reachable through navigation and Create → From product data.
- Product records are stored on the current browser/device only; no cloud sync or label field-binding/automatic barcode generation yet.
- Verification: source syntax checks and ZIP integrity performed. Full dependency typecheck/build and browser interaction not run.


## Build 1.9.0 — Local Print Records (2026-11-29)
- Replaced the history placeholder with manual print-activity records stored in a dedicated IndexedDB database (`maxigo-print-records-local`); existing product/template stores remain untouched.
- Users can log product/label, SKU, barcode, template name, printer name, quantity and notes; saved products can be selected to prefill fields.
- Added search, date filters, label quantity/job/reprint summaries, reprint-activity counter, record deletion, CSV export and JSON backup/import.
- **Important:** records are manually entered. No actual print operation or automatic print-job capture/reprint command is connected yet; the reprint action only logs a reprint event/count.
- Verification: ZIP integrity and focused TS/TSX syntax checks performed. Full dependency typecheck/build and browser UI tests not run.

## Build 2.0.0 — Integrated Product-to-Label Workflow
- Create screen now offers a product + template workflow selector backed by local IndexedDB stores.
- Launching the workflow passes a product record and chosen template ID to Label Studio via sessionStorage.
- Designer creates a personal copy of the selected template and replaces supported placeholders with saved product fields (name, SKU/barcode, brand, purity, price, weights, size, color). Original template remains protected.
- This is a workflow integration milestone, not print-engine completion. No physical print command, printer discovery, or automatic print-history record is connected.
- Verification: source syntax validation and package ZIP integrity run; full typecheck/build and browser/device tests not confirmed.

## Known workflow notes
- `shop_name` placeholder currently falls back to product brand or “My Store”; shop settings are not implemented.
- `item_url` currently falls back to barcode/SKU/name as QR content; no product URL field exists.
- Product workflow makes a personal template copy each launch, so repeated runs can create duplicate copies.


## Build 2.1.0 — Universal Printer Engine Foundation
- Added platform-independent printer adapter contracts: connection kinds, device metadata, capabilities, raw jobs, job states, results and diagnostics.
- Added an adapter registry and explicit connection roadmap. No concrete hardware adapter is registered; USB, Bluetooth, LAN/Wi-Fi, OS driver and browser-print adapters remain unimplemented.
- Added sample command generators for TSPL, ZPL, EPL and receipt-oriented ESC/POS, with adjustable label size, text, barcode content and copies.
- Printer Setup now shows connection readiness and can preview/copy/download `.prn` sample text. Downloading a sample does not send it to hardware.
- Command samples are nominal 203-DPI/firmware-dependent examples; do not treat as certified driver output. ESC/POS sample is receipt-oriented.
- Verification: focused protocol tests passed; TS/TSX syntax checks passed; ZIP integrity passed. Full dependency typecheck/Vite build and real printer/device tests not run.


## Build 2.2.0 — Experimental USB connection
- Added WebUSB browser adapter: permission picker, authorized-device discovery, opening/selecting configuration, bulk OUT endpoint selection (prefers USB printer class), interface claim and raw command transfer.
- Printer setup UI includes device selection, connect/disconnect, protocol/label parameters and one-label test send.
- Important limitations: supported Chromium/secure context only; USB permission/device interface varies; many devices need vendor drivers or native bridges; only bulk OUT interfaces; transfer acceptance is not proof of physical print. Test label sends a real command when connected.
- Bluetooth BLE GATT experimental UI/adapter is now added in 2.3.0; classic SPP, LAN/Wi-Fi, OS-driver adapter, native Android USB and automatic protocol detection remain future work.
- Verification: ZIP integrity and TypeScript syntax validation performed; full build/typecheck and physical printer tests not performed in this environment.


## Build 2.3.0 — Experimental Bluetooth BLE GATT
- Added `src/adapters/printing/webBluetoothAdapter.ts`: Web Bluetooth authorization, authorized-device enumeration, configurable service/characteristic UUID normalization, GATT connect/disconnect, writable characteristic validation and conservative 20-byte chunk transfer.
- Added `src/modules/printers/BluetoothConnectionPanel.tsx` in Printer Setup: scan/authorize, UUID fields (default FFE0/FFE1), connect/disconnect, protocol sample test payload and transfer status.
- Adapter handles a GATT disconnect event and reports state to UI.
- **Limitations:** Web Bluetooth BLE GATT only. Classic Bluetooth SPP printers are not supported from this browser adapter; native Android bridge is still needed. Default UUIDs are common examples, not universal; printer-specific protocol/framing, MTU/flow control and acknowledgement are not implemented. Transfer success does not confirm physical print.
- Verification: UUID normalization tests added (4 assertions); source syntax and ZIP integrity checked. Full dependency typecheck/build and BLE hardware test are not run.


## Build 2.4.0 — Android Native Bluetooth Classic SPP Bridge (2026-11-30)
- Added optional Capacitor JS bridge contract with native plugin detection and UTF-8/raw bytes to Base64 conversion.
- Added Printer Setup panel for paired-device list, connect/disconnect and raw TSPL/ZPL/EPL/ESC-POS test payload send. Controls remain disabled in a browser-only build when the native plugin is absent.
- Added Android Kotlin plugin source for paired Bluetooth devices, RFCOMM Serial Port Profile connection, raw byte transmission and disconnect; included Bluetooth manifest permission declarations and integration README.
- **Not yet integrated:** this repository does not contain a Capacitor Android host/dependency/plugin registration, so the native bridge source is a scaffold and cannot execute from current PWA/browser build. Pairing is performed in Android Settings. No timeouts/reconnect/print acknowledgement or physical printer test yet.
- Verification: source syntax/ZIP integrity targeted; Kotlin compile and full app build not available without Android host/dependencies.


## Build 2.5.0 — Native Android Host + USB bridge (2026-11-30)
- Added Capacitor configuration and an Android Studio host scaffold with Gradle app/settings files, Android manifest, and `MainActivity` plugin registration for SPP and USB.
- Added Android USB Host plugin for device enumeration, Android permission prompt, first bulk OUT endpoint selection, connection and raw byte transfer/disconnect.
- Added TypeScript bridge and native USB printer panel in Printer Setup; native features are feature-gated when opened in a web browser.
- Added a focused base64 payload test (ASCII, Unicode and binary).
- Limitations: native build not compiled, Gradle wrapper not bundled, device detachment recovery/status/acknowledgement/device-specific USB setup not implemented. Must run install/build/cap sync and Android Studio build before treating as usable. Physical USB/Bluetooth tests are pending.

## Build 2.6.0 — Native LAN raw TCP printing scaffold (2026-11-30)
- Added Capacitor native plugin `MaxigoLanPrinter` for TCP socket connect/send/disconnect to user-specified host and port (default raw label-printer port 9100); socket I/O is serialized on a background executor and connect timeout is 5 seconds.
- Registered plugin in Android `MainActivity`; added JS bridge payload encoding/target validation and a Printer Setup panel with IP/hostname, port, TSPL/ZPL/EPL/ESC-POS sample generation, connect/disconnect and send controls.
- Added host/port and UTF-8/binary payload tests.
- Network discovery is not implemented. Printer must be on the same reachable network and support raw TCP at the configured port. Socket write success is not print acknowledgement. Browser build cannot access this native bridge.
- Verification: focused test source added (not executed because npm dependencies are absent); ZIP integrity checked. TypeScript compilation, Kotlin/Gradle build, Android install and physical LAN printer tests not run.


## Build 2.7.0 — Saved Printer Profiles
- Added local saved printer profile create/edit/delete, select/default, and JSON backup/import.
- Profiles capture connection kind, protocol, model/name, media dimensions/gap, rotation, X/Y offsets, density/speed, plus optional LAN host/port or Bluetooth device name.
- UI added to Printer Setup. Calibration remains a separate profile system and is not automatically linked.
- Data stored locally under `maxigo-printer-profiles-v1`.
- Profile persistence and UI source implemented; full npm build/typecheck and browser/device verification not run in this environment.


## Build 2.8.0 — Local Print Queue Manager
- Added `src/modules/printers/PrintQueue.tsx` under Printer Setup: create local jobs, copies, saved-profile association, protocol, optional command payload, status filters, cancel/re-queue, manually confirmed completion, delete and JSON backup.
- Added `src/modules/printers/printQueueModel.ts` for queue validation and lifecycle helpers. Queue limit 1,000 jobs; optional payload limit 64 KB.
- Storage: `localStorage` key `maxigo-print-queue-v1`.
- **Important:** queue does not transmit to printers; “queued” is local, retry only re-queues, and complete is a user confirmation. Not integrated with Designer/print adapters.
- Verification: 12 model assertions passed; TS/TSX syntax checks passed; ZIP integrity passed. Full typecheck/Vite build, browser testing and physical printer tests not run.
- Next: define a real print-job contract and integrate one verified transport end-to-end before exposing automatic sending.


## Build 2.9.0 — Real LAN queue transmission (implementation)
- Integrated Print Queue with the existing Android native TCP LAN bridge for saved LAN/Wi-Fi profiles.
- A queue job with manual raw payload sends exactly that payload; otherwise a simple command is generated from job title, profile label size/gap/density and copy count using selected TSPL/ZPL/EPL/ESC-POS protocol.
- Added sending, send-failed, sent-to-printer and confirmed-complete states, sent byte count/timestamp/message, retry/re-send with duplicate caution, and updated filtering/backup.
- Socket send success is **transmission only**, not confirmation that a label physically printed. No printer status/acknowledgement or job cancel at hardware level.
- USB and Bluetooth queue dispatch are not connected. Native LAN bridge availability is required.
- Focused queue model tests: 27 assertions pass; TS/TSX syntax checks and ZIP integrity pending. Full app typecheck, Android Gradle build, and LAN printer hardware tests not run.


## Build 3.0.0 — Designer Print Output
- Added `src/modules/label-studio/renderLabelCanvas.ts` shared raster renderer; output resolution 12 px/mm (~304.8 DPI).
- Renders visible text, wrapping, font settings, fill/stroke, rotations, Code 128 barcode and QR into one raster canvas at template dimensions.
- PNG export now uses this renderer.
- Label Studio Print opens the browser/OS print dialog with physical-mm-sized image pages; copies 1–100 are separate pages.
- User instruction: choose the matching media/page size, 100% / Actual size, and disable Fit-to-page.
- **Limitations:** raster output via browser, not a direct printer command. Font rendering differs from browser canvas; printer/page setup may scale or clip. Print Queue dispatch and automatic history are not connected. Actual physical output and barcode scanning are unverified.
- Verification: print raster helper 5 assertions; print queue model 27 assertions; source syntax transpile checks and ZIP integrity passed. Full typecheck/build not run because npm dependencies are not installed.

## Next milestone
Capture print invocation in Print Records, then route the same rendered output through queue/adapter contracts. Verify a physical label printer before claiming accurate production printing.


## Build 3.1.0 — Automatic print-attempt history
- Label Studio now persists a record when rendering succeeds and the print dialog is invoked; copies, design/template name, system-dialog destination, dimensions, timestamp and source are recorded.
- Records page labels these as `Designer print attempt`, shows label size, and CSV export includes source and dimensions. Import remains backward-compatible with older record backups.
- **Not confirmed:** dialog accepted, printer received data, or physical label printed. Product identity is not currently propagated from Create flow.
- Verification: model test 7 assertions passed; TypeScript transpile syntax checks passed for model, Records page and Designer; full npm typecheck/build, browser and physical printing tests not run.

## Next milestone
Propagate Product identity into print records, then route Designer raster output into the print queue with platform-specific output handling.
