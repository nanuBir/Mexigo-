import { useEffect, useState } from 'react';
import type { Template, Values } from '../../core/types';
import { LabelPreview } from '../print/LabelPreview';
import { renderLabel, exportPng, exportPdf } from '../print/render';
import { db } from '../../data/db';

// Easy mode: pick a template, fill the details, preview, export. Advanced canvas mode comes later.
export function CreatePage({ templates, template, initial, shop, onPick }: { templates: Template[]; template: Template; initial?: Values; shop: string; onPick: (id: string) => void }) {
  const base = (t: Template): Values => Object.fromEntries(t.fields.map(f => [f.key, f.key === 'shop' && shop ? shop : f.sample]));
  const [v, setV] = useState<Values>(initial ?? base(template));
  const [copies, setCopies] = useState(1);
  const [msg, setMsg] = useState('');
  useEffect(() => { setV(initial ?? base(template)); }, [template.id, initial]);
  const say = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2200); };
  const name = `${template.id}-${(v.product_name || v.style || 'label').replace(/\W+/g, '-')}`;
  const out = async (kind: 'png' | 'pdf') => {
    const c = await renderLabel(template, v, template.roll.dpi / 25.4);
    if (kind === 'png') exportPng(c, name); else await exportPdf(c, template, copies, name);
    say(kind === 'png' ? 'PNG exported' : 'PDF exported');
  };
  const save = async () => { await db.records.add({ templateId: template.id, templateName: template.name, values: v, copies, createdAt: Date.now() }); say('Saved to Records'); };
  return (
    <section className="page">
      <h1>Create label</h1>
      <select value={template.id} onChange={e => onPick(e.target.value)} aria-label="Template">
        {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>
      <LabelPreview t={template} v={v} guides />
      <p className="mute small">Dashed gold line is the safe margin. The red line marks the fold. Neither prints.</p>
      <div className="form">
        {template.fields.map(f => (
          <label key={f.key}><span>{f.label}</span>
            <input value={v[f.key] ?? ''} onChange={e => setV({ ...v, [f.key]: e.target.value })} inputMode={['weight', 'price', 'mrp'].includes(f.key) ? 'decimal' : 'text'} />
          </label>
        ))}
        <label><span>Copies</span><input type="number" min={1} max={100} value={copies} onChange={e => setCopies(Math.max(1, Number(e.target.value) || 1))} /></label>
      </div>
      <div className="sticky">
        {msg && <div className="toast" role="status">{msg}</div>}
        <button onClick={() => out('png')}>Export PNG</button>
        <button onClick={() => out('pdf')}>Export PDF</button>
        <button className="primary" onClick={save}>Save</button>
      </div>
    </section>
  );
}
