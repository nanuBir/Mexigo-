import { useMemo, useState } from 'react';
import type { Template, Values } from '../../core/types';
import { LabelPreview } from '../print/LabelPreview';

export function TemplatesPage({ templates, shop, onPick }: { templates: Template[]; shop: string; onPick: (id: string) => void }) {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(templates.map(t => t.category)))];
  const list = templates.filter(t => cat === 'All' || t.category === cat);
  const sample = (t: Template): Values => Object.fromEntries(t.fields.map(f => [f.key, f.key === 'shop' && shop ? shop : f.sample]));
  const samples = useMemo(() => Object.fromEntries(templates.map(t => [t.id, sample(t)])), [templates, shop]);
  return (
    <section className="page">
      <h1>Templates</h1>
      <div className="chips">{cats.map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      {list.map(t => (
        <button className="card" key={t.id} onClick={() => onPick(t.id)}>
          <LabelPreview t={t} v={samples[t.id]} />
          <span>{t.name}</span>
        </button>
      ))}
    </section>
  );
}
