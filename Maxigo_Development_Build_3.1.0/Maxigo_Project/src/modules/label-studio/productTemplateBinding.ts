import type { ProductRecord } from '../products/productModel'
import type { LabelTemplate } from '../templates/templateModel'

/** Populate a personal template copy from saved product fields. Unknown placeholders become empty. */
export function bindProductToTemplate(template: LabelTemplate, product: ProductRecord): LabelTemplate {
  const price = product.price === null ? '' : `₹${product.price.toLocaleString('en-IN')}`
  const weight = product.netWeightG ?? product.grossWeightG ?? ''
  const tokenMap: Record<string, string> = {
    product_name: product.name,
    sku: product.sku,
    barcode: product.barcode || product.sku,
    brand: product.brand,
    shop_name: product.brand || 'My Store',
    purity: product.purity,
    price,
    gross_weight: product.grossWeightG === null ? '' : String(product.grossWeightG),
    net_weight: product.netWeightG === null ? '' : String(product.netWeightG),
    stone_weight: product.stoneWeightG === null ? '' : String(product.stoneWeightG),
    weight: String(weight),
    size: product.size,
    color: product.color,
    item_url: product.barcode || product.sku || product.name
  }
  const replaceTokens = (text: string) => text.replace(/\{\{([a-z_]+)\}\}/gi, (_, key: string) => tokenMap[key.toLowerCase()] ?? '')
  return {
    ...template,
    name: `${product.name} · ${template.name}`,
    elements: template.elements.map(element => element.type === 'text'
      ? { ...element, text: replaceTokens(element.text) }
      : { ...element, value: replaceTokens(element.value) }),
    updatedAt: new Date().toISOString()
  }
}
