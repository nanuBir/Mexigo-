import type { LabelTemplate } from './templateModel'
import { starterTemplates } from './templateModel'

const DB_NAME = 'maxigo-local'
const DB_VERSION = 1
const STORE = 'templates'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('This browser does not support local database storage.'))
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' })
        store.createIndex('updatedAt', 'updatedAt', { unique: false })
        store.createIndex('source', 'source', { unique: false })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open local database.'))
    request.onblocked = () => reject(new Error('Database upgrade is blocked by another open Maxigo tab. Close other tabs and retry.'))
  })
}

async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const request = run(tx.objectStore(STORE))
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Local database operation failed.'))
    tx.onabort = () => reject(tx.error ?? new Error('Database transaction aborted.'))
    tx.oncomplete = () => db.close()
  })
}

export async function getAllTemplates(): Promise<LabelTemplate[]> {
  const saved = await withStore('readonly', store => store.getAll())
  const local = saved as LabelTemplate[]
  const localOfficialIds = new Set(local.filter(t => t.source === 'official').map(t => t.id))
  return [...starterTemplates.filter(t => !localOfficialIds.has(t.id)), ...local]
    .sort((a,b) => a.source === b.source ? b.updatedAt.localeCompare(a.updatedAt) : a.source === 'official' ? -1 : 1)
}

export async function saveTemplate(template: LabelTemplate): Promise<void> {
  await withStore('readwrite', store => store.put(template))
}

export async function deleteTemplate(id: string): Promise<void> {
  const template = await getTemplate(id)
  if (!template) return
  if (template.source === 'official') throw new Error('Official templates cannot be deleted. Make a personal copy to customize.')
  await withStore('readwrite', store => store.delete(id))
}

export async function getTemplate(id: string): Promise<LabelTemplate | undefined> {
  const saved = await withStore('readonly', store => store.get(id)) as LabelTemplate | undefined
  return saved ?? starterTemplates.find(t => t.id === id)
}

export async function duplicateTemplate(id: string): Promise<LabelTemplate> {
  const original = await getTemplate(id)
  if (!original) throw new Error('Template was not found.')
  const copy: LabelTemplate = {
    ...original,
    id: crypto.randomUUID(),
    name: `${original.name} (Copy)`,
    source: 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    elements: original.elements.map(el => ({ ...el, id: crypto.randomUUID() }))
  }
  await saveTemplate(copy)
  return copy
}
