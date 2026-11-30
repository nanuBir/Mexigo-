# Architecture Map (Initial)

## Boundaries
- `src/app`: application shell, routing, navigation, product-switcher UI.
- `src/modules/label-studio`: editor, canvas, object model, inspector, easy/advanced modes.
- `src/modules/templates`: catalog, template model, versions, mapping.
- `src/modules/products`: product data, barcode, imports.
- `src/modules/records`: print history, reprint.
- `src/modules/printers`: discovery UI, saved printers, calibration and profiles.
- `src/modules/subscription`: plans, entitlements UI.
- `src/modules/admin`: owner console, role-gated screens.
- `src/modules/analytics`: user/admin analytics.
- `src/modules/orders`: roll and custom order workflows.
- `src/modules/billora-switcher`: separate-product entry only; no shared business data.
- `src/core`: domain types, event contracts, error handling, configuration.
- `src/adapters/printing`: protocol/platform adapters.
- `src/services`: persistence, auth, sync, backup, telemetry, entitlement service.
- `src/shared`: design system, common UI, localization, utilities.

## Dependency rule
Modules depend on core contracts and shared primitives, not directly on each other's internal files. Cross-module work uses typed interfaces/events. Printer adapters implement the central print-adapter contract. Platform bridge code is isolated.

## Printer adapter contract (concept)
Each adapter should implement capabilities such as `isAvailable`, `discover`, `connect`, `disconnect`, `getCapabilities`, `submitJob`, `getJobStatus`, `cancelJob` (only when supported), and diagnostics. Unsupported methods return explicit capability errors rather than pretending to work.

## Data ownership
Local database is the working source for offline tasks. Cloud mirrors account-owned records. Official templates are versioned publisher-owned records; user copies are user-owned. Product data, printer profiles, print history, subscriptions and Billora data are separate collections/contexts.

## Error and state model
Use explicit states: idle, discovering, connecting, connected, submitting, printing, completed, failed, canceled, unknown. Persist a job ID and attempt ID. Avoid automatic retry if the adapter cannot determine whether the previous job reached the printer; show a duplicate-print warning.


## Printer Engine Foundation (2.1.0)
`src/adapters/printing/contracts.ts` defines the adapter boundary. Concrete adapters should implement availability, discovery, connect/disconnect, capability reporting, submit, status and optional cancel/diagnostics. `PrinterAdapterRegistry` stores registered implementations; the current registry is empty by design. Protocol sample generators are pure functions and do not imply a transport. Before production support, each adapter/protocol pair must be validated with actual printer models, firmware, media, density, calibration and duplicate-job handling.


## Experimental Bluetooth BLE adapter (2.3.0)
`webBluetoothAdapter.ts` uses the browser Web Bluetooth API for GATT peripherals with a known service UUID and writable characteristic UUID. It deliberately does not claim compatibility with Bluetooth Classic SPP printers. It sends UTF-8/raw data in 20-byte chunks as a conservative baseline; device-specific MTU, framing, flow control, response acknowledgement and model validation are future work.


## Native Android Classic Bluetooth SPP bridge (2.4.0)
A Capacitor plugin source scaffold exposes bonded-device listing, RFCOMM connect, Base64 raw payload send and disconnect through `MaxigoBluetoothSPP`. The Vite-only repository has no Android host or Capacitor dependency, so the plugin is not bundled or runtime available in this web build. UI feature-detects the native bridge and disables actions when absent. Integration, compilation, permissions and physical model tests remain required.
