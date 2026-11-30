export type ProductCategory = 'Jewellery' | 'Garments' | 'Retail' | 'Shipping' | 'Other'

export type ProductRecord = {
  id: string
  name: string
  category: ProductCategory
  sku: string
  barcode: string
  brand: string
  price: number | null
  description: string
  purity: string
  grossWeightG: number | null
  netWeightG: number | null
  stoneWeightG: number | null
  size: string
  color: string
  stockQty: number | null
  createdAt: string
  updatedAt: string
}

export type ProductInput = Omit<ProductRecord, 'id' | 'createdAt' | 'updatedAt'>

export function createProduct(input: ProductInput): ProductRecord {
  const now = new Date().toISOString()
  return { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now }
}

export function validateProduct(input: ProductInput): string | null {
  if (!input.name.trim()) return 'Product name is required.'
  if (input.price !== null && (!Number.isFinite(input.price) || input.price < 0)) return 'Price must be a valid non-negative number.'
  for (const [label, value] of [['Gross weight', input.grossWeightG], ['Net weight', input.netWeightG], ['Stone weight', input.stoneWeightG], ['Stock quantity', input.stockQty]] as const) {
    if (value !== null && (!Number.isFinite(value) || value < 0 || (label === 'Stock quantity' && !Number.isInteger(value)))) return `${label} must be a valid non-negative ${label === 'Stock quantity' ? 'whole number' : 'number'}.`
  }
  return null
}
