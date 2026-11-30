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
  geometry?: { printableInsetMm: number; foldZoneMm?: number; foldEdge?: 'left'|'right'|'top'|'bottom'; foldLabel?: string }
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


const goldSizes = [
  [90,12],[90,15],[92,12],[92,15],[100,15],[100,12],[63,12],[50,25],[50,50],[40,40],[100,100],[100,150]
] as const

function makeGoldStarter(width:number,height:number,index:number):LabelTemplate {
  const longTag=height<=15 && width>=60
  const foldZone=longTag?10:0
  const usableWidth=width-foldZone-2
  const compact=height<=15
  const now='2026-11-27T00:00:00.000Z'
  const elements:LabelElement[]=[]
  const addText=(id:string,text:string,x:number,y:number,w:number,h:number,pt:number,bold=false)=>elements.push({id,type:'text',text,xMm:x,yMm:y,widthMm:w,heightMm:h,fontSizePt:pt,bold,verticalAlign:'middle'})
  if(compact){
    addText('gold-name','{{product_name}}',1,0.7,usableWidth,3.2,6.5,true)
    addText('gold-weight','G: {{gross_weight}}  N: {{net_weight}}',1,4.1,usableWidth,3,5.5,false)
    addText('gold-purity','{{purity}}',1,Math.max(7,height-4.2),usableWidth,3,5.5,true)
  } else if(height<=30){
    addText('gold-name','{{product_name}}',2,1,usableWidth,5,8,true)
    addText('gold-purity','{{purity}} · G: {{gross_weight}} g',2,7,usableWidth,4,7,true)
    addText('gold-net','N: {{net_weight}} g · Stone: {{stone_weight}}',2,13,usableWidth,4,6,false)
    addText('gold-price','{{total_amount}}',2,Math.max(18,height-6),usableWidth,5,8,true)
  } else if(height<=60) {
    addText('gold-name','{{product_name}}',2,2,width-4,6,9,true)
    addText('gold-purity','{{purity}}',2,9,width-4,5,8,true)
    addText('gold-gross','G: {{gross_weight}} g',2,15,width-4,4,7)
    addText('gold-net','N: {{net_weight}} g',2,20,width-4,4,7)
    addText('gold-price','{{total_amount}}',2,25,width-4,5,8,true)
    elements.push({id:'gold-code',type:'barcode',value:'{{barcode}}',xMm:2,yMm:height-13,widthMm:Math.min(30,width-4),heightMm:10})
  } else {
    addText('gold-name','{{product_name}}',4,4,width-8,8,14,true)
    addText('gold-purity','Purity: {{purity}}',4,16,width-8,6,10,true)
    addText('gold-gross','Gross Weight: {{gross_weight}} g',4,26,width-8,6,10)
    addText('gold-net','Net Weight: {{net_weight}} g',4,36,width-8,6,10)
    addText('gold-stone','Stone Weight: {{stone_weight}}',4,46,width-8,6,9)
    addText('gold-making','Making: {{making_charges}}',4,56,width-8,6,9)
    addText('gold-price','Total: {{total_amount}}',4,66,width-8,8,12,true)
    elements.push({id:'gold-code',type:'barcode',value:'{{barcode}}',xMm:4,yMm:height-22,widthMm:Math.min(45,width-8),heightMm:16})
  }
  return {id:`starter-gold-${width}x${height}`,name:`Gold Jewellery Tag — ${width} × ${height} mm`,category:'Jewellery',widthMm:width,heightMm:height,unit:'mm',source:'official',createdAt:now,updatedAt:now,version:1,elements,geometry:{printableInsetMm:1,foldZoneMm:foldZone,foldEdge:'right',foldLabel:longTag?'Fold / non-print area':''}}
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
  , ...goldSizes.map(([w,h],i)=>makeGoldStarter(w,h,i))
]
