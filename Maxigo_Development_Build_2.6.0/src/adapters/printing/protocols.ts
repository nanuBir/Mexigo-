export type LabelCommandOptions = { widthMm: number; heightMm: number; text: string; barcode?: string; copies?: number; gapMm?: number; density?: number }
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, Number.isFinite(n) ? n : min))
const safeText = (s: string) => s.replace(/[\r\n\t]+/g, ' ').replace(/[\^~\\]/g, ' ').trim()
const dots = (mm: number) => Math.round(clamp(mm, 1, 500) * 8) // common 203 dpi approx; user must choose actual printer resolution

/** Starter command samples at 203 DPI. Validate density, offsets and protocol against target hardware before production. */
export function makeTspl(o: LabelCommandOptions): string {
  const w = clamp(o.widthMm, 5, 300), h = clamp(o.heightMm, 5, 500), gap = clamp(o.gapMm ?? 2, 0, 20)
  const txt = safeText(o.text), barcode = safeText(o.barcode ?? '')
  return [`SIZE ${w} mm,${h} mm`, `GAP ${gap} mm,0 mm`, `DIRECTION 1`, `DENSITY ${Math.round(clamp(o.density ?? 8, 0, 15))}`, 'CLS', `TEXT 24,24,"3",0,1,1,"${txt}"`, ...(barcode ? [`BARCODE 24,70,"128",48,1,0,2,2,"${barcode}"`] : []), `PRINT ${Math.round(clamp(o.copies ?? 1, 1, 9999))},1`, ''].join('\r\n')
}
export function makeZpl(o: LabelCommandOptions): string {
  const txt = safeText(o.text), barcode = safeText(o.barcode ?? '')
  return [`^XA`, `^PW${dots(o.widthMm)}`, `^LL${dots(o.heightMm)}`, `^FO24,24^A0N,30,30^FD${txt}^FS`, ...(barcode ? [`^FO24,70^BY2,2,55^BCN,55,Y,N,N^FD${barcode}^FS`] : []), `^PQ${Math.round(clamp(o.copies ?? 1, 1, 9999))}`, '^XZ', ''].join('\r\n')
}
export function makeEpl(o: LabelCommandOptions): string {
  const txt = safeText(o.text), barcode = safeText(o.barcode ?? '')
  return [`N`, `q${dots(o.widthMm)}`, `Q${dots(o.heightMm)},${dots(o.gapMm ?? 2)}`, `A24,24,0,3,1,1,N,"${txt}"`, ...(barcode ? [`B24,70,0,1,2,2,55,N,"${barcode}"`] : []), `P${Math.round(clamp(o.copies ?? 1, 1, 9999))}`, ''].join('\r\n')
}
export function makeEscPos(o: LabelCommandOptions): string {
  const txt = safeText(o.text), barcode = safeText(o.barcode ?? '')
  // Receipt-style ESC/POS sample: width/label media control is printer-specific.
  return [`\x1B@`, `\x1B!\x00`, txt, ...(barcode ? [`\x1Dk\x04${barcode}\x00`] : []), `\n`.repeat(3), `\x1DVA\x00`].join('\r\n')
}
export function generateCommand(protocol: 'tspl' | 'zpl' | 'epl' | 'escpos', options: LabelCommandOptions): string {
  if (protocol === 'tspl') return makeTspl(options)
  if (protocol === 'zpl') return makeZpl(options)
  if (protocol === 'epl') return makeEpl(options)
  return makeEscPos(options)
}
