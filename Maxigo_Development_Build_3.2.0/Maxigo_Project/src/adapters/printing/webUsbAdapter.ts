import type { AdapterDiagnostic, PrinterAdapter, PrinterCapability, PrinterDevice, PrintJobResult, PrinterJobState, RawPrintJob } from './contracts'

/** Minimal WebUSB structural types keep this module compatible with TS projects lacking WebUSB lib declarations. */
type UsbEndpoint = { endpointNumber: number; direction: 'in' | 'out'; type: 'bulk' | 'interrupt' | 'isochronous' }
type UsbAlternate = { alternateSetting: number; interfaceClass: number; interfaceSubclass: number; interfaceProtocol: number; endpoints: UsbEndpoint[] }
type UsbInterface = { interfaceNumber: number; alternates: UsbAlternate[]; claimed?: boolean }
type UsbConfiguration = { configurationValue: number; interfaces: UsbInterface[] }
type UsbDevice = {
  vendorId: number; productId: number; productName?: string; manufacturerName?: string; serialNumber?: string;
  opened: boolean; configurations: UsbConfiguration[]; configuration?: UsbConfiguration;
  open(): Promise<void>; close(): Promise<void>; selectConfiguration(value: number): Promise<void>;
  claimInterface(interfaceNumber: number): Promise<void>; selectAlternateInterface(interfaceNumber: number, alternateSetting: number): Promise<void>;
  releaseInterface(interfaceNumber: number): Promise<void>; transferOut(endpointNumber: number, data: BufferSource): Promise<{ status: string; bytesWritten: number }>;
}
type UsbApi = { getDevices(): Promise<UsbDevice[]>; requestDevice(options: { filters: Record<string, number>[] }): Promise<UsbDevice> }
type UsbNavigator = Navigator & { usb?: UsbApi }

type UsbEndpointBinding = { interfaceNumber: number; alternateSetting: number; endpointNumber: number }
const usb = () => (navigator as UsbNavigator).usb

/** Browser WebUSB adapter. It only works in secure Chromium contexts with user-granted device permission. */
export class WebUsbPrinterAdapter implements PrinterAdapter {
  readonly id = 'webusb-printer'
  readonly connection = 'usb' as const
  private device: UsbDevice | null = null
  private endpoint: UsbEndpointBinding | null = null
  private state: PrinterJobState = 'idle'
  private lastJobId = ''
  private devicesById = new Map<string, UsbDevice>()
  private deviceIds = new WeakMap<UsbDevice, string>()
  private nextDeviceId = 1
  private getId(d: UsbDevice): string { let id=this.deviceIds.get(d); if(!id){id=`${d.vendorId.toString(16).padStart(4,'0')}:${d.productId.toString(16).padStart(4,'0')}:${d.serialNumber || `session-${this.nextDeviceId++}`}`;this.deviceIds.set(d,id)}return id }

  isAvailable(): Promise<boolean> { return Promise.resolve(Boolean(usb())) }
  async discover(): Promise<PrinterDevice[]> {
    const api = usb(); if (!api) return []
    const list = await api.getDevices(); this.devicesById.clear()
    return list.map(d => { const id=this.getId(d); this.devicesById.set(id,d); return { id, name: d.productName || `USB device ${d.vendorId.toString(16)}:${d.productId.toString(16)}`, connection:'usb', protocol:'unknown', metadata:{vendorId:d.vendorId.toString(16).padStart(4,'0'),productId:d.productId.toString(16).padStart(4,'0'),manufacturer:d.manufacturerName || '',serial:d.serialNumber || ''} } })
  }
  async requestDevice(): Promise<PrinterDevice> {
    const api = usb(); if (!api) throw new Error('WebUSB is unavailable. Use a supported Chromium browser on HTTPS, or a native MAXIGO build.')
    // Explicit user-initiated browser permission picker. Empty filter object lets user choose any USB device.
    const d = await api.requestDevice({ filters: [{}] }); this.devicesById.set(this.getId(d),d)
    return { id:this.getId(d), name:d.productName || `USB ${d.vendorId.toString(16)}:${d.productId.toString(16)}`, connection:'usb', protocol:'unknown', metadata:{vendorId:d.vendorId.toString(16).padStart(4,'0'),productId:d.productId.toString(16).padStart(4,'0'),manufacturer:d.manufacturerName || '',serial:d.serialNumber || ''} }
  }
  async connect(device: PrinterDevice): Promise<void> {
    const d=this.devicesById.get(device.id); if(!d) throw new Error('Device permission is missing or expired. Refresh authorized devices or use Add USB device.')
    this.state='connecting'; this.endpoint=null
    try {
      if(!d.opened) await d.open()
      if(!d.configuration && d.configurations.length) await d.selectConfiguration(d.configurations[0].configurationValue)
      const cfg=d.configuration; if(!cfg) throw new Error('USB device has no active configuration.')
      // Prefer USB printer class (7); fall back to any interface with bulk OUT, but warn in diagnostics.
      const candidates=cfg.interfaces.flatMap(i=>i.alternates.map(a=>({i,a}))).filter(x=>x.a.endpoints.some(e=>e.direction==='out'&&e.type==='bulk'))
      if(!candidates.length) throw new Error('No bulk OUT endpoint found. This device may require a vendor driver or different interface.')
      candidates.sort((a,b)=>Number(b.a.interfaceClass===7)-Number(a.a.interfaceClass===7))
      const selected=candidates[0]
      await d.claimInterface(selected.i.interfaceNumber)
      if(selected.a.alternateSetting!==0) await d.selectAlternateInterface(selected.i.interfaceNumber,selected.a.alternateSetting)
      const ep=selected.a.endpoints.find(e=>e.direction==='out'&&e.type==='bulk')
      if(!ep) throw new Error('Bulk output endpoint disappeared during connection.')
      this.device=d; this.endpoint={interfaceNumber:selected.i.interfaceNumber,alternateSetting:selected.a.alternateSetting,endpointNumber:ep.endpointNumber}; this.state='connected'
    } catch(e) { this.state='failed'; try{if(d.opened) await d.close()}catch{}; this.device=null; this.endpoint=null; throw e }
  }
  async disconnect(): Promise<void> {
    const d=this.device, ep=this.endpoint; this.device=null; this.endpoint=null; this.state='idle'
    if(d?.opened){try{if(ep) await d.releaseInterface(ep.interfaceNumber)}catch{}; await d.close()}
  }
  async getCapabilities(): Promise<PrinterCapability> { return {rawCommands:true,raster:false,barcode:true,qr:false,status:false,cancel:false} }
  async submit(job: RawPrintJob): Promise<PrintJobResult> {
    if(!this.device || !this.endpoint) throw new Error('Connect a USB printer first.')
    this.state='submitting'; this.lastJobId=job.id
    const bytes=typeof job.payload==='string'?new TextEncoder().encode(job.payload):new Uint8Array(job.payload)
    const result=await this.device.transferOut(this.endpoint.endpointNumber,bytes)
    if(result.status!=='ok'){this.state='failed';return {jobId:job.id,state:'failed',message:`USB transfer status: ${result.status}. ${result.bytesWritten} bytes written; check printer before retry to avoid duplicates.`}}
    this.state='completed';return {jobId:job.id,state:'completed',message:`USB transfer accepted (${result.bytesWritten} bytes). Printer completion is not confirmed.`}
  }
  async getJobStatus(jobId:string):Promise<PrinterJobState>{return jobId===this.lastJobId?this.state:'unknown'}
  diagnose():Promise<AdapterDiagnostic[]>{return Promise.resolve([{level:usb()?'info':'warning',code:'WEBUSB_SUPPORT',message:usb()?'WebUSB API detected. Device permissions and printer endpoint compatibility are required.':'WebUSB unavailable: requires supported Chromium browser, HTTPS/localhost, and compatible platform.'},{level:'warning',code:'PRINT_ACK_LIMIT',message:'USB transfer acceptance does not confirm that labels physically printed. Avoid blind retries after uncertain results.'}])}
}
