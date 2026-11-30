import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import JsBarcode from 'jsbarcode'
import QRCode from 'qrcode'
import { ArrowLeft, Save, ZoomIn, ZoomOut, Maximize2, Type, Barcode, QrCode, Trash2, Copy, Grid3X3, Undo2, Redo2, Magnet, ImageDown } from 'lucide-react'
import { getAllTemplates, getTemplate, saveTemplate, duplicateTemplate } from '../templates/templateStore'
import { createBlankTemplate, type LabelElement, type LabelTemplate } from '../templates/templateModel'

const BASE_PX_PER_MM = 3.2
const id = () => crypto.randomUUID()
const clone = (t: LabelTemplate) => JSON.parse(JSON.stringify(t))

function BarcodePreview({value}:{value:string}) {
  const ref=useRef<SVGSVGElement|null>(null)
  useEffect(()=>{if(!ref.current)return;try{JsBarcode(ref.current,value||'1234567890',{format:'CODE128',displayValue:true,fontSize:8,margin:0,background:'#fff',lineColor:'#111'});}catch{ref.current.innerHTML='';}},[value])
  return <svg ref={ref} className='barcode-svg'/>
}
function QRPreview({value}:{value:string}) {
  const ref=useRef<HTMLCanvasElement|null>(null)
  useEffect(()=>{if(ref.current)void QRCode.toCanvas(ref.current,value||'https://example.com',{margin:0,errorCorrectionLevel:'M',color:{dark:'#111111',light:'#ffffff'}}).catch(()=>{});},[value])
  return <canvas ref={ref} className='qr-canvas'/>
}

export default function Designer({onBack,onNotice}:{onBack:()=>void,onNotice:(s:string)=>void}) {
  const [library,setLibrary]=useState<LabelTemplate[]>([])
  const [template,setTemplate]=useState<LabelTemplate|null>(null)
  const [selected,setSelected]=useState<string|null>(null)
  const [zoom,setZoom]=useState(100)
  const [showGrid,setShowGrid]=useState(true)
  const [snap,setSnap]=useState(false)
  const [saving,setSaving]=useState(false)
  const [canUndo,setCanUndo]=useState(false)
  const [canRedo,setCanRedo]=useState(false)
  const undoStack=useRef<LabelTemplate[]>([])
  const redoStack=useRef<LabelTemplate[]>([])
  const drag=useRef<{id:string;startX:number;startY:number;origX:number;origY:number}|null>(null)
  const scale=BASE_PX_PER_MM*zoom/100
  const selectedElement=template?.elements.find(el=>el.id===selected)??null
  const paperStyle=useMemo(()=>template?({width:template.widthMm*scale,height:template.heightMm*scale}):undefined,[template,scale])
  function syncHistory(){setCanUndo(undoStack.current.length>0);setCanRedo(redoStack.current.length>0)}
  function checkpoint(){if(!template)return;undoStack.current.push(clone(template));if(undoStack.current.length>60)undoStack.current.shift();redoStack.current=[];syncHistory()}
  function restore(next:LabelTemplate){setTemplate(clone(next));setSelected(null)}
  function undo(){if(!template||!undoStack.current.length)return;redoStack.current.push(clone(template));restore(undoStack.current.pop()!);syncHistory()}
  function redo(){if(!template||!redoStack.current.length)return;undoStack.current.push(clone(template));restore(redoStack.current.pop()!);syncHistory()}
  useEffect(()=>{void (async()=>{const all=await getAllTemplates();setLibrary(all);const first=all.find(t=>t.source==='user')??createBlankTemplate('Untitled label',38,12);if(!all.some(t=>t.id===first.id))await saveTemplate(first);setTemplate(first)})()},[])
  useEffect(()=>{function key(e:KeyboardEvent){const mod=e.ctrlKey||e.metaKey;if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(mod&&e.key.toLowerCase()==='y'){e.preventDefault();redo()}else if(mod&&e.key.toLowerCase()==='d'&&selected){e.preventDefault();duplicateSelected()}else if((e.key==='Delete'||e.key==='Backspace')&&selected&&!['INPUT','TEXTAREA'].includes((e.target as HTMLElement)?.tagName)){e.preventDefault();removeSelected()}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[template,selected])
  async function switchTemplate(idValue:string){const found=await getTemplate(idValue);if(found){undoStack.current=[];redoStack.current=[];syncHistory();if(found.source==='official'){const personal=await duplicateTemplate(found.id);setTemplate(personal);setLibrary(await getAllTemplates());onNotice('A personal copy was created. You can edit it safely.')}else setTemplate(found);setSelected(null)}}
  function add(type:'text'|'barcode'|'qr'){if(!template)return;if(template.source==='official'){onNotice('Copy an official template before editing.');return}checkpoint();const el:LabelElement=type==='text'?{id:id(),type,text:'Edit text',xMm:2,yMm:2,widthMm:Math.min(24,template.widthMm-4),heightMm:5,fontSizePt:9,bold:false}:type==='barcode'?{id:id(),type,value:'1234567890',xMm:2,yMm:Math.max(2,template.heightMm-9),widthMm:Math.max(8,template.widthMm-4),heightMm:7}:{id:id(),type,value:'https://example.com',xMm:2,yMm:2,widthMm:Math.min(12,template.widthMm-4),heightMm:Math.min(12,template.heightMm-4)};setTemplate({...template,elements:[...template.elements,el],updatedAt:new Date().toISOString()});setSelected(el.id)}
  function updateElement(idValue:string,patch:Partial<LabelElement>,record=true){if(!template)return;if(record)checkpoint();setTemplate({...template,elements:template.elements.map(e=>e.id===idValue?({...e,...patch} as LabelElement):e),updatedAt:new Date().toISOString()})}
  function removeSelected(){if(!template||!selected)return;checkpoint();setTemplate({...template,elements:template.elements.filter(e=>e.id!==selected)});setSelected(null)}
  function duplicateSelected(){if(!template||!selected)return;const el=template.elements.find(e=>e.id===selected);if(!el)return;checkpoint();const cloneEl={...el,id:id(),xMm:Math.min(template.widthMm-el.widthMm,el.xMm+1),yMm:Math.min(template.heightMm-el.heightMm,el.yMm+1)};setTemplate({...template,elements:[...template.elements,cloneEl]});setSelected(cloneEl.id)}

  async function exportPNG(){
    if(!template)return
    const pxPerMm=12,canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(template.widthMm*pxPerMm));canvas.height=Math.max(1,Math.round(template.heightMm*pxPerMm))
    const ctx=canvas.getContext('2d');if(!ctx){onNotice('PNG export is not available in this browser.');return}
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)
    for(const el of template.elements){const x=el.xMm*pxPerMm,y=el.yMm*pxPerMm,w=el.widthMm*pxPerMm,h=el.heightMm*pxPerMm
      if(el.type==='text'){ctx.save();ctx.fillStyle='#111';ctx.font=`${el.bold?'bold ':''}${Math.max(1,el.fontSizePt*pxPerMm/2.83)}px ${el.fontFamily??'Arial'}`;ctx.textBaseline='top';ctx.textAlign=el.textAlign??'left';const tx=el.textAlign==='center'?x+w/2:el.textAlign==='right'?x+w:x;ctx.fillText(el.text,tx,y,w);ctx.restore()}
      else if(el.type==='qr'){try{const data=await QRCode.toDataURL(el.value||'https://example.com',{margin:0,width:Math.max(64,Math.round(w)),color:{dark:'#111',light:'#fff'}});const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject();img.src=data});ctx.drawImage(img,x,y,w,h)}catch{}}
      else if(el.type==='barcode'){try{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');JsBarcode(svg,el.value||'1234567890',{format:'CODE128',displayValue:true,fontSize:12,margin:0,background:'#fff',lineColor:'#111'});const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'});const url=URL.createObjectURL(blob);const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject();img.src=url});ctx.drawImage(img,x,y,w,h);URL.revokeObjectURL(url)}catch{}}
    }
    canvas.toBlob(blob=>{if(!blob){onNotice('PNG export failed.');return}const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`${template.name.replace(/[^a-z0-9-_]/gi,'_')}.png`;a.click();URL.revokeObjectURL(url);onNotice('PNG exported. Note: image export is for preview; printer calibration still required.')},'image/png')
  }
  async function save(){if(!template)return;setSaving(true);try{await saveTemplate({...template,updatedAt:new Date().toISOString()});setLibrary(await getAllTemplates());onNotice('Design saved locally.')}catch(e){onNotice(e instanceof Error?e.message:'Save failed')}finally{setSaving(false)}}
  function onPointerDown(e:PointerEvent<HTMLDivElement>,el:LabelElement){e.stopPropagation();checkpoint();setSelected(el.id);drag.current={id:el.id,startX:e.clientX,startY:e.clientY,origX:el.xMm,origY:el.yMm};e.currentTarget.setPointerCapture(e.pointerId)}
  function onPointerMove(e:PointerEvent<HTMLDivElement>){if(!drag.current||!template)return;const d=drag.current;const dx=(e.clientX-d.startX)/scale,dy=(e.clientY-d.startY)/scale;const target=template.elements.find(el=>el.id===d.id);if(!target)return;let x=Math.max(0,Math.min(template.widthMm-target.widthMm,d.origX+dx)),y=Math.max(0,Math.min(template.heightMm-target.heightMm,d.origY+dy));if(snap){x=Math.round(x/5)*5;y=Math.round(y/5)*5;x=Math.max(0,Math.min(template.widthMm-target.widthMm,x));y=Math.max(0,Math.min(template.heightMm-target.heightMm,y))}updateElement(d.id,{xMm:x,yMm:y},false)}
  if(!template)return <div className="designer-loading">Preparing Label Studio…</div>
  return <section className="designer-shell">
    <header className="designer-top"><button className="outline-btn" onClick={onBack}><ArrowLeft size={15}/> Exit designer</button><div className="designer-title"><strong>Label Studio</strong><small>{template.name} · {template.widthMm} × {template.heightMm} mm</small></div><button className="outline-btn" onClick={()=>void exportPNG()} title="Export label preview as PNG"><ImageDown size={15}/> PNG</button><button className="primary-btn" onClick={()=>void save()} disabled={saving}><Save size={15}/>{saving?'Saving…':'Save'}</button></header>
    <div className="designer-toolbar"><select value={template.id} onChange={e=>void switchTemplate(e.target.value)} aria-label="Choose template">{library.map(t=><option key={t.id} value={t.id}>{t.name}{t.source==='official'?' · Starter':''}</option>)}{!library.some(t=>t.id===template.id)&&<option value={template.id}>{template.name}</option>}</select><button title="Undo (Ctrl+Z)" disabled={!canUndo} onClick={undo}><Undo2 size={16}/> Undo</button><button title="Redo (Ctrl+Y or Ctrl+Shift+Z)" disabled={!canRedo} onClick={redo}><Redo2 size={16}/> Redo</button><button title="Add text" onClick={()=>add('text')}><Type size={16}/> Text</button><button title="Add barcode" onClick={()=>add('barcode')}><Barcode size={16}/> Barcode</button><button title="Add QR" onClick={()=>add('qr')}><QrCode size={16}/> QR</button><span className="toolbar-spacer"/><button title="Toggle grid" className={showGrid?'tool-active':''} onClick={()=>setShowGrid(!showGrid)}><Grid3X3 size={16}/></button><button title="Snap objects to 5 mm grid" className={snap?'tool-active':''} onClick={()=>setSnap(!snap)}><Magnet size={16}/></button><button title="Zoom out" onClick={()=>setZoom(z=>Math.max(25,z-10))}><ZoomOut size={16}/></button><span className="zoom-label">{zoom}%</span><button title="Zoom in" onClick={()=>setZoom(z=>Math.min(300,z+10))}><ZoomIn size={16}/></button><button title="Fit" onClick={()=>setZoom(100)}><Maximize2 size={16}/></button></div>
    <div className="designer-workspace"><div className="designer-stage" onPointerMove={onPointerMove} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} onClick={()=>setSelected(null)}><div className="stage-ruler">X / mm · 0 ─────────────────────────────────</div><div className="label-paper" style={paperStyle} onClick={e=>e.stopPropagation()}>{showGrid&&<div className="paper-grid" style={{backgroundSize:`${5*scale}px ${5*scale}px`}}/>}{template.elements.map(el=><div key={el.id} className={`canvas-element ${selected===el.id?'selected':''} ${el.type}`} style={{left:el.xMm*scale,top:el.yMm*scale,width:el.widthMm*scale,height:el.heightMm*scale}} onPointerDown={e=>onPointerDown(e,el)} onClick={e=>{e.stopPropagation();setSelected(el.id)}}>{el.type==='text'?<span style={{fontSize:Math.max(6,el.fontSizePt*scale/2.83),fontWeight:el.bold?700:400,textAlign:el.textAlign??'left',fontFamily:el.fontFamily??'Arial',width:'100%'}}>{el.text}</span>:el.type==='barcode'?<BarcodePreview value={el.value}/>:<QRPreview value={el.value}/>}</div>)}</div><div className="stage-caption">Physical preview · approximate on-screen size · final printer calibration required</div></div>
      <aside className="designer-inspector"><div className="inspector-head"><strong>Properties</strong>{selectedElement&&<button className="icon-btn" title="Delete element" onClick={removeSelected}><Trash2 size={15}/></button>}</div>{selectedElement?<><label>Type<input readOnly value={selectedElement.type}/></label>{selectedElement.type==='text'?<label>Text<textarea value={selectedElement.text} onChange={e=>updateElement(selectedElement.id,{text:e.target.value})}/></label>:<label>Value<input value={selectedElement.value} onChange={e=>updateElement(selectedElement.id,{value:e.target.value})}/></label>}<div className="inspector-grid">{(['xMm','yMm','widthMm','heightMm'] as const).map(k=><label key={k}>{k.replace('Mm',' (mm)')}<input type="number" min="0" step="0.1" value={selectedElement[k]} onChange={e=>updateElement(selectedElement.id,{[k]:Math.max(0,Number(e.target.value))})}/></label>)}</div>{selectedElement.type==='text'&&<><label>Text alignment<select value={selectedElement.textAlign??'left'} onChange={e=>updateElement(selectedElement.id,{textAlign:e.target.value as 'left'|'center'|'right'})}><option value='left'>Left</option><option value='center'>Center</option><option value='right'>Right</option></select></label><label>Font family<select value={selectedElement.fontFamily??'Arial'} onChange={e=>updateElement(selectedElement.id,{fontFamily:e.target.value})}><option>Arial</option><option>Helvetica</option><option>Georgia</option><option>Times New Roman</option><option>Courier New</option><option>Verdana</option></select></label><label>Font size (pt)<input type="number" min="1" max="100" value={selectedElement.fontSizePt} onChange={e=>updateElement(selectedElement.id,{fontSizePt:Math.max(1,Number(e.target.value))})}/></label><label className="inspector-check"><input type="checkbox" checked={!!selectedElement.bold} onChange={e=>updateElement(selectedElement.id,{bold:e.target.checked})}/> Bold</label></>}<button className="outline-btn full-width" onClick={duplicateSelected}><Copy size={14}/> Duplicate element</button></>:<div className="inspector-empty">Select an element on the label to edit its content and exact position.</div>}
      <div className="media-info"><strong>Label size</strong><span>{template.widthMm} × {template.heightMm} mm</span><small>{template.elements.length} elements · {template.source==='official'?'Starter (copy to edit)':'Personal template'}</small></div><small className="keyboard-help">Shortcuts: Ctrl/Cmd + Z undo · Ctrl/Cmd + Y redo · Ctrl/Cmd + D duplicate · Delete remove</small></aside></div>
  </section>
}
