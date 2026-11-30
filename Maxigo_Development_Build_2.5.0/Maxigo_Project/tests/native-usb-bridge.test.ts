import { usbBytesToBase64 } from '../src/adapters/printing/nativeUsbBridge'
function assert(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message) }
assert(atob(usbBytesToBase64('MAXIGO USB')).length === 10, 'UTF-8 string should round-trip to 10 bytes')
const unicode = 'हिंदी label'
assert(new TextDecoder().decode(Uint8Array.from(atob(usbBytesToBase64(unicode)), c => c.charCodeAt(0))) === unicode, 'Unicode payload must round-trip')
const raw = new Uint8Array([0, 27, 64, 255, 10])
assert(Array.from(Uint8Array.from(atob(usbBytesToBase64(raw)), c => c.charCodeAt(0))).join(',') === '0,27,64,255,10', 'Binary payload must round-trip without loss')
console.log('Native USB bridge encoding tests: 3 assertions passed')
