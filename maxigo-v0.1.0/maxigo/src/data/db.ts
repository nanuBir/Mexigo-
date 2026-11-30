import Dexie, { type Table } from 'dexie';
import type { Values } from '../core/types';

export interface PrintRecord { id?: number; templateId: string; templateName: string; values: Values; copies: number; createdAt: number }
class MaxigoDB extends Dexie {
  records!: Table<PrintRecord, number>;
  settings!: Table<{ key: string; value: string }, string>;
  constructor() {
    super('maxigo');
    // Schema changes need a new version() here plus an upgrade step. Never edit version 1 in place.
    this.version(1).stores({ records: '++id,templateId,createdAt', settings: 'key' });
  }
}
export const db = new MaxigoDB();
export const getShop = async () => (await db.settings.get('shop'))?.value ?? '';
export const setShop = (value: string) => db.settings.put({ key: 'shop', value });
