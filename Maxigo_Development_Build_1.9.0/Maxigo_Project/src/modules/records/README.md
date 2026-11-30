# Print Records — Build 1.9.0

- `recordModel.ts`: manual print activity record shape, factory and validation.
- `recordStore.ts`: local IndexedDB database `maxigo-print-records-local`, CRUD and backup import.
- `RecordsPage.tsx`: manual history entry, saved-product selection, filtering, summary, reprint activity logging, CSV/JSON export and import.

**Important:** Actual print jobs are not connected to a printer pipeline yet. Entries are manually logged. The “Log reprint” button only increments a history counter; it does not send anything to a printer. Storage is device/browser-local and does not sync to cloud.
