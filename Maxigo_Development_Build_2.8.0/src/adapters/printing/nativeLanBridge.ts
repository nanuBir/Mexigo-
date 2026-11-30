export type NativeLanConnection = { connected: boolean; host: string; port: number }
type NativeLanPlugin = {
  connect(options: { host: string; port: number }): Promise<NativeLanConnection>
  send(options: { base64: string }): Promise<{ bytesWritten: number }>
  disconnect(): Promise<{ disconnected: boolean }>
}
type CapacitorGlobal = { isNativePlatform?: () => boolean; Plugins?: Record<string, unknown> }
export function getNativeLanPlugin(): NativeLanPlugin | null {
  const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor
  const plugin = cap?.Plugins?.MaxigoLanPrinter as NativeLanPlugin | undefined
  return cap?.isNativePlatform?.() && plugin ? plugin : null
}
export function lanBytesToBase64(payload: string | Uint8Array): string {
  const bytes = typeof payload === 'string' ? new TextEncoder().encode(payload) : payload
  let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}
export function validateLanTarget(host: string, port: number): string | null {
  if (!host.trim()) return 'Enter the printer IP address or hostname.'
  if (!Number.isInteger(port) || port < 1 || port > 65535) return 'Port must be a whole number from 1 to 65535.'
  return null
}
