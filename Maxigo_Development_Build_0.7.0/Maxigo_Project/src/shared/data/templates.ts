export type LabelTemplate = {
  id: string
  name: string
  category: string
  widthMm: number
  heightMm: number
  gapMm: number
  orientation: 'portrait' | 'landscape'
  createdAt: string
  updatedAt: string
  source: 'user'
}

const DB_NAME = 'maxigo-local'
const DB_VERSION = 1
const STORE = 'templates'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('This browser does not support local database storage.'))
      return
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' })
        store.createIndex('updatedAt', 'updatedAt')
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open local database.'))
  })
}

export async function listTemplates(): Promise<LabelTemplate[]> {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAll()
    request.onsuccess = () => {
      db.close()
      resolve((request.result as LabelTemplate[]).sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)))
    }
    request.onerror = () => { db.close(); reject(request.error) }
  })
}

export async function saveTemplate(input: Omit<LabelTemplate, 'id' | 'createdAt' | 'updatedAt' | 'source'>): Promise<LabelTemplate> {
  const db = await openDatabase()
  const now = new Date().toISOString()
  const item: LabelTemplate = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    source: 'user',
  }
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readwrite').objectStore(STORE).add(item)
    request.onsuccess = () => { db.close(); resolve(item) }
    request.onerror = () => { db.close(); reject(request.error ?? new Error('Could not save template.')) }
  })
}

export async function removeTemplate(id: string): Promise<void> {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readwrite').objectStore(STORE).delete(id)
    request.onsuccess = () => { db.close(); resolve() }
    request.onerror = () => { db.close(); reject(request.error) }
  })
}
