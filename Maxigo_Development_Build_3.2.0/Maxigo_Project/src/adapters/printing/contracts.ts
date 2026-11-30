/** Universal printer adapter contracts. Platform-specific implementations are deliberately separate. */
export type ConnectionKind = 'usb' | 'bluetooth' | 'lan' | 'wifi' | 'system' | 'browser'
export type PrinterProtocol = 'tspl' | 'zpl' | 'epl' | 'escpos' | 'pdf' | 'unknown'
export type PrinterJobState = 'idle' | 'discovering' | 'connecting' | 'connected' | 'submitting' | 'printing' | 'completed' | 'failed' | 'cancelled' | 'unknown'
export type PrinterCapability = { rawCommands: boolean; raster: boolean; barcode: boolean; qr: boolean; status: boolean; cancel: boolean; maxWidthMm?: number }
export type PrinterDevice = { id: string; name: string; connection: ConnectionKind; protocol: PrinterProtocol; metadata?: Record<string, string> }
export type RawPrintJob = { id: string; protocol: PrinterProtocol; payload: string | Uint8Array; copies: number; labelWidthMm?: number; labelHeightMm?: number; createdAt: string }
export type PrintJobResult = { jobId: string; state: PrinterJobState; message?: string }
export type AdapterDiagnostic = { level: 'info' | 'warning' | 'error'; message: string; code?: string }
export interface PrinterAdapter {
  readonly id: string
  readonly connection: ConnectionKind
  isAvailable(): Promise<boolean>
  discover(): Promise<PrinterDevice[]>
  connect(device: PrinterDevice): Promise<void>
  disconnect(): Promise<void>
  getCapabilities(): Promise<PrinterCapability>
  submit(job: RawPrintJob): Promise<PrintJobResult>
  getJobStatus(jobId: string): Promise<PrinterJobState>
  cancel?(jobId: string): Promise<void>
  diagnose?(): Promise<AdapterDiagnostic[]>
}
