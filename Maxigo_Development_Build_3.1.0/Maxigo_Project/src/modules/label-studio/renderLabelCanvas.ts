import JsBarcode from 'jsbarcode'
import QRCode from 'qrcode'
import type { LabelTemplate } from '../templates/templateModel'

export const PRINT_PIXELS_PER_MM = 12
export function printRasterDimensions(widthMm:number,heightMm:number){return {width:Math.max(1,Math.round(widthMm*PRINT_PIXELS_PER_MM)),height:Math.max(1,Math.round(heightMm*PRINT_PIXELS_PER_MM))}}
/** Render a label at 12 px/mm (about 304.8 DPI) for print output. */
export async function renderLabelCanvas(template: LabelTemplate): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  const dimensions=printRasterDimensions(template.widthMm,template.heightMm)
  canvas.width=dimensions.width
  canvas.height=dimensions.height
  const pxPerMm=PRINT_PIXELS_PER_MM
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas rendering is not available in this browser.')
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height)
  for (const el of template.elements) {
    if (el.visible === false) continue
    const w=el.widthMm*pxPerMm,h=el.heightMm*pxPerMm,x=-w/2,y=-h/2
    ctx.save();ctx.translate((el.xMm+el.widthMm/2)*pxPerMm,(el.yMm+el.heightMm/2)*pxPerMm);ctx.rotate((el.rotationDeg??0)*Math.PI/180)
    const fill=el.fillColor??(el.type==='text'?'transparent':'#fff')
    if(fill!=='transparent'){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
    if(el.strokeColor&&el.strokeWidthMm){ctx.strokeStyle=el.strokeColor;ctx.lineWidth=el.strokeWidthMm*pxPerMm;ctx.strokeRect(x,y,w,h)}
    if(el.type==='text'){
      const fontPx=Math.max(1,el.fontSizePt*pxPerMm/2.83),tracking=(el.letterSpacingPt??0)*pxPerMm/2.83,lineHeight=fontPx*(el.lineHeight??1.1)
      ctx.fillStyle=el.textColor??'#111';ctx.font=`${el.bold?'bold ':''}${fontPx}px ${el.fontFamily??'Arial'}`;ctx.textBaseline='top'
      const lines:string[]=[];for(const src of el.text.split('\n')){let line='';for(const word of src.split(/\s+/)){const cand=line?`${line} ${word}`:word;if(line&&ctx.measureText(cand).width+Math.max(0,cand.length-1)*tracking>w){lines.push(line);line=word}else line=cand}lines.push(line)}
      const total=lines.length*lineHeight;let top=y;if(el.verticalAlign==='middle')top=y+(h-total)/2;else if(el.verticalAlign==='bottom')top=y+h-total
      for(let i=0;i<lines.length;i++){const line=lines[i],measured=ctx.measureText(line).width+Math.max(0,line.length-1)*tracking;let left=x;if(el.textAlign==='center')left=x+(w-measured)/2;else if(el.textAlign==='right')left=x+w-measured;for(const char of line){ctx.fillText(char,left,top+i*lineHeight);left+=ctx.measureText(char).width+tracking}}
    }else if(el.type==='qr'){
      const url=await QRCode.toDataURL(el.value||' ',{margin:0,width:Math.max(64,Math.round(w)),color:{dark:el.textColor??'#111',light:el.fillColor??'#fff'}})
      const image=await loadImage(url);ctx.drawImage(image,x,y,w,h)
    }else{
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');JsBarcode(svg,el.value||'1234567890',{format:'CODE128',displayValue:true,fontSize:12,margin:0,background:el.fillColor??'#fff',lineColor:el.textColor??'#111'})
      const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));const image=await loadImage(url);ctx.drawImage(image,x,y,w,h);URL.revokeObjectURL(url)
    }
    ctx.restore()
  }
  return canvas
}
function loadImage(src:string):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Could not render barcode/QR image.'));img.src=src})
}
