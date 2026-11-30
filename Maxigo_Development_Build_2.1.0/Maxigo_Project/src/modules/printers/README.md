# Printers

- `PrinterCalibration.tsx`: local calibration profile/test-sheet browser print. No hardware connection.
- `PrinterEngineFoundation.tsx`: protocol sample preview/copy/download and connection roadmap. Sample files are not sent to devices.
- `src/adapters/printing/contracts.ts`: adapter API contract.
- `src/adapters/printing/registry.ts`: adapter registry and current implementation status.
- `src/adapters/printing/protocols.ts`: TSPL, ZPL, EPL and ESC/POS sample command generators.

No USB, Bluetooth, LAN/Wi-Fi, OS-driver, or direct label print adapter is implemented/registered yet. Validate protocol samples against device-specific manuals and real hardware before use.
