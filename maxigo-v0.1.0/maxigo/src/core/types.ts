export type Values = Record<string, string>;
export interface FieldDef { key: string; label: string; sample: string }
export interface El {
  type: 'text' | 'barcode' | 'qr' | 'rect';
  text?: string;            // text with {{field}} placeholders
  field?: string;           // barcode / qr source field
  x: number; y: number; w: number; h: number; // all in mm
  size?: number;            // font height in mm
  weight?: number; align?: 'left' | 'center' | 'right';
}
// Roll profile = physical facts. Layout = design. Kept apart on purpose (see docs/ARCHITECTURE.md).
export interface RollProfile {
  width_mm: number; height_mm: number; gap_mm: number; labels_per_row: number; dpi: number;
  fold_x_mm?: number;       // fold line of a folded jewellery tag
  safe_margin_mm: number;
}
export interface Template {
  id: string; name: string; category: 'Jewellery' | 'Garment'; version: number;
  roll: RollProfile; fields: FieldDef[]; elements: El[];
}
