# Printers

- `PrinterCalibration.tsx`: local calibration profile/test-sheet browser print. No hardware connection.
- `PrinterEngineFoundation.tsx`: protocol sample preview/copy/download and connection roadmap. Sample files are not sent to devices.
- `src/adapters/printing/contracts.ts`: adapter API contract.
- `src/adapters/printing/registry.ts`: adapter registry and current implementation status.
- `src/adapters/printing/protocols.ts`: TSPL, ZPL, EPL and ESC/POS sample command generators.

No USB, Bluetooth, LAN/Wi-Fi, OS-driver, or direct label print adapter is implemented/registered yet. Validate protocol samples against device-specific manuals and real hardware before use.

- `UsbConnectionPanel.tsx` (Build 2.2.0): experimental WebUSB picker, authorized-device listing, interface claim, bulk OUT raw command transfer, and one-label test send. Requires HTTPS/localhost and compatible Chromium. Transfer accepted does not confirm print.
- `src/adapters/printing/webUsbAdapter.ts`: browser USB adapter implementing the platform-neutral contract. It attempts bulk OUT endpoints, preferring USB printer class interfaces. It is not a native Android USB service and does not support every printer.

Build 2.2.0 USB support is experimental; Bluetooth, LAN/Wi-Fi, OS drivers, native Android USB and cross-platform printer discovery are still not implemented.

- `NativeLanConnectionPanel.tsx` (Build 2.6.0): Android native TCP socket connection to configurable IP/hostname and port, raw protocol test payload. Requires the Capacitor native bridge; no LAN scanning or printer status acknowledgement.
- `src/adapters/printing/nativeLanBridge.ts` and Android `MaxigoLanPrinterPlugin.kt`: bridge API, payload conversion, host/port validation, socket connection and raw send.


- `PrintQueue.tsx` (Build 2.8.0): local queue creation/management, saved profile reference, copies, optional command payload, filters, re-queue/cancel and user-confirmed completion, JSON backup.
- `printQueueModel.ts`: pure queue validation and state transitions.
- **Not a live print queue:** no adapter transmission, automatic status or Designer integration yet. User-confirmed completion is manually recorded. LocalStorage limit: 1,000 jobs, payload 64 KB each.
