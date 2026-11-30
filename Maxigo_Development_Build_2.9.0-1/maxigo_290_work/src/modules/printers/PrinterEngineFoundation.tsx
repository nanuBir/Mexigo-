import { useMemo, useState } from 'react'
import { Code2, Download, Copy, AlertTriangle, Cable, Bluetooth, Wifi, Monitor } from 'lucide-react'
import { connectionRoadmap } from '../../adapters/printing/registry'
import { generateCommand, type LabelCommandOptions } from '../../adapters/printing/protocols'
import type { PrinterProtocol } from '../../adapters/printing/contracts'

const protocolNames: { id: Exclude<PrinterProtocol, 'pdf' | 'unknown'>; label: string; hint: string }[] = [
  { id: 'tspl', label: 'TSPL', hint: 'Thermal label command sample' },
  { id: 'zpl', label: 'ZPL / ZPL II', hint: 'Zebra-style label command sample' },
  { id: 'epl', label: 'EPL', hint: 'Legacy label command sample' },
  { id: 'escpos', label: 'ESC/POS', hint: 'Receipt printer sample (media-specific)' },
]
const iconFor = (k: string) => k === 'usb' ? Cable : k === 'bluetooth' ? Bluetooth : k === 'lan' || k === 'wifi' ? Wifi : Monitor
export default function PrinterEngineFoundation({ onNotice }: { onNotice: (message: string) => void }) {
  const [protocol, setProtocol] = useState<LabelCommandOptions & { protocol: 'tspl' | 'zpl' | 'epl' | 'escpos' }>({ protocol: 'tspl', widthMm: 50, heightMm: 25, text: 'MAXIGO TEST LABEL', barcode: '1234567890', copies: 1, gapMm: 2, density: 8 })
  const output = useMemo(() => generateCommand(protocol.protocol, protocol), [protocol])
  const update = (patch: Partial<typeof protocol>) => setProtocol(p => ({ ...p, ...patch }))
  const download = () => { const blob = new Blob([output], { type: 'text/plain;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `maxigo-${protocol.protocol}-sample.prn`; a.click(); URL.revokeObjectURL(url); onNotice('Sample command file downloaded. It is not sent to a printer.') }
  const copy = async () => { try { await navigator.clipboard.writeText(output); onNotice('Command text copied. No printer was contacted.') } catch { onNotice('Clipboard permission was denied. Use Download command file instead.') } }
  return <section className="panel printer-engine-foundation">
    <div className="engine-head"><div><div className="eyebrow">BUILD 2.1 · PRINT ENGINE FOUNDATION</div><h2>Universal printer engine</h2><p>Adapter contracts and protocol command samples. Physical connections are not active yet.</p></div><div className="engine-icon"><Code2 size={21}/></div></div>
    <div className="engine-connection-grid">{connectionRoadmap.map(c=>{const Icon=iconFor(c.kind);return <div className="engine-connection" key={c.kind}><Icon size={17}/><div><strong>{c.label}</strong><small>{c.status==='experimental'?c.kind==='usb'?'Experimental WebUSB preview; native support pending':'Experimental BLE GATT preview; classic SPP unsupported':c.status==='contract-only'?'Adapter contract only':'Not implemented'}</small></div><span className="engine-status">{c.status==='experimental'?'Experimental':'Planned'}</span></div>})}</div>
    <div className="engine-command-tools"><div className="engine-subtitle"><h3>Protocol sample generator</h3><small>Generate sample text/barcode commands for review or export.</small></div>
      <div className="engine-form-grid"><label>Protocol<select value={protocol.protocol} onChange={e=>update({protocol:e.target.value as typeof protocol.protocol})}>{protocolNames.map(p=><option key={p.id} value={p.id}>{p.label}</option>)}</select></label><label>Width (mm)<input type="number" min="5" max="300" step="0.1" value={protocol.widthMm} onChange={e=>update({widthMm:Math.max(5,Number(e.target.value)||5)})}/></label><label>Height (mm)<input type="number" min="5" max="500" step="0.1" value={protocol.heightMm} onChange={e=>update({heightMm:Math.max(5,Number(e.target.value)||5)})}/></label><label>Copies<input type="number" min="1" max="9999" value={protocol.copies} onChange={e=>update({copies:Math.max(1,Number(e.target.value)||1)})}/></label><label>Test text<input value={protocol.text} onChange={e=>update({text:e.target.value})}/></label><label>Barcode data<input value={protocol.barcode} onChange={e=>update({barcode:e.target.value})}/></label></div>
      <div className="engine-output"><div className="engine-output-head"><strong>{protocolNames.find(p=>p.id===protocol.protocol)?.label} command preview</strong><span>203 DPI sample values for TSPL/ZPL/EPL</span></div><pre>{output}</pre><div className="engine-actions"><button className="outline-btn" onClick={()=>void copy()}><Copy size={14}/> Copy</button><button className="primary-btn" onClick={download}><Download size={14}/> Download .prn sample</button></div></div>
      <div className="note-box"><AlertTriangle size={16}/> Command dialects and barcode syntax vary by model/firmware. These are starter samples, not certified printer drivers. ESC/POS output is receipt-oriented; it is not a universal label format. Do not send to production without model-specific validation.</div>
    </div>
  </section>
}
