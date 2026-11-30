import { lanBytesToBase64, validateLanTarget } from '../src/adapters/printing/nativeLanBridge'
function assert(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message) }
assert(validateLanTarget('', 9100) !== null, 'Empty host rejected')
assert(validateLanTarget('192.168.1.20', 9100) === null, 'Valid host/port accepted')
assert(validateLanTarget('printer.local', 9100) === null, 'Hostname accepted')
assert(validateLanTarget('192.168.1.20', 0) !== null, 'Port zero rejected')
assert(validateLanTarget('192.168.1.20', 65536) !== null, 'Port above range rejected')
const raw = new Uint8Array([0, 27, 64, 255, 10])
assert(Array.from(Uint8Array.from(atob(lanBytesToBase64(raw)), c => c.charCodeAt(0))).join(',') === '0,27,64,255,10', 'Binary bytes round-trip')
const unicode = 'MAXIGO हिंदी'
assert(new TextDecoder().decode(Uint8Array.from(atob(lanBytesToBase64(unicode)), c => c.charCodeAt(0))) === unicode, 'UTF-8 payload round-trip')
console.log('Native LAN bridge tests: 7 assertions passed')
