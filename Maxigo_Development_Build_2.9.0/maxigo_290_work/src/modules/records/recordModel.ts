export type PrintRecord = {
  id: string
  productId: string | null
  productName: string
  sku: string
  barcode: string
  templateName: string
  printerName: string
  quantity: number
  reprintCount: number
  notes: string
  createdAt: string
  lastReprintAt: string | null
  source: 'manual'
}
export type PrintRecordInput = Omit<PrintRecord, 'id' | 'createdAt' | 'reprintCount' | 'lastReprintAt' | 'source'>
export function createPrintRecord(input: PrintRecordInput): PrintRecord {
  return { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString(), reprintCount: 0, lastReprintAt: null, source: 'manual' }
}
export function validatePrintRecord(input: PrintRecordInput): string | null {
  if (!input.productName.trim()) return 'Product or label name is required.'
  if (!Number.isInteger(input.quantity) || input.quantity < 1) return 'Quantity must be a whole number of at least 1.'
  return null
}
