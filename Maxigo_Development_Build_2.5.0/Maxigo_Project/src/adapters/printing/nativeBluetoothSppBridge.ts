/** Optional Capacitor native bridge for Android Bluetooth Classic SPP. Web builds do not expose it. */
export type SppDevice = { name: string; address: string }
type NativePlugin = {
  scanPaired(): Promise<{ devices: SppDevice[] }>
  connect(options: { address: string }): Promise<{ connected: boolean; name: string; address: string }>
  send(options: { base64: string }): Promise<{ bytesWritten: number }>
  disconnect(): Promise<{ disconnected: boolean }>
}
type CapacitorGlobal = { isNativePlatform?: () => boolean; Plugins?: Record<string, unknown> }
export function getNativeSppPlugin(): NativePlugin | null {
  const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor
  const plugin = cap?.Plugins?.MaxigoBluetoothSPP as NativePlugin | undefined
  return cap?.isNativePlatform?.() && plugin ? plugin : null
}
export function bytesToBase64(payload: string | Uint8Array): string {
  const bytes = typeof payload === 'string' ? new TextEncoder().encode(payload) : payload
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}
