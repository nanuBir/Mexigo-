# Maxigo architecture (v0.1.0)

## Module map
| Folder | Job | Depends on |
| --- | --- | --- |
| src/app | Shell: header, bottom nav, drawer, splash, wiring | core, data, features |
| src/core | Types and units (mm) | none |
| src/data | Dexie database, settings, schema versions | core |
| src/assets/templates | Template JSON (roll profile + fields + elements) | core types |
| src/features/templates | Catalog and category filter | core |
| src/features/designer | Create page (easy mode). Advanced canvas mode goes here later | core, print |
| src/features/print | Renderer (mm to pixels), preview, PNG/PDF export, printer page | core |
| src/features/records | Saved prints and reprint | data |
| src/features/home | Home screen | data |
| src/features/subscription | Plans config and plans page | none |

To add a template: append to templates.json. To add a printer language: add a driver under src/features/print/drivers (planned).

## Data
- Local first (IndexedDB). Firebase sync is planned and must write per-user per-day documents, not per print.
- Template copies a user makes are stored separately from the shipped templates; shipped ones are never edited.

## Roadmap
- 0.1.0 shell, templates, form + live preview, PNG/PDF export, local records, PWA.
- 0.2 designer (rulers, inline text edit), items + barcode database, backup restore.
- 0.3 Capacitor build, Bluetooth/USB/LAN printing (TSPL, ZPL, ESC/POS), calibration wizard.
- 0.4 Firebase auth, sync, plans enforcement, one active device per account.
- Later: Admin dashboard, payments, Google Sheets, Billora workspace.
