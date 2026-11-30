import type { ProductRecord } from './productModel'

const DB_NAME = 'maxigo-products-local'
const DB_VERSION = 1
const STORE = 'products'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('This browser does not support local product storage.'))
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' })
        store.createIndex('updatedAt', 'updatedAt', { unique: false })
        store.createIndex('sku', 'sku', { unique: false })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open product database.'))
    request.onblocked = () => reject(new Error('Product database is blocked by another tab. Close other Maxigo tabs and retry.'))
  })
}

function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(db => new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const req = action(tx.objectStore(STORE))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error ?? new Error('Product database operation failed.'))
    tx.onabort = () => reject(tx.error ?? new Error('Product database transaction aborted.'))
    tx.oncomplete = () => db.close()
  }))
}

export async function getProducts(): Promise<ProductRecord[]> {
  const records = await run('readonly', store => store.getAll()) as ProductRecord[]
  return records.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}
export async function saveProduct(product: ProductRecord): Promise<void> { await run('readwrite', store => store.put(product)) }
export async function removeProduct(id: string): Promise<void> { await run('readwrite', store => store.delete(id)) }
export async function importProducts(records: ProductRecord[]): Promise<number> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    records.forEach(record => store.put(record))
    tx.oncomplete = () => { db.close(); resolve(records.length) }
    tx.onerror = () => { db.close(); reject(tx.error ?? new Error('Import failed.')) }
    tx.onabort = () => { db.close(); reject(tx.error ?? new Error('Import was cancelled.')) }
  })
}
