export type TemplateCategory = 'Jewellery' | 'Garments' | 'Barcode & QR' | 'Shipping' | 'General'

export type LabelTemplate = {
  id: string
  name: string
  category: TemplateCategory
  widthMm: number
  heightMm: number
  gapMm?: number
  orientation?: 'portrait' | 'landscape'
  unit: 'mm'
  source: 'user' | 'official'
  createdAt: string
  updatedAt: string
  version: 1
  elements: LabelElement[]
}

export type LabelElementBase = { id: string; name?: string; visible?: boolean; xMm: number; yMm: number; widthMm: number; heightMm: number; rotationDeg?: number; locked?: boolean; fillColor?: string; strokeColor?: string; strokeWidthMm?: number; textColor?: string }

export type LabelElement = LabelElementBase & (
  | { type: 'text'; text: string; fontSizePt: number; bold?: boolean; textAlign?: 'left'|'center'|'right'; fontFamily?: string; letterSpacingPt?: number; lineHeight?: number; verticalAlign?: 'top'|'middle'|'bottom' }
  | { type: 'barcode'; value: string }
  | { type: 'qr'; value: string }
)

export function createBlankTemplate(name: string, widthMm: number, heightMm: number, category: TemplateCategory = 'General'): LabelTemplate {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    name: name.trim() || 'Untitled label',
    category,
    widthMm,
    heightMm,
    unit: 'mm',
    source: 'user',
    createdAt: now,
    updatedAt: now,
    version: 1,
    elements: []
  }
}

export const starterTemplates: LabelTemplate[] = [
  {
    id: 'starter-jewellery-38x12',
    name: 'Jewellery tag — 38 × 12 mm',
    category: 'Jewellery',
    widthMm: 38,
    heightMm: 12,
    unit: 'mm',
    source: 'official',
    createdAt: '2026-11-25T00:00:00.000Z',
    updatedAt: '2026-11-25T00:00:00.000Z',
    version: 1,
    elements: [
      { id: 'sample-name', type: 'text', text: '{{product_name}}', xMm: 2, yMm: 1, widthMm: 22, heightMm: 3, fontSizePt: 7, bold: true },
      { id: 'sample-weight', type: 'text', text: '{{weight}} g · {{purity}}', xMm: 2, yMm: 5, widthMm: 24, heightMm: 3, fontSizePt: 6 },
      { id: 'sample-code', type: 'barcode', value: '{{barcode}}', xMm: 25, yMm: 2, widthMm: 11, heightMm: 7 }
    ]
  },
  {
    id: 'starter-barcode-50x30',
    name: 'Product barcode — 50 × 30 mm',
    category: 'Barcode & QR',
    widthMm: 50,
    heightMm: 30,
    unit: 'mm',
    source: 'official',
    createdAt: '2026-11-25T00:00:00.000Z',
    updatedAt: '2026-11-25T00:00:00.000Z',
    version: 1,
    elements: [
      { id: 'starter-title', type: 'text', text: '{{product_name}}', xMm: 3, yMm: 2, widthMm: 44, heightMm: 5, fontSizePt: 10, bold: true },
      { id: 'starter-price', type: 'text', text: '{{price}}', xMm: 3, yMm: 9, widthMm: 30, heightMm: 5, fontSizePt: 9 },
      { id: 'starter-barcode', type: 'barcode', value: '{{barcode}}', xMm: 4, yMm: 16, widthMm: 42, heightMm: 10 }
    ]
  }
]
