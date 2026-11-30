import { useEffect, useState } from 'react';
import { db, type PrintRecord } from '../../data/db';

export function RecordsPage({ onReprint }: { onReprint: (r: PrintRecord) => void }) {
  const [rows, setRows] = useState<PrintRecord[] | null>(null);
  useEffect(() => { db.records.orderBy('createdAt').reverse().limit(100).toArray().then(setRows); }, []);
  return (
    <section className="page">
      <h1>Records</h1>
      {rows && !rows.length && <p className="mute">Nothing saved yet. Create a label and press Save to see it here.</p>}
      <ul className="rows">
        {rows?.map(r => (
          <li key={r.id}>
            <div><b>{r.values.product_name || r.values.style || 'Label'}</b><span>{r.templateName}, {r.copies} {r.copies > 1 ? 'copies' : 'copy'}, {new Date(r.createdAt).toLocaleDateString()}</span></div>
            <button onClick={() => onReprint(r)}>Reprint</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
