export type NativeUsbDevice = { id: string; name: string; vendorId: number; productId: number }
type NativeUsbPlugin = {
  listDevices(): Promise<{ devices: NativeUsbDevice[] }>
  connect(options: { deviceId: string }): Promise<{ connected: boolean; name: string; deviceId: number; vendorId: number; productId: number }>
  send(options: { base64: string }): Promise<{ bytesWritten: number }>
  disconnect(): Promise<{ disconnected: boolean }>
}
type CapacitorGlobal = { isNativePlatform?: () => boolean; Plugins?: Record<string, unknown> }
export function getNativeUsbPlugin(): NativeUsbPlugin | null {
  const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor
  const plugin = cap?.Plugins?.MaxigoUsbPrinter as NativeUsbPlugin | undefined
  return cap?.isNativePlatform?.() && plugin ? plugin : null
}
export function usbBytesToBase64(payload: string | Uint8Array): string {
  const bytes = typeof payload === 'string' ? new TextEncoder().encode(payload) : payload
  let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}
