import { PrinterAdapterRegistry, connectionRoadmap } from '../src/adapters/printing/registry'
import type { PrinterAdapter } from '../src/adapters/printing/contracts'
const registry = new PrinterAdapterRegistry()
const fake: PrinterAdapter = {
  id: 'test-usb', connection: 'usb',
  isAvailable: async () => true,
  discover: async () => [],
  connect: async () => {},
  disconnect: async () => {},
  getCapabilities: async () => ({ rawCommands: true, raster: false, barcode: true, qr: false, status: false, cancel: false }),
  submit: async job => ({ jobId: job.id, state: 'completed' }),
  getJobStatus: async () => 'completed',
}
registry.register(fake)
if (registry.get('test-usb') !== fake) throw new Error('Registry lookup did not return adapter')
if (registry.byConnection('usb').length !== 1) throw new Error('Connection grouping failed')
if (registry.all().length !== 1) throw new Error('Registry listing failed')
let duplicateRejected = false
try { registry.register(fake) } catch { duplicateRejected = true }
if (!duplicateRejected) throw new Error('Duplicate adapter IDs should be rejected')
if (connectionRoadmap.length !== 6 || connectionRoadmap.some(c => c.status !== 'contract-only' && c.status !== 'not-implemented' && c.status !== 'experimental')) throw new Error('Connection roadmap incomplete')
console.log('Printer adapter registry tests: 5 assertions passed')
