import type { AdapterDiagnostic, PrinterAdapter, PrinterCapability, PrinterDevice, PrintJobResult, PrinterJobState, RawPrintJob } from './contracts'

/** Structural Web Bluetooth types, so the app can compile even when TS's DOM library omits Bluetooth declarations. */
type BtProperties = { write?: boolean; writeWithoutResponse?: boolean }
type BtCharacteristic = { properties: BtProperties; writeValue(data: BufferSource): Promise<void>; writeValueWithResponse?(data: BufferSource): Promise<void>; writeValueWithoutResponse?(data: BufferSource): Promise<void> }
type BtService = { getCharacteristic(uuid: string): Promise<BtCharacteristic> }
type BtServer = { connected: boolean; connect(): Promise<BtServer>; disconnect(): void; getPrimaryService(uuid: string): Promise<BtService> }
type BtDevice = { id: string; name?: string; gatt?: BtServer; addEventListener(type: 'gattserverdisconnected', listener: () => void): void }
type BtApi = { getDevices(): Promise<BtDevice[]>; requestDevice(options: { acceptAllDevices: boolean; optionalServices: string[] }): Promise<BtDevice> }
type BtNavigator = Navigator & { bluetooth?: BtApi }
const bluetooth = () => (navigator as BtNavigator).bluetooth

/** Accepts 16-bit, 32-bit or full UUID and normalizes it for Web Bluetooth. */
export function normalizeBluetoothUuid(input: string): string {
  const value = input.trim().toLowerCase()
  if (/^[0-9a-f]{4}$/.test(value)) return `0000${value}-0000-1000-8000-00805f9b34fb`
  if (/^[0-9a-f]{8}$/.test(value)) return `${value}-0000-1000-8000-00805f9b34fb`
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value)) return value
  throw new Error('Enter a valid Bluetooth UUID (4, 8 or 36 characters).')
}

/** Experimental BLE GATT adapter. Classic Bluetooth SPP printers are not accessible through Web Bluetooth. */
export class WebBluetoothPrinterAdapter implements PrinterAdapter {
  readonly id = 'webbluetooth-ble-printer'
  readonly connection = 'bluetooth' as const
  private device: BtDevice | null = null
  private characteristic: BtCharacteristic | null = null
  private server: BtServer | null = null
  private state: PrinterJobState = 'idle'
  private lastJobId = ''
  private devices = new Map<string, BtDevice>()
  private serviceUuid = ''
  private characteristicUuid = ''
  onDisconnected?: () => void
  isAvailable(): Promise<boolean> { return Promise.resolve(Boolean(bluetooth())) }
  configure(service: string, characteristic: string) { this.serviceUuid = normalizeBluetoothUuid(service); this.characteristicUuid = normalizeBluetoothUuid(characteristic) }
  async discover(): Promise<PrinterDevice[]> {
    const api = bluetooth(); if (!api) return []
    const found = await api.getDevices(); this.devices.clear()
    return found.map(d => { this.devices.set(d.id,d); return { id:d.id, name:d.name || 'BLE device', connection:'bluetooth', protocol:'unknown', metadata:{kind:'BLE GATT'} } })
  }
  async requestDevice(service: string, characteristic: string): Promise<PrinterDevice> {
    const api = bluetooth(); if (!api) throw new Error('Web Bluetooth unavailable. Try Chrome/Edge on HTTPS; platform support varies.')
    this.configure(service,characteristic)
    const d = await api.requestDevice({ acceptAllDevices:true, optionalServices:[this.serviceUuid] })
    this.devices.set(d.id,d)
    return { id:d.id, name:d.name || 'Bluetooth device', connection:'bluetooth', protocol:'unknown', metadata:{kind:'BLE GATT',service:this.serviceUuid,characteristic:this.characteristicUuid} }
  }
  async connect(device: PrinterDevice): Promise<void> {
    const d=this.devices.get(device.id); if(!d) throw new Error('Bluetooth permission is missing or expired. Scan/authorize this device first.')
    if(!this.serviceUuid || !this.characteristicUuid) throw new Error('Set the BLE service and writable characteristic UUID before connecting.')
    this.state='connecting'
    try {
      if(!d.gatt) throw new Error('This Bluetooth device does not expose a GATT server. Classic SPP printers are not supported by this browser adapter.')
      const server=await d.gatt.connect(); const service=await server.getPrimaryService(this.serviceUuid); const characteristic=await service.getCharacteristic(this.characteristicUuid)
      if(!characteristic.properties.write && !characteristic.properties.writeWithoutResponse) throw new Error('Selected BLE characteristic is not writable.')
      this.device=d; this.server=server; this.characteristic=characteristic; this.state='connected'
      d.addEventListener('gattserverdisconnected',()=>{this.characteristic=null;this.server=null;this.state='idle';this.onDisconnected?.()})
    } catch(e) { this.state='failed'; try{d.gatt?.disconnect()}catch{}; this.device=null;this.characteristic=null;this.server=null;throw e }
  }
  async disconnect(): Promise<void> { const s=this.server;this.device=null;this.characteristic=null;this.server=null;this.state='idle';if(s?.connected)s.disconnect() }
  async getCapabilities(): Promise<PrinterCapability> { return {rawCommands:true,raster:false,barcode:true,qr:false,status:false,cancel:false} }
  async submit(job:RawPrintJob):Promise<PrintJobResult> {
    const c=this.characteristic;if(!c)throw new Error('Connect a BLE GATT printer first.')
    this.state='submitting';this.lastJobId=job.id
    const bytes=typeof job.payload==='string'?new TextEncoder().encode(job.payload):job.payload
    // Conservative BLE payload chunks (20 bytes). Actual devices may require a different MTU/protocol.
    const chunkSize=20
    try {
      for(let offset=0;offset<bytes.length;offset+=chunkSize){const part=bytes.slice(offset,Math.min(offset+chunkSize,bytes.length));
        if(c.properties.writeWithoutResponse && c.writeValueWithoutResponse) await c.writeValueWithoutResponse(part)
        else if(c.writeValueWithResponse) await c.writeValueWithResponse(part)
        else await c.writeValue(part)
      }
      this.state='completed';return {jobId:job.id,state:'completed',message:`BLE data transfer accepted (${bytes.length} bytes in chunks). Physical print is not confirmed; device-specific framing may be required.`}
    } catch(e) {this.state='failed';return {jobId:job.id,state:'failed',message:`BLE transfer failed: ${e instanceof Error?e.message:String(e)}. Check printer before retry to avoid duplicate labels.`}}
  }
  async getJobStatus(id:string):Promise<PrinterJobState>{return id===this.lastJobId?this.state:'unknown'}
  diagnose():Promise<AdapterDiagnostic[]>{return Promise.resolve([{level:bluetooth()?'info':'warning',code:'WEB_BLUETOOTH_SUPPORT',message:bluetooth()?'Web Bluetooth API detected. BLE GATT service/characteristic UUIDs and printer-specific payload format must be known.':'Web Bluetooth requires supported browser/platform and secure context; support varies.'},{level:'warning',code:'CLASSIC_SPP_UNSUPPORTED',message:'Classic Bluetooth Serial Port Profile (SPP) thermal printers cannot be connected with this Web Bluetooth adapter. Use a native Android bridge for SPP.'},{level:'warning',code:'BLE_CHUNKING',message:'Payload is split into conservative 20-byte chunks. Printer firmware may require different MTU, framing, flow control or encoding. Transfer is not print acknowledgement.'}])}
}
