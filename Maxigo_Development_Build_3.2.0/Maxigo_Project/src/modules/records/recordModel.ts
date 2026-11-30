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
  source: 'manual' | 'designer-print-dialog' | 'native-send'
  labelWidthMm?: number | null
  labelHeightMm?: number | null
}
export type PrintRecordInput = Omit<PrintRecord, 'id' | 'createdAt' | 'reprintCount' | 'lastReprintAt' | 'source' | 'labelWidthMm' | 'labelHeightMm'> & Partial<Pick<PrintRecord, 'source' | 'labelWidthMm' | 'labelHeightMm'>>
export function createPrintRecord(input: PrintRecordInput): PrintRecord {
  return { ...input, source: input.source ?? 'manual', id: crypto.randomUUID(), createdAt: new Date().toISOString(), reprintCount: 0, lastReprintAt: null }
}
export function validatePrintRecord(input: PrintRecordInput): string | null {
  if (!input.productName.trim()) return 'Product or label name is required.'
  if (!Number.isInteger(input.quantity) || input.quantity < 1) return 'Quantity must be a whole number of at least 1.'
  if (input.labelWidthMm != null && (!Number.isFinite(input.labelWidthMm) || input.labelWidthMm <= 0)) return 'Label width must be greater than zero.'
  if (input.labelHeightMm != null && (!Number.isFinite(input.labelHeightMm) || input.labelHeightMm <= 0)) return 'Label height must be greater than zero.'
  return null
}
