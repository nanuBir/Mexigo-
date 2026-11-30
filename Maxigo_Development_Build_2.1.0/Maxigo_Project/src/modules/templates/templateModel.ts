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

const STARTER_DATE = '2026-11-29T00:00:00.000Z'

function starter(id: string, name: string, category: TemplateCategory, widthMm: number, heightMm: number, elements: LabelElement[]): LabelTemplate {
  return { id, name, category, widthMm, heightMm, unit: 'mm', source: 'official', createdAt: STARTER_DATE, updatedAt: STARTER_DATE, version: 1, elements }
}

function jewelleryStrip(id: string, widthMm: number, heightMm: number): LabelTemplate {
  const barcodeX = Math.round(widthMm * 0.66 * 10) / 10
  return starter(`starter-jewellery-${widthMm}x${heightMm}`, `Jewellery · Tag ${widthMm} × ${heightMm} mm`, 'Jewellery', widthMm, heightMm, [
    { id: `${id}-name`, type: 'text', text: '{{product_name}}', xMm: 2, yMm: 1, widthMm: barcodeX - 3, heightMm: 3, fontSizePt: 6, bold: true },
    { id: `${id}-detail`, type: 'text', text: '{{purity}} · {{weight}} g', xMm: 2, yMm: 5, widthMm: barcodeX - 3, heightMm: 3, fontSizePt: 5.5 },
    { id: `${id}-code`, type: 'barcode', value: '{{barcode}}', xMm: barcodeX, yMm: 1, widthMm: widthMm - barcodeX - 2, heightMm: heightMm - 2 }
  ])
}

export const starterTemplates: LabelTemplate[] = [
  starter('starter-jewellery-38x12', 'Jewellery · Compact tag 38 × 12 mm', 'Jewellery', 38, 12, [
    { id: 'j38-name', type: 'text', text: '{{product_name}}', xMm: 2, yMm: 1, widthMm: 22, heightMm: 3, fontSizePt: 7, bold: true },
    { id: 'j38-weight', type: 'text', text: '{{weight}} g · {{purity}}', xMm: 2, yMm: 5, widthMm: 24, heightMm: 3, fontSizePt: 6 },
    { id: 'j38-code', type: 'barcode', value: '{{barcode}}', xMm: 26, yMm: 2, widthMm: 10, heightMm: 7 }
  ]),
  starter('starter-jewellery-90x12', 'Jewellery · Long tag 90 × 12 mm', 'Jewellery', 90, 12, [
    { id: 'j90-name', type: 'text', text: '{{shop_name}}', xMm: 2, yMm: 1, widthMm: 23, heightMm: 3, fontSizePt: 6, bold: true },
    { id: 'j90-details', type: 'text', text: '{{product_name}}  {{purity}}  {{weight}} g', xMm: 2, yMm: 5, widthMm: 54, heightMm: 4, fontSizePt: 6 },
    { id: 'j90-code', type: 'barcode', value: '{{barcode}}', xMm: 61, yMm: 2, widthMm: 27, heightMm: 8 }
  ]),
  jewelleryStrip('j90x15', 90, 15),
  jewelleryStrip('j92x12', 92, 12),
  jewelleryStrip('j92x15', 92, 15),
  jewelleryStrip('j100x12', 100, 12),
  jewelleryStrip('j100x15', 100, 15),
  jewelleryStrip('j63x12', 63, 12),
  starter('starter-jewellery-50x25', 'Jewellery · Detail tag 50 × 25 mm', 'Jewellery', 50, 25, [
    { id: 'j50-name', type: 'text', text: '{{product_name}}', xMm: 2, yMm: 2, widthMm: 30, heightMm: 5, fontSizePt: 8, bold: true },
    { id: 'j50-purity', type: 'text', text: '{{purity}}', xMm: 2, yMm: 8, widthMm: 16, heightMm: 4, fontSizePt: 8, bold: true },
    { id: 'j50-weight', type: 'text', text: 'G {{gross_weight}}  N {{net_weight}} g', xMm: 2, yMm: 14, widthMm: 32, heightMm: 4, fontSizePt: 6 },
    { id: 'j50-price', type: 'text', text: '{{price}}', xMm: 2, yMm: 19, widthMm: 27, heightMm: 4, fontSizePt: 8, bold: true },
    { id: 'j50-code', type: 'barcode', value: '{{barcode}}', xMm: 34, yMm: 7, widthMm: 14, heightMm: 15 }
  ]),
  starter('starter-jewellery-40x40', 'Jewellery · Square 40 × 40 mm', 'Jewellery', 40, 40, [
    { id: 'j40-shop', type: 'text', text: '{{shop_name}}', xMm: 3, yMm: 2, widthMm: 34, heightMm: 4, fontSizePt: 7, bold: true, textAlign: 'center' },
    { id: 'j40-product', type: 'text', text: '{{product_name}}', xMm: 3, yMm: 8, widthMm: 34, heightMm: 5, fontSizePt: 9, bold: true, textAlign: 'center' },
    { id: 'j40-details', type: 'text', text: '{{purity}} · {{weight}} g', xMm: 3, yMm: 15, widthMm: 34, heightMm: 4, fontSizePt: 7, textAlign: 'center' },
    { id: 'j40-price', type: 'text', text: '{{price}}', xMm: 3, yMm: 21, widthMm: 34, heightMm: 5, fontSizePt: 10, bold: true, textAlign: 'center' },
    { id: 'j40-qr', type: 'qr', value: '{{item_url}}', xMm: 14, yMm: 28, widthMm: 12, heightMm: 10 }
  ]),
  starter('starter-jewellery-50x50', 'Jewellery · Square 50 × 50 mm', 'Jewellery', 50, 50, [
    { id: 'j50s-shop', type: 'text', text: '{{shop_name}}', xMm: 3, yMm: 2, widthMm: 44, heightMm: 4, fontSizePt: 7, bold: true, textAlign: 'center' },
    { id: 'j50s-product', type: 'text', text: '{{product_name}}', xMm: 3, yMm: 8, widthMm: 44, heightMm: 5, fontSizePt: 9, bold: true, textAlign: 'center' },
    { id: 'j50s-details', type: 'text', text: '{{purity}} · {{weight}} g', xMm: 3, yMm: 15, widthMm: 44, heightMm: 4, fontSizePt: 7, textAlign: 'center' },
    { id: 'j50s-price', type: 'text', text: '{{price}}', xMm: 3, yMm: 21, widthMm: 44, heightMm: 6, fontSizePt: 11, bold: true, textAlign: 'center' },
    { id: 'j50s-code', type: 'barcode', value: '{{barcode}}', xMm: 5, yMm: 30, widthMm: 40, heightMm: 11 },
    { id: 'j50s-qr', type: 'qr', value: '{{item_url}}', xMm: 19, yMm: 42, widthMm: 12, heightMm: 7 }
  ]),
  starter('starter-jewellery-100x100', 'Jewellery · Display square 100 × 100 mm', 'Jewellery', 100, 100, [
    { id: 'j100-shop', type: 'text', text: '{{shop_name}}', xMm: 8, yMm: 8, widthMm: 84, heightMm: 9, fontSizePt: 16, bold: true, textAlign: 'center' },
    { id: 'j100-product', type: 'text', text: '{{product_name}}', xMm: 8, yMm: 23, widthMm: 84, heightMm: 9, fontSizePt: 14, bold: true, textAlign: 'center' },
    { id: 'j100-purity', type: 'text', text: '{{purity}}', xMm: 8, yMm: 37, widthMm: 84, heightMm: 8, fontSizePt: 14, bold: true, textAlign: 'center' },
    { id: 'j100-weight', type: 'text', text: 'Gross {{gross_weight}} g · Net {{net_weight}} g', xMm: 8, yMm: 49, widthMm: 84, heightMm: 7, fontSizePt: 10, textAlign: 'center' },
    { id: 'j100-price', type: 'text', text: '{{price}}', xMm: 8, yMm: 62, widthMm: 84, heightMm: 10, fontSizePt: 18, bold: true, textAlign: 'center' },
    { id: 'j100-qr', type: 'qr', value: '{{item_url}}', xMm: 38, yMm: 78, widthMm: 24, heightMm: 20 }
  ]),
  starter('starter-jewellery-100x150', 'Jewellery · Large stock label 100 × 150 mm', 'Jewellery', 100, 150, [
    { id: 'j150-shop', type: 'text', text: '{{shop_name}}', xMm: 5, yMm: 6, widthMm: 90, heightMm: 8, fontSizePt: 14, bold: true, textAlign: 'center' },
    { id: 'j150-product', type: 'text', text: '{{product_name}}', xMm: 5, yMm: 20, widthMm: 90, heightMm: 10, fontSizePt: 16, bold: true, textAlign: 'center' },
    { id: 'j150-purity', type: 'text', text: '{{purity}}', xMm: 5, yMm: 35, widthMm: 90, heightMm: 8, fontSizePt: 14, bold: true, textAlign: 'center' },
    { id: 'j150-weights', type: 'text', text: 'Gross {{gross_weight}} g  |  Net {{net_weight}} g', xMm: 5, yMm: 48, widthMm: 90, heightMm: 8, fontSizePt: 10, textAlign: 'center' },
    { id: 'j150-price', type: 'text', text: '{{price}}', xMm: 5, yMm: 62, widthMm: 90, heightMm: 12, fontSizePt: 20, bold: true, textAlign: 'center' },
    { id: 'j150-code', type: 'barcode', value: '{{barcode}}', xMm: 10, yMm: 83, widthMm: 80, heightMm: 22 },
    { id: 'j150-qr', type: 'qr', value: '{{item_url}}', xMm: 38, yMm: 115, widthMm: 24, heightMm: 25 }
  ]),
  starter('starter-garment-50x25', 'Garment · Size & price 50 × 25 mm', 'Garments', 50, 25, [
    { id: 'g50-brand', type: 'text', text: '{{brand}}', xMm: 2, yMm: 2, widthMm: 30, heightMm: 4, fontSizePt: 8, bold: true },
    { id: 'g50-size', type: 'text', text: 'SIZE {{size}}', xMm: 2, yMm: 8, widthMm: 18, heightMm: 5, fontSizePt: 10, bold: true },
    { id: 'g50-price', type: 'text', text: '{{price}}', xMm: 2, yMm: 15, widthMm: 22, heightMm: 5, fontSizePt: 9, bold: true },
    { id: 'g50-code', type: 'barcode', value: '{{sku}}', xMm: 27, yMm: 7, widthMm: 21, heightMm: 15 }
  ]),
  starter('starter-garment-100x100', 'Garment · Square brand tag 100 × 100 mm', 'Garments', 100, 100, [
    { id: 'g100-brand', type: 'text', text: '{{brand}}', xMm: 8, yMm: 10, widthMm: 84, heightMm: 12, fontSizePt: 22, bold: true, textAlign: 'center' },
    { id: 'g100-name', type: 'text', text: '{{product_name}}', xMm: 8, yMm: 30, widthMm: 84, heightMm: 10, fontSizePt: 14, textAlign: 'center' },
    { id: 'g100-size', type: 'text', text: 'SIZE  {{size}}', xMm: 8, yMm: 47, widthMm: 84, heightMm: 9, fontSizePt: 16, bold: true, textAlign: 'center' },
    { id: 'g100-price', type: 'text', text: '{{price}}', xMm: 8, yMm: 64, widthMm: 84, heightMm: 10, fontSizePt: 18, bold: true, textAlign: 'center' },
    { id: 'g100-qr', type: 'qr', value: '{{product_url}}', xMm: 38, yMm: 78, widthMm: 24, heightMm: 20 }
  ]),
  starter('starter-barcode-50x30', 'Barcode · Product 50 × 30 mm', 'Barcode & QR', 50, 30, [
    { id: 'b50-title', type: 'text', text: '{{product_name}}', xMm: 3, yMm: 2, widthMm: 44, heightMm: 5, fontSizePt: 10, bold: true },
    { id: 'b50-price', type: 'text', text: '{{price}}', xMm: 3, yMm: 9, widthMm: 30, heightMm: 5, fontSizePt: 9 },
    { id: 'b50-code', type: 'barcode', value: '{{barcode}}', xMm: 4, yMm: 16, widthMm: 42, heightMm: 11 }
  ]),
  starter('starter-retail-50x50', 'Retail · Square product 50 × 50 mm', 'General', 50, 50, [
    { id: 'r50-name', type: 'text', text: '{{product_name}}', xMm: 3, yMm: 3, widthMm: 44, heightMm: 6, fontSizePt: 10, bold: true, textAlign: 'center' },
    { id: 'r50-price', type: 'text', text: '{{price}}', xMm: 3, yMm: 11, widthMm: 44, heightMm: 8, fontSizePt: 16, bold: true, textAlign: 'center' },
    { id: 'r50-code', type: 'barcode', value: '{{barcode}}', xMm: 5, yMm: 22, widthMm: 40, heightMm: 12 },
    { id: 'r50-sku', type: 'text', text: '{{sku}}', xMm: 3, yMm: 37, widthMm: 44, heightMm: 5, fontSizePt: 7, textAlign: 'center' },
    { id: 'r50-qr', type: 'qr', value: '{{product_url}}', xMm: 19, yMm: 42, widthMm: 12, heightMm: 7 }
  ]),
  starter('starter-shipping-100x150', 'Shipping · Parcel label 100 × 150 mm', 'Shipping', 100, 150, [
    { id: 's100-from', type: 'text', text: 'FROM  {{sender_name}}', xMm: 5, yMm: 5, widthMm: 90, heightMm: 7, fontSizePt: 10, bold: true },
    { id: 's100-address', type: 'text', text: '{{sender_address}}', xMm: 5, yMm: 14, widthMm: 90, heightMm: 18, fontSizePt: 8 },
    { id: 's100-divider', type: 'text', text: 'SHIP TO', xMm: 5, yMm: 38, widthMm: 90, heightMm: 6, fontSizePt: 11, bold: true },
    { id: 's100-recipient', type: 'text', text: '{{recipient_name}}', xMm: 5, yMm: 47, widthMm: 90, heightMm: 8, fontSizePt: 14, bold: true },
    { id: 's100-dest', type: 'text', text: '{{recipient_address}}\n{{city}} {{state}} {{pincode}}\n{{phone}}', xMm: 5, yMm: 58, widthMm: 90, heightMm: 28, fontSizePt: 10 },
    { id: 's100-order', type: 'text', text: 'ORDER  {{order_id}}', xMm: 5, yMm: 91, widthMm: 90, heightMm: 6, fontSizePt: 9, bold: true },
    { id: 's100-code', type: 'barcode', value: '{{tracking_number}}', xMm: 5, yMm: 102, widthMm: 90, heightMm: 22 },
    { id: 's100-track', type: 'text', text: '{{tracking_number}}', xMm: 5, yMm: 128, widthMm: 90, heightMm: 7, fontSizePt: 8, textAlign: 'center' }
  ]),
  starter('starter-general-100x100', 'General · Blank square 100 × 100 mm', 'General', 100, 100, [])
]
