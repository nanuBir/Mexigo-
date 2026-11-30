import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';
import type { Template, Values, El } from '../../core/types';

const FONT = "'Figtree Variable', sans-serif";
const fill = (s: string, v: Values) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => v[k] ?? '');
export const ensureFonts = () => Promise.all([600, 700, 500].map(w => document.fonts.load(`${w} 16px ${FONT}`)));

function drawText(g: CanvasRenderingContext2D, e: El, v: Values, k: number) {
  const s = fill(e.text ?? '', v); if (!s) return;
  let px = (e.size ?? 3) * k;
  g.font = `${e.weight ?? 500} ${px}px ${FONT}`;
  const w = g.measureText(s).width;
  if (w > e.w * k) { px *= (e.w * k) / w; g.font = `${e.weight ?? 500} ${px}px ${FONT}`; } // shrink to fit, never clip
  const al = e.align ?? 'left';
  g.textAlign = al; g.textBaseline = 'middle';
  g.fillText(s, (al === 'left' ? e.x : al === 'center' ? e.x + e.w / 2 : e.x + e.w) * k, (e.y + e.h / 2) * k);
}
function drawQr(g: CanvasRenderingContext2D, text: string, e: El, k: number) {
  const m = QRCode.create(text || '0', { errorCorrectionLevel: 'M' }).modules as unknown as { size: number; data: Uint8Array };
  const cell = (Math.min(e.w, e.h) * k) / m.size;
  for (let r = 0; r < m.size; r++) for (let c = 0; c < m.size; c++)
    if (m.data[r * m.size + c]) g.fillRect(e.x * k + c * cell, e.y * k + r * cell, Math.ceil(cell), Math.ceil(cell));
}

/** Draws one label. k = pixels per mm (preview ~12, print = dpi / 25.4). */
export async function renderLabel(t: Template, v: Values, k: number, guides = false) {
  await ensureFonts();
  const c = document.createElement('canvas');
  c.width = Math.round(t.roll.width_mm * k); c.height = Math.round(t.roll.height_mm * k);
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000';
  for (const e of t.elements) {
    if (e.type === 'text') drawText(g, e, v, k);
    else if (e.type === 'qr') drawQr(g, v[e.field ?? ''] ?? '', e, k);
    else if (e.type === 'barcode') {
      const b = document.createElement('canvas');
      try { JsBarcode(b, v[e.field ?? ''] || '0', { format: 'CODE128', displayValue: false, margin: 0, width: 2, height: 60 }); } catch { continue; }
      g.imageSmoothingEnabled = false; g.drawImage(b, e.x * k, e.y * k, e.w * k, e.h * k);
    } else g.strokeRect(e.x * k, e.y * k, e.w * k, e.h * k);
  }
  if (guides) { // preview only, never exported
    g.save(); g.setLineDash([4, 4]); g.lineWidth = 1; g.strokeStyle = '#B5862B';
    const m = t.roll.safe_margin_mm * k; g.strokeRect(m, m, c.width - 2 * m, c.height - 2 * m);
    if (t.roll.fold_x_mm) { g.strokeStyle = '#9B2335'; g.beginPath(); g.moveTo(t.roll.fold_x_mm * k, 0); g.lineTo(t.roll.fold_x_mm * k, c.height); g.stroke(); }
    g.restore();
  }
  return c;
}
const save = (blob: Blob, name: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
export const exportPng = (c: HTMLCanvasElement, name: string) => c.toBlob(b => b && save(b, `${name}.png`));
export async function exportPdf(c: HTMLCanvasElement, t: Template, copies: number, name: string) {
  const { jsPDF } = await import('jspdf');
  const { width_mm: w, height_mm: h } = t.roll;
  const pdf = new jsPDF({ orientation: w > h ? 'landscape' : 'portrait', unit: 'mm', format: [w, h] });
  const img = c.toDataURL('image/png');
  for (let i = 0; i < Math.min(copies, 100); i++) { if (i) pdf.addPage([w, h]); pdf.addImage(img, 'PNG', 0, 0, w, h); }
  pdf.save(`${name}.pdf`);
}
