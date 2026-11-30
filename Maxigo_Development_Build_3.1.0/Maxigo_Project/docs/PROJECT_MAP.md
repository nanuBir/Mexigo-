# MAXIGO PROJECT MAP
This is the quick locator. Use it to jump to the relevant area; do not search every file by default.

## Root
- `MAXIGO_AI.md` — AI entrypoint, task routing, safe-change rules. **Read first.**
- `README.md` — short project overview and setup entry.
- `CHANGELOG.md` — human-readable change history.
- `docs/MASTER_MANUAL.md` — product requirements/specification.
- `docs/ARCHITECTURE.md` — boundaries and contracts.
- `docs/PROJECT_MAP.md` — this file; module/file locator.
- `docs/STATUS.md` — live progress and next task.
- `docs/WORKFLOW.md` — task lifecycle and safe development.
- `assets/` — brand assets. Treat supplied logos as approved source assets; don't alter without approval.

## Source map (starter layout)
| Area | Directory | Responsibility | Status |
|---|---|---|---|
| App shell | `src/app/` | responsive shell, navigation, theme, placeholder screens | IN PROGRESS |
| Label Studio | `src/modules/label-studio/` | canvas/editor/easy & advanced modes | IN PROGRESS |
| Templates | `src/modules/templates/` | template catalog, versions, mappings | PLANNED |
| Product data | `src/modules/products/` | item records, barcode, imports | PLANNED |
| Print records | `src/modules/records/` | history, reprint | PLANNED |
| Printers | `src/modules/printers/` | discovery UX, profiles, calibration | PLANNED |
| Subscription | `src/modules/subscription/` | plans and entitlements UI | PLANNED |
| Admin | `src/modules/admin/` | owner/admin tools and roles | PLANNED |
| Analytics | `src/modules/analytics/` | usage/business insights | PLANNED |
| Orders | `src/modules/orders/` | consumable and custom roll workflow | PLANNED |
| Billora switcher | `src/modules/billora-switcher/` | separate product entry/access | PLANNED |
| Core | `src/core/` | domain models, contracts, errors, config | PLANNED |
| Print adapters | `src/adapters/printing/` | printer protocols and experimental browser USB/BLE transports | IN PROGRESS |
| Services | `src/services/` | storage, auth, sync, backup, entitlements | PLANNED |
| Shared | `src/shared/` | design system, reusable UI, utilities | PLANNED |
| Tests | `tests/` | automated and manual test evidence | PLANNED |

## How to update this map
Only update after verifying real files. Add file-level links for implemented modules (entry file, public API, tests, data model). Keep the table compact and accurate. Mark moved/deleted paths with a date and migration note rather than silently removing important history.
## Template subsystem\n- `src/modules/templates/templateModel.ts`: versioned template shape and starter catalog.\n- `src/modules/templates/templateStore.ts`: IndexedDB persistence.\n- `src/modules/templates/TemplateForm.tsx`: validated create form.\n
- `src/modules/label-studio/Designer.tsx`: MVP designer canvas, toolbar, object inspector and local save.

## Label Studio current implementation
- `src/modules/label-studio/Designer.tsx`: canvas, object editing, local save, undo/redo, shortcuts and optional 5 mm snapping. Barcode/QR are still mock visuals.


### Label Studio additions (0.6)
- `src/modules/label-studio/Designer.tsx`: `exportPNG()` renders label elements onto a browser canvas and downloads a PNG. Uses 12 px/mm output scale. The same module derives `selectedElement` for inspector UI.


## Label Studio current implementation (Build 1.2.0)
- `src/modules/label-studio/Designer.tsx`: Label Studio canvas, object inspector, typography controls, PNG preview export, object/layer editing and local save.
- `src/modules/templates/templateModel.ts`: optional typography and appearance fields on `LabelElement`; no IndexedDB schema migration required for these optional fields.

### Label Studio (Build 1.3.0)
- `src/modules/label-studio/Designer.tsx`: quick typography preset selector for product title, price, gold weight, purity and metadata.


### Printer Calibration (Build 1.6.0)
- `src/modules/printers/PrinterCalibration.tsx`: local calibration profiles and printable calibration sheet, embedded in Printer Setup.
- Profile storage is localStorage (`maxigo-printer-calibration-v1`); no adapter or printer connection is implied.


### Template Library (Build 1.7.0)
- `src/modules/templates/templateModel.ts`: protected starter definitions (19 layouts) and label element schema.
- `src/modules/templates/templateStore.ts`: IndexedDB local templates, protected starter retrieval, copy-on-customize and user deletion.
- `src/modules/templates/TemplateForm.tsx`: create blank custom formats.
- `src/app/App.tsx` (`TemplatesPage`): category filter, search, cards, copy/delete workflow.
- `src/shared/styles/global.css`: template library search styles.


### Products (Build 1.8.0)
- `src/modules/products/productModel.ts`: product record types, creation and validation.
- `src/modules/products/productStore.ts`: isolated IndexedDB database/store and import persistence.
- `src/modules/products/ProductsPage.tsx`: local product catalog, form CRUD, search/category filters, JSON backup/import and CSV export.
- `src/app/App.tsx`: Products route/navigation and Create-page shortcut.
- `src/shared/styles/global.css`: responsive catalog and form styles.


### Print records (Build 1.9.0)
- `src/modules/records/recordModel.ts`: manual activity record schema, factory and validation.
- `src/modules/records/recordStore.ts`: separate local IndexedDB storage and import.
- `src/modules/records/RecordsPage.tsx`: history screen, manual logging, search/date filtering, reprint counter, CSV/JSON export/import.
- `src/app/App.tsx`: records route uses the module page.
- `src/shared/styles/global.css`: responsive records UI.


### Integrated workflow (Build 2.0.0)
- `src/app/App.tsx` (`CreatePage`): selects saved product and template, stores launch payload and navigates to Designer.
- `src/modules/label-studio/Designer.tsx`: reads workflow launch payload, duplicates the chosen template to protect originals, and fills supported placeholders before opening the canvas.
- `src/modules/products/productStore.ts` and `src/modules/templates/templateStore.ts`: existing local stores consumed by the workflow; schemas unchanged.


### Printer engine foundation (Build 2.1.0)
- `src/adapters/printing/contracts.ts`: typed connection, protocol, device, capabilities, raw job, state, result and diagnostics contracts.
- `src/adapters/printing/registry.ts`: adapter registry and explicit connection implementation roadmap; no physical adapter is currently registered.
- `src/adapters/printing/protocols.ts`: sample command generators for TSPL, ZPL, EPL and ESC/POS.
- `src/modules/printers/PrinterEngineFoundation.tsx`: command preview/copy/download and connection status panel.
- `tests/printer-protocols.test.ts`: focused protocol generation assertions.


### USB connection preview (Build 2.2.0)
- `src/adapters/printing/webUsbAdapter.ts`: experimental WebUSB implementation using user permission, device config/interface selection, bulk OUT transfer.
- `src/modules/printers/UsbConnectionPanel.tsx`: connection UI and one-label test command sender.
- Physical print confirmation is not available; this adapter remains experimental pending model tests.


### Bluetooth connection preview (Build 2.3.0)
- `src/adapters/printing/webBluetoothAdapter.ts`: experimental Web Bluetooth BLE GATT adapter; normalizes UUIDs, discovers authorized devices, connects to service/characteristic and transmits chunked data.
- `src/modules/printers/BluetoothConnectionPanel.tsx`: Printer Setup BLE scan/authorization, service/characteristic setup, connection and test payload panel.
- `tests/bluetooth-uuid.test.ts`: UUID normalization test assertions.


### Native Bluetooth Classic SPP bridge (Build 2.4.0)
- `src/adapters/printing/nativeBluetoothSppBridge.ts`: optional Capacitor plugin detection and UTF-8/base64 payload conversion.
- `src/modules/printers/NativeBluetoothSppPanel.tsx`: paired device list, connect/disconnect, protocol test payload and status; native-only feature gating.
- `src/adapters/native/android/src/main/java/com/maxigo/printer/MaxigoBluetoothSppPlugin.kt`: Android RFCOMM plugin source.
- `src/adapters/native/android/src/main/AndroidManifest.xml`: Bluetooth permissions; host integration is still required.
- `src/adapters/native/android/README.md`: host integration instructions and limitations.


### Android host integration (Build 2.5.0)
- `capacitor.config.ts`: Capacitor app identity and web output path.
- `android/`: Android Studio host scaffold, app manifest, MainActivity plugin registration and Gradle configuration.
- `src/adapters/native/android/src/main/java/com/maxigo/printer/MaxigoUsbPrinterPlugin.kt`: Android USB host permission/open/bulk send bridge.
- `src/adapters/printing/nativeUsbBridge.ts`: JS bridge contract and byte-to-base64 helper.
- `src/modules/printers/NativeUsbConnectionPanel.tsx`: native USB discovery/connect/test-send panel in Printer Setup.

### Native LAN raw TCP bridge (Build 2.6.0)
- `src/adapters/printing/nativeLanBridge.ts`: optional Capacitor plugin contract, byte-to-Base64 encoding and host/port validation.
- `src/modules/printers/NativeLanConnectionPanel.tsx`: Android-only raw TCP host/port connection and protocol test payload UI.
- `src/adapters/native/android/src/main/java/com/maxigo/printer/MaxigoLanPrinterPlugin.kt`: native TCP socket plugin, connection/send/disconnect methods.
- `android/app/src/main/java/com/maxigo/app/MainActivity.java`: registers native LAN plugin.
- `tests/native-lan-bridge.test.ts`: target validation and payload encoding assertions.

### Saved Printer Profiles (Build 2.7.0)
- `src/modules/printers/PrinterProfiles.tsx`: local profile CRUD, default selection, connection/protocol/media/offset/density/speed settings, optional LAN endpoint or Bluetooth device name, JSON import/export.
- `src/app/App.tsx` (`PrintersPage`): embeds profiles alongside connection panels and calibration.
- `src/shared/styles/global.css`: responsive profile screen.
- Storage: `localStorage` key `maxigo-printer-profiles-v1`; profile data does not imply a live connection.


### Local print queue (Build 2.8.0)
- `src/modules/printers/PrintQueue.tsx`: local queue persistence, filters, backup, cancellation, send/retry through native LAN bridge, and user-confirmed printed state; socket transmission is not print acknowledgement.
- `src/modules/printers/printQueueModel.ts`: queue types, validation and pure lifecycle helpers.
- `tests/print-queue-model.test.cjs`: queue lifecycle and input assertions.
- Storage: `localStorage` key `maxigo-print-queue-v1`; queue does not send jobs to hardware.


### Build 3.0.0 Print Output
- `src/modules/label-studio/renderLabelCanvas.ts`: shared browser canvas raster renderer and mm-to-pixel dimensions helper; text/barcode/QR/rotation support.
- `src/modules/label-studio/Designer.tsx`: PNG export and print copies button; creates print-only raster pages for browser/OS print dialog.
- `src/shared/styles/global.css`: physical-mm print page styling, screen-hidden print root.
- `tests/print-raster-dimensions.test.cjs`: raster resolution and common label-size assertions.


### Automatic print attempt records (Build 3.1.0)
- `src/modules/label-studio/Designer.tsx`: saves a local record immediately before opening the OS print dialog, after successful render.
- `src/modules/records/recordModel.ts`: source marker and optional media dimensions; legacy manual records remain supported.
- `src/modules/records/RecordsPage.tsx`: source badge, media dimensions and expanded CSV columns.
- `tests/print-record-model.test.cjs`: model validation and source/dimension assertions.
