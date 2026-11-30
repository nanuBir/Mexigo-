import { useEffect, useState } from 'react';
import { db, type PrintRecord } from '../../data/db';

export function HomePage({ shop, onReprint, onCreate }: { shop: string; onReprint: (r: PrintRecord) => void; onCreate: () => void }) {
  const [recent, setRecent] = useState<PrintRecord[]>([]);
  const [month, setMonth] = useState(0);
  useEffect(() => {
    db.records.orderBy('createdAt').reverse().limit(3).toArray().then(setRecent);
    const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0);
    db.records.where('createdAt').aboveOrEqual(start.getTime()).toArray().then(r => setMonth(r.reduce((a, x) => a + x.copies, 0)));
  }, []);
  const last = recent[0];
  return (
    <section className="page">
      <h1>{shop ? `Welcome back, ${shop}` : 'Welcome to Maxigo'}</h1>
      {last
        ? <button className="hero" onClick={() => onReprint(last)}>Reprint last label<span>{last.values.product_name || last.values.style}</span></button>
        : <button className="hero" onClick={onCreate}>Create your first label<span>Pick a template, add details, export</span></button>}
      <p className="stat"><b>{month}</b> labels this month</p>
      {recent.length > 0 && <><h2>Recent</h2>
        <ul className="rows">{recent.map(r => <li key={r.id}><div><b>{r.values.product_name || r.values.style}</b><span>{r.templateName}</span></div><button onClick={() => onReprint(r)}>Reprint</button></li>)}</ul></>}
    </section>
  );
}
