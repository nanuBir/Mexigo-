import { useEffect, useState } from 'react';
import { templates } from '../assets/templates';
import type { Values } from '../core/types';
import { db, getShop, setShop, type PrintRecord } from '../data/db';
import { Icon } from './Icon';
import { Splash } from './Splash';
import { HomePage } from '../features/home/HomePage';
import { TemplatesPage } from '../features/templates/TemplatesPage';
import { CreatePage } from '../features/designer/CreatePage';
import { RecordsPage } from '../features/records/RecordsPage';
import { PrinterPage } from '../features/print/PrinterPage';
import { PlansPage } from '../features/subscription/PlansPage';

type View = 'home' | 'templates' | 'create' | 'records' | 'printer' | 'plans';
const tabs: [View, string, string][] = [['home', 'Home', 'home'], ['templates', 'Templates', 'grid'], ['create', 'Create', 'plus'], ['records', 'Records', 'list'], ['printer', 'Printer', 'printer']];

export function App() {
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>('home');
  const [drawer, setDrawer] = useState(false);
  const [shop, setShopName] = useState('');
  const [tid, setTid] = useState(templates[0].id);
  const [initial, setInitial] = useState<Values | undefined>();
  useEffect(() => {
    Promise.all([getShop().then(setShopName).catch(() => {}), new Promise(r => setTimeout(r, 1800))]).then(() => setReady(true));
  }, []);
  if (!ready) return <Splash />;

  const template = templates.find(t => t.id === tid) ?? templates[0];
  const go = (v: View) => { setView(v); setDrawer(false); };
  const create = (id: string, values?: Values) => { setTid(id); setInitial(values); setView('create'); };
  const reprint = (r: PrintRecord) => create(r.templateId, r.values);
  const backup = async () => {
    const data = { app: 'maxigo', version: 1, exportedAt: new Date().toISOString(), records: await db.records.toArray(), settings: await db.settings.toArray() };
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    a.download = 'maxigo-backup.json'; a.click(); setDrawer(false);
  };

  return (
    <>
      <header className="hdr">
        <button className="ib" onClick={() => setDrawer(true)} aria-label="Open menu"><Icon n="menu" /></button>
        <span className="shop">{shop || 'Maxigo'}</span>
        <button className="ib" title="Account (sign-in arrives later)" aria-label="Account"><Icon n="user" /></button>
        <button className="ib bt" title="Printer not connected" aria-label="Printer status: not connected"><Icon n="bt" /></button>
      </header>
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <aside className={`drawer ${drawer ? 'open' : ''}`} aria-hidden={!drawer}>
        <h2>Maxigo</h2>
        <label className="dl"><span>Shop name</span>
          <input defaultValue={shop} placeholder="Your shop" onBlur={e => { setShopName(e.target.value.trim()); setShop(e.target.value.trim()); }} />
        </label>
        <button onClick={() => go('plans')}>Plans</button>
        <button onClick={backup}>Export backup (JSON)</button>
        <p className="mute small">Version 0.1.0, English. Works offline. Data stays on this device.</p>
      </aside>
      <main>
        {view === 'home' && <HomePage shop={shop} onReprint={reprint} onCreate={() => create(tid)} />}
        {view === 'templates' && <TemplatesPage templates={templates} shop={shop} onPick={id => create(id)} />}
        {view === 'create' && <CreatePage templates={templates} template={template} initial={initial} shop={shop} onPick={id => { setTid(id); setInitial(undefined); }} />}
        {view === 'records' && <RecordsPage onReprint={reprint} />}
        {view === 'printer' && <PrinterPage />}
        {view === 'plans' && <PlansPage />}
      </main>
      <nav className="nav">
        {tabs.map(([v, label, icon]) => (
          <button key={v} className={`${view === v ? 'on' : ''} ${v === 'create' ? 'mid' : ''}`} onClick={() => v === 'create' ? create(tid) : go(v)} aria-label={label}>
            <Icon n={icon} /><span>{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
