import type { ConnectionKind, PrinterAdapter } from './contracts'

/** Adapter registry; only concrete adapters should be registered after device/platform tests. */
export class PrinterAdapterRegistry {
  private adapters = new Map<string, PrinterAdapter>()
  register(adapter: PrinterAdapter): void {
    if (this.adapters.has(adapter.id)) throw new Error(`Printer adapter already registered: ${adapter.id}`)
    this.adapters.set(adapter.id, adapter)
  }
  get(id: string): PrinterAdapter | undefined { return this.adapters.get(id) }
  all(): PrinterAdapter[] { return [...this.adapters.values()] }
  byConnection(connection: ConnectionKind): PrinterAdapter[] { return this.all().filter(a => a.connection === connection) }
  clear(): void { this.adapters.clear() }
}
export const printerAdapters = new PrinterAdapterRegistry()
export const connectionRoadmap: { kind: ConnectionKind; label: string; status: 'contract-only' | 'not-implemented'; note: string }[] = [
  { kind: 'usb', label: 'USB / OTG', status: 'contract-only', note: 'Experimental browser WebUSB connection exists; native support and model compatibility remain unverified.' },
  { kind: 'bluetooth', label: 'Bluetooth', status: 'contract-only', note: 'Requires platform Bluetooth API bridge and printer compatibility tests.' },
  { kind: 'lan', label: 'LAN / Ethernet', status: 'contract-only', note: 'Raw network sockets are restricted in browser builds; a native bridge is required.' },
  { kind: 'wifi', label: 'Wi-Fi', status: 'contract-only', note: 'Discovery/transport will depend on OS and printer protocol support.' },
  { kind: 'system', label: 'System / Driver', status: 'contract-only', note: 'OS print dialog integration is a separate tested adapter.' },
  { kind: 'browser', label: 'Browser Print', status: 'not-implemented', note: 'Browser print is currently used only by calibration sheet, not label jobs.' },
]
