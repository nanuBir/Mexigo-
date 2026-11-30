# Changelog

## Build 2.8.0 — Local Print Queue Manager (2026-11-30)
- Added local queue job creation with label/job name, copy count, selected saved printer profile, protocol and optional raw payload.
- Added queued, cancelled and user-confirmed-complete states, local retry/re-queue counter, terminal-job cleanup, deletion, filters and queue JSON backup.
- Payloads can be viewed/copied but are not sent; queue is not wired to USB/Bluetooth/LAN adapters or the label workflow. “Complete” is only a manual user confirmation.
- Queue stored in localStorage key `maxigo-print-queue-v1`, limit 1,000 jobs and 64 KB per payload.
- Verification: queue model tests (12 assertions), TS/TSX syntax transpile checks, ZIP integrity. Full TypeScript/Vite build and hardware tests not run.

## 2026-11-25 — Project control marker added
- Added `MAXIGO_AI.md` as the mandatory AI/developer entrypoint.
- Added project map, live status, task routing and safe-update workflow.
- Added clear project maturity warning: current starter is documentation/scaffold, not a complete app.
- Included official supplied brand assets in the starter repository.

## 2026-11-25 — Local templates milestone
- Added template schema with dimensions in mm, categories, official/user source, version and element records.
- Added IndexedDB v1 local store.
- Added two starter layouts (jewellery and barcode) as catalog seeds.
- Added create/save blank format form with dimension validation.
- Added category filtering, duplicate/copy and delete for user templates.
- Added library screen cards and persisted local records.
- Official starter templates are read-only and copied before customization.
- Template editing canvas remains unimplemented.

## 2026-11-25 — Phase 2 local template foundation
- Connected workspace template count to IndexedDB-backed template store.
- Added save support for label gap and orientation metadata.
- Connected new label format creation to local template persistence.
- Browser verification remains pending; no physical print capability is implied.

## 2026-11-25 — Label Studio canvas milestone
- Added a designer route from Create.
- Canvas uses physical mm dimensions with an adjustable zoom scale.
- Add text, barcode placeholder and QR placeholder objects.
- Drag objects on canvas and edit X/Y/width/height in mm.
- Edit text/value, font size, bold; duplicate and delete objects.
- Switch saved templates; official starter layouts are copied before editing.
- Local save through IndexedDB; grid and zoom controls.
- Barcode and QR are visual placeholders, not encoded/scannable output yet.
- Printing, exact physical screen calibration, snapping, multi-select, layers, undo/redo and import/export are not implemented.

## 2026-11-25 — Label Studio editing reliability (0.4)
- Added bounded (60 snapshots) undo/redo history for designer changes.
- Added Ctrl/Cmd+Z, Ctrl/Cmd+Y, Ctrl/Cmd+Shift+Z shortcuts.
- Added Ctrl/Cmd+D duplicate and Delete/Backspace remove shortcuts (when not typing in a field).
- Added optional 5 mm drag snapping and keyboard shortcut help in the inspector.
- Added toolbar disabled states for undo/redo.
- Build verification still pending due dependency installation timeout.


## 0.5.0 — 2026-11-25
- Added CODE128 barcode rendering preview (JsBarcode).
- Added QR code rendering preview (qrcode).
- Added text alignment and font-family properties.
- Extended template text element model with optional alignment/font fields.
- Added barcode/QR dependencies.
- Validation: full install/build and physical scan/print tests not run.


## 0.6.0 — PNG Export + Designer Reliability
- Added label PNG export from the canvas using physical-mm dimensions at 12 px/mm.
- Exports text, CODE128 barcode and QR elements to a raster image.
- Fixed missing `selectedElement` lookup in the Designer inspector, which prevented the component from compiling/rendering.
- PNG export is a preview asset, not a calibrated printer output.
- Runtime/build validation remains pending due dependency-install access.

## 0.7.0 — Object workflow
- Added Shift+click multi-selection in Label Studio.
- Added group dragging with label-boundary protection and optional grid snapping.
- Added multi-object copy/paste and delete, plus keyboard shortcuts.
- Added horizontal and vertical alignment commands for selected objects.
- Preserved the 0.6 PNG export, CODE128 barcode and QR rendering workflows.

## 0.8.0 — Object control milestone
- Added per-object rotation in 15-degree increments and exact degree entry.
- Added lock/unlock to protect an object from accidental movement and rotation.
- Added equal horizontal and vertical distribution for three or more selected objects.
- Kept rotation in PNG preview export as well as the on-canvas preview.
- Preserved multi-select, group movement, alignment, copy/paste, undo/redo, barcode/QR rendering and local template saving.
- Browser and TypeScript build verification pending in this environment; no printer compatibility is implied.


## 0.9.0 — Layers Panel & Stacking Order — 2026-11-25
- Added a live Layers panel listing every text, barcode and QR object, with the topmost layer shown first.
- Selecting a layer selects its object on the canvas and opens its existing properties.
- Added one-step layer up/down controls and Bring to Front / Send to Back actions.
- Layer reordering updates the saved template element order, so canvas stacking and PNG export follow the same order.
- Reordering is undoable/redoable and preserves each object's geometry, content, rotation and lock state.
- Existing 0.8 rotation, lock, distribution, multi-select, alignment, barcode/QR and PNG preview features retained.
- TypeScript/Vite build and browser/touch verification status recorded in docs/STATUS.md.


## 1.0.0 — Object Management — 2026-11-26
- Added optional per-object names for text, barcode and QR layers; unnamed legacy objects keep their automatic labels.
- Added layer visibility toggles in the layer list and inspector.
- Hidden layers are omitted from the canvas and PNG export while remaining available in the layer list for selection and restoration.
- Rename and visibility changes use the existing undo/redo snapshot history and are persisted with the template.
- Added clearer hidden-layer styling and larger touch targets on narrow screens.
- Existing 0.9 layer stacking and all earlier designer workflows retained.
- Validation status: see docs/STATUS.md; physical printer calibration and compatibility are not claimed.


## 1.1.0 — Object Styling — 2026-11-26
- Added per-object fill/background color for text, barcode and QR elements.
- Added border color and border width in millimetres.
- Added text color for text objects and foreground color for barcode/QR modules.
- Canvas preview and PNG export both render fill, border and foreground styling.
- Styling is stored on each element and participates in existing undo/redo and local template persistence.
- Legacy elements retain safe defaults; no migration is required.
- Build and browser verification status recorded in docs/STATUS.md.


## 1.2.0 — Advanced Typography — 2026-11-26
- Added per-text-object letter spacing in points.
- Added line spacing presets and top/middle/bottom vertical alignment.
- Added multiline word wrapping in the on-canvas text preview.
- Updated PNG preview export to apply line wrapping, letter spacing, line spacing and horizontal/vertical alignment.
- Typography fields are optional, preserving compatibility with older templates without a storage migration.
- Verification status and known text metric limitations recorded in `docs/STATUS.md`.


## 1.3.0 — Text Formatting Presets — 2026-11-26
- Added one-click Product Name, Price, Gold Weight, Purity and Small Metadata typography presets to the text inspector.
- Presets change font size, weight, alignment, font family, letter spacing, line spacing and vertical alignment only.
- Text content, object position/size, fill, border and foreground colors remain unchanged.
- Preset changes use the existing undo/redo history and need no template database migration.
- Build and device verification status is recorded in docs/STATUS.md.


## 1.5.0 — Precision Canvas & Object Controls
- Added adjustable snap increments (0.5/1/2/5 mm).
- Locked objects are protected from alignment operations.
- Preserved existing object geometry controls and multi-object tools.

## 1.6.0 — Printer Calibration
- Local printer/media calibration profiles with editable offsets and media size settings.
- Added calibration test-sheet preview and browser print.
- No direct hardware printing integration in this build.


## 1.7.0 — Professional Template Library — 2026-11-29
- Expanded protected official starter catalog to 19 ready-layout starters spanning Jewellery, Garments, Barcode & QR, Shipping and General.
- Added catalog search by name/category/dimensions; retained category chips.
- Starter designs use editable placeholders in the existing schema and can be copied to a user template.
- Official originals remain protected; no database migration.
- No automatic product-data binding, fold geometry or direct printing in this build.


## 2026-11-29 — Build 1.8.0 Local Product Database
- Added isolated IndexedDB product store, product record schema and validation.
- Added product CRUD form for jewelry and general item fields.
- Added searchable/category-filtered catalog, product summary cards, CSV export and JSON backup/import.
- Added Products navigation and Create-page shortcut.
- Existing templates DB and saved data were not changed.
- Product-to-template binding, sync and automated barcode generation remain future work.


## 1.9.0 — 2026-11-29
- Replaced placeholder Print History with local manual print activity records.
- Add records from saved products or enter details manually.
- Search, date filters, summary counts, reprint-activity counter, delete, CSV export and JSON backup/import.
- Dedicated IndexedDB store preserves existing product/template data.
- Reprint tracking is activity-only; printing and auto-history are not connected.


## 2.0.0 — Integrated Product-to-Label Workflow — 2026-11-29
- Added product/template selectors on Create screen using local product and template stores.
- Launch product workflow into Label Studio from selected product + template.
- Selected template is duplicated into a product-specific personal copy; starter and source templates remain protected.
- Supported placeholders are populated from saved product fields: product name, SKU, barcode, brand, purity, price, gross/net/stone weight, weight, size, color and item_url fallback.
- Added responsive workflow panel and updated app package/footer version.
- No physical printer execution or auto-recording is implied.


## 2.1.0 — Universal Printer Engine Foundation
- Added typed printer adapter contracts and adapter registry.
- Documented USB, Bluetooth, LAN, Wi-Fi, system-driver and browser adapter status.
- Added TSPL/ZPL/EPL/ESC-POS sample generators with command preview, copy and download.
- Integrated foundation panel into Printer Setup.
- No direct hardware printing/connectivity is implemented; sample commands are not certified for a particular model.


## 2.2.0 — Experimental USB connection
- WebUSB adapter for explicit device permission, authorized-device enumeration, interface claiming and raw bulk OUT transfers.
- Printer setup now includes USB connect/disconnect and one-label test sending via selected TSPL/ZPL/EPL/ESC-POS command.
- Added clear browser compatibility and hardware caveats.
- Not included: native Android USB bridge, Bluetooth, LAN/Wi-Fi, OS driver printing, model-level validation.


## 2.3.0 — Experimental BLE Bluetooth connection
- Added Web Bluetooth BLE GATT adapter for permission picker, authorized device discovery, configurable service/characteristic UUIDs, connection state and writable characteristic checks.
- Added Bluetooth panel in Printer Setup with command preview and raw test payload transmission.
- Conservative 20-byte chunk transfer and disconnect handling.
- Classic Bluetooth SPP, native Android bridge, device-specific protocol framing/flow control and physical printer testing remain unsupported. Transfer is not print acknowledgement.


## 2.4.0 — Native Bluetooth Classic SPP Bridge Scaffold
- Added optional Capacitor bridge detection and base64 payload helper.
- Added SPP Printer Setup panel for native paired device listing, connection, test send and disconnect.
- Added Android Kotlin RFCOMM plugin source and permission manifest plus integration guide.
- Web builds show native bridge unavailable; no native host/plugin is bundled.
- Native compilation and real printer validation remain pending.


## 2.5.0 — Native Android Host + USB bridge
- Added Capacitor Android host scaffold and plugin registration for native SPP and USB printer bridges.
- Added USB host discovery, permission request, bulk OUT transfer and test payload UI.
- Added native USB byte encoding tests and Android setup guide.
- Native APK and hardware verification remain pending.

## 2.6.0 — Native LAN / Wi-Fi raw TCP bridge scaffold
- Added Android Capacitor TCP socket bridge with configurable host/port, connection timeout, raw payload send and disconnect.
- Added JS bridge, host/port validation, byte encoding tests, and Printer Setup panel with TSPL/ZPL/EPL/ESC-POS sample test send.
- Registered plugin in Android MainActivity. No LAN printer discovery, status acknowledgement, retries, or physical verification yet.


## 2.7.0
- Added saved printer profiles with local CRUD, default profile selection and JSON import/export.
- Profile stores connection/protocol, media dimensions, gap, rotation, offsets, density, speed, and optional network/Bluetooth identifiers.
- Integrated into Printer Setup; connection is not implied by saved configuration.


## 2.9.0 — LAN queue transmission
- Print Queue now sends queued raw payloads through saved LAN/Wi-Fi printer profiles using the Android TCP bridge.
- Auto-generates basic protocol payloads when no manual payload is provided.
- Tracks sending, failed, transmitted (not print-confirmed), and user-confirmed printed statuses.
- Retry/re-send actions show duplicate-label caution.
- Only LAN/Wi-Fi dispatch is integrated; USB/Bluetooth dispatch, printer acknowledgements and physical tests remain pending.


## 3.0.0 — Designer print output (2026-11-30)
- Added a shared label raster renderer at 12 px/mm (approximately 304.8 DPI), rendering text, fills, borders, rotations, QR codes and Code 128 barcodes from the saved template element geometry.
- Label Studio now offers a Print button and copies input (1–100); each copy is emitted as a separate page image in the browser print dialog.
- Print image is sized in physical millimetres and the user is instructed to choose the matching media size and 100% / Actual Size, with Fit-to-page disabled.
- PNG export now uses the same renderer to reduce mismatch between PNG and print output.
- **Limitations:** raster/browser print, not native printer-language output; browser and OS driver must be configured for the label stock; fonts may vary; physical dimensions, barcode readability and printer accuracy not verified. Does not dispatch through Print Queue or automatically create history.
- Verification: focused raster dimensions test (5 assertions), queue model test (27 assertions), TypeScript/TSX transpile syntax checks and ZIP integrity. Full typecheck/build and physical print test not run (dependencies unavailable).


## 3.1.0 — Automatic print-attempt records (2026-11-30)
- Label Studio creates a history record when render succeeds and the system print dialog is invoked.
- Record captures design/template name, copy count, dialog destination, label dimensions, source and timestamp.
- History differentiates automatic Designer attempts from manual entries; CSV includes source and dimensions. Import remains compatible with older backups.
- Records represent dialog invocation only, not confirmed printing. Product association and queue integration remain pending.
- Verification: 7 model assertions and syntax transpile checks passed; full build and physical printer test not run.


## 3.2.0 — Product-linked print history (2026-11-30)
- Preserve product context in Designer after launching from Create.
- Automatic print attempt history now includes product ID, name, SKU and barcode.
- History UI shows linked-product context and CSV exports product ID.
- No database migration; queue/raster integration intentionally deferred pending a real output contract.
