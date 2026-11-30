import { useState, type FormEvent } from 'react'
import { X, Save } from 'lucide-react'
import { createBlankTemplate, type TemplateCategory } from './templateModel'
import { saveTemplate } from './templateStore'

const categories: TemplateCategory[] = ['Jewellery','Garments','Barcode & QR','Shipping','General']

export default function TemplateForm({onSaved,onCancel}:{onSaved:()=>void,onCancel:()=>void}) {
  const [name,setName]=useState('')
  const [width,setWidth]=useState('38')
  const [height,setHeight]=useState('12')
  const [category,setCategory]=useState<TemplateCategory>('Jewellery')
  const [error,setError]=useState('')
  const [saving,setSaving]=useState(false)
  async function submit(e:FormEvent) {
    e.preventDefault()
    const w=Number(width),h=Number(height)
    if(!name.trim()) return setError('Please enter a template name.')
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0||w>300||h>300) return setError('Dimensions must be greater than 0 and no more than 300 mm.')
    setSaving(true);setError('')
    try { await saveTemplate(createBlankTemplate(name,w,h,category)); onSaved() }
    catch(err) { setError(err instanceof Error?err.message:'Could not save template.') }
    finally { setSaving(false) }
  }
  return <div className="modal-scrim" onClick={onCancel}><form className="template-form modal-card" onClick={e=>e.stopPropagation()} onSubmit={submit}>
    <div className="modal-heading"><div><h2>New template</h2><p>Save a physical label format to your local library.</p></div><button type="button" className="icon-btn" onClick={onCancel}><X size={18}/></button></div>
    <label>Template name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Gold tag 38 × 12 mm" autoFocus/></label>
    <div className="form-two"><label>Width (mm)<input inputMode="decimal" type="number" min="0.1" max="300" step="0.1" value={width} onChange={e=>setWidth(e.target.value)}/></label><label>Height (mm)<input inputMode="decimal" type="number" min="0.1" max="300" step="0.1" value={height} onChange={e=>setHeight(e.target.value)}/></label></div>
    <label>Category<select value={category} onChange={e=>setCategory(e.target.value as TemplateCategory)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
    {error&&<div className="form-error">{error}</div>}
    <div className="modal-actions"><button type="button" className="outline-btn" onClick={onCancel}>Cancel</button><button className="primary-btn" disabled={saving}><Save size={16}/>{saving?'Saving…':'Save template'}</button></div>
  </form></div>
}
