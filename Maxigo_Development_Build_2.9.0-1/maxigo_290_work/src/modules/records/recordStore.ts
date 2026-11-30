import type { PrintRecord } from './recordModel'
const DB_NAME = 'maxigo-print-records-local'
const DB_VERSION = 1
const STORE = 'printRecords'
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('This browser does not support local print history.'))
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' })
        store.createIndex('createdAt', 'createdAt', { unique: false })
        store.createIndex('productId', 'productId', { unique: false })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open print history database.'))
    request.onblocked = () => reject(new Error('Print history database is blocked. Close other Maxigo tabs and retry.'))
  })
}
export async function getPrintRecords(): Promise<PrintRecord[]> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly'); const request = tx.objectStore(STORE).getAll()
    request.onsuccess = () => resolve((request.result as PrintRecord[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)))
    request.onerror = () => reject(request.error ?? new Error('Could not load print records.'))
    tx.oncomplete = () => db.close(); tx.onabort = () => {db.close();reject(tx.error ?? new Error('History read failed.'))}
  })
}
export async function savePrintRecord(record: PrintRecord): Promise<void> {
  const db = await openDb()
  return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(record);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error??new Error('Could not save record.'))};tx.onabort=()=>{db.close();reject(tx.error??new Error('Save was cancelled.'))}})
}
export async function deletePrintRecord(id:string):Promise<void>{
  const db=await openDb()
  return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error??new Error('Could not delete record.'))};tx.onabort=()=>{db.close();reject(tx.error??new Error('Delete was cancelled.'))}})
}
export async function importPrintRecords(records:PrintRecord[]):Promise<number>{
 const db=await openDb()
 return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');const store=tx.objectStore(STORE);records.forEach(r=>store.put(r));tx.oncomplete=()=>{db.close();resolve(records.length)};tx.onerror=()=>{db.close();reject(tx.error??new Error('Import failed.'))};tx.onabort=()=>{db.close();reject(tx.error??new Error('Import was cancelled.'))}})
}
