# Products — Build 1.8.0

- `productModel.ts`: ProductRecord/ProductInput types, creation and basic validation.
- `productStore.ts`: isolated IndexedDB database `maxigo-products-local`, store `products`, with list/save/delete/import.
- `ProductsPage.tsx`: local CRUD screen, search/category filtering, CSV export and JSON backup/import.

Data stays in the browser/device. It is not cloud synced. Product records are not yet connected to template placeholder binding or barcode generation. JSON import merges/overwrites by record ID; CSV is export-only in this milestone.
