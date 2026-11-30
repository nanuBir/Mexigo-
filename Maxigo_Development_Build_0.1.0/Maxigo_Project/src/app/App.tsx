import { useEffect, useState, type ReactNode } from 'react'
import {
  Home, LayoutGrid, Plus, History, Printer, Menu, Search, Bell, ChevronDown,
  Sun, Moon, Settings, HelpCircle, ShieldCheck, Cloud, CloudOff, Sparkles,
  ArrowUpRight, Clock3, FileText, ScanBarcode, QrCode, Layers, CircleUserRound,
  LockKeyhole, ChevronRight, X, Package, SlidersHorizontal, Activity, Wifi,
  CheckCircle2, AlertCircle, BookOpen, ShoppingBag
} from 'lucide-react'

type Page = 'home' | 'templates' | 'create' | 'records' | 'printers' | 'settings' | 'billora'
type Theme = 'dark' | 'light'

const navItems: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'templates', label: 'Templates', icon: LayoutGrid },
  { id: 'create', label: 'Create', icon: Plus },
  { id: 'records', label: 'History', icon: History },
  { id: 'printers', label: 'Printers', icon: Printer },
]
const titleMap: Record<Page, string> = {
  home: 'Workspace', templates: 'Template library', create: 'Create label',
  records: 'Print history', printers: 'Printer setup', settings: 'Settings', billora: 'Billora'
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [drawer, setDrawer] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('maxigo-theme') as Theme) || 'dark')
  const [notice, setNotice] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('maxigo-theme', theme)
  }, [theme])
  const go = (next: Page) => { setPage(next); setDrawer(false) }
  const showNotice = (s: string) => { setNotice(s); window.setTimeout(() => setNotice(''), 2600) }

  return <div className="app-frame">
    <aside className="desktop-sidebar">
      <Brand />
      <div className="workspace-switch" onClick={() => setDrawer(!drawer)}>
        <div className="workspace-avatar">M</div>
        <div className="workspace-meta"><strong>My workspace</strong><small>Starter plan</small></div>
        <ChevronDown size={16}/>
      </div>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav">
        {navItems.map(n => <NavButton key={n.id} active={page===n.id} item={n} onClick={()=>go(n.id)} />)}
      </nav>
      <div className="side-label side-label-gap">PRODUCTS</div>
      <button className="product-entry" onClick={()=>go('billora')}>
        <div className="product-mark billora-mark">B</div><div><strong>Billora</strong><small>Billing · Separate product</small></div><LockKeyhole size={14} className="muted-icon"/>
      </button>
      <div className="sidebar-bottom">
        <div className="sync-status"><span className="status-dot gray"/><div><strong>Offline-ready</strong><small>Cloud sync not connected</small></div><CloudOff size={15}/></div>
        <button className="side-quiet" onClick={()=>go('settings')}><Settings size={17}/> Settings</button>
        <button className="side-quiet" onClick={()=>showNotice('Help center is planned for a later phase.')}><HelpCircle size={17}/> Help & support</button>
        <div className="profile-mini"><div className="avatar">U</div><div><strong>Your account</strong><small>Local workspace</small></div><ChevronDown size={15}/></div>
      </div>
    </aside>

    {drawer && <div className="drawer-backdrop" onClick={()=>setDrawer(false)}><aside className="mobile-drawer" onClick={e=>e.stopPropagation()}>
      <div className="drawer-top"><Brand compact/><button className="icon-btn" onClick={()=>setDrawer(false)}><X/></button></div>
      <div className="drawer-workspace"><div className="workspace-avatar">M</div><div><strong>My workspace</strong><small>Starter plan</small></div></div>
      <nav className="side-nav">{navItems.map(n=><NavButton key={n.id} active={page===n.id} item={n} onClick={()=>go(n.id)}/>)}</nav>
      <div className="side-label side-label-gap">PRODUCTS</div>
      <button className="product-entry" onClick={()=>go('billora')}><div className="product-mark billora-mark">B</div><div><strong>Billora</strong><small>Separate subscription</small></div><LockKeyhole size={14}/></button>
      <button className="side-quiet" onClick={()=>go('settings')}><Settings size={17}/> Settings</button>
    </aside></div>}

    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn mobile-only" onClick={()=>setDrawer(true)} aria-label="Open menu"><Menu/></button>
        <div className="breadcrumb"><span>Maxigo</span><ChevronRight size={14}/><strong>{titleMap[page]}</strong></div>
        <div className="top-actions">
          <button className="icon-btn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Search"><Search/></button>
          <button className="icon-btn" onClick={()=>showNotice('Notifications will appear here when sync and jobs are implemented.')} aria-label="Notifications"><Bell/><span className="notification-dot"/></button>
          <button className="theme-toggle icon-btn" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle theme">{theme==='dark'?<Sun/>:<Moon/>}</button>
          <div className="top-avatar">U</div>
        </div>
      </header>
      {searchOpen && <div className="search-bar"><Search size={16}/><input autoFocus placeholder="Search templates, products and records (UI preview)" onKeyDown={e=>e.key==='Escape'&&setSearchOpen(false)}/><button onClick={()=>setSearchOpen(false)}>Esc</button></div>}
      <div className="content-wrap">
        {page==='home' && <HomePage onNavigate={go} onNotice={showNotice}/>}
        {page==='templates' && <TemplatesPage onNavigate={go} onNotice={showNotice}/>}
        {page==='create' && <CreatePage onNavigate={go} onNotice={showNotice}/>}
        {page==='records' && <RecordsPage onNotice={showNotice}/>}
        {page==='printers' && <PrintersPage onNotice={showNotice}/>}
        {page==='settings' && <SettingsPage theme={theme} onTheme={setTheme} onNotice={showNotice}/>}
        {page==='billora' && <BilloraPage onNavigate={go}/>}
      </div>
      <footer className="app-footer"><span>MAXIGO <b>•</b> Every count matters.</span><span>Foundation build 0.1.0</span></footer>
    </main>

    <nav className="mobile-nav">
      {navItems.map(n=><button key={n.id} className={`mobile-nav-item ${page===n.id?'active':''} ${n.id==='create'?'create-tab':''}`} onClick={()=>go(n.id)}>
        <n.icon size={n.id==='create'?22:19}/><span>{n.label}</span>
      </button>)}
    </nav>
    {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
  </div>
}

function Brand({compact=false}:{compact?:boolean}) {
  return <div className={`brand ${compact?'brand-compact':''}`}>
    <img src="/assets/mexigo-icon.png" alt="Mexigo logo"/>
    {!compact && <div className="brand-copy"><strong>MAXIGO</strong><span>LABEL STUDIO</span></div>}
  </div>
}
function NavButton({active,item,onClick}:{active:boolean,item:{id:Page;label:string;icon:typeof Home},onClick:()=>void}) {
  const Icon=item.icon
  return <button className={`side-nav-item ${active?'active':''} ${item.id==='create'?'create-side':''}`} onClick={onClick}>
    <Icon size={18}/><span>{item.label}</span>{item.id==='create'&&<span className="nav-plus">+</span>}
  </button>
}

function HomePage({onNavigate,onNotice}:{onNavigate:(p:Page)=>void,onNotice:(s:string)=>void}) {
  return <>
    <section className="welcome-row">
      <div><div className="eyebrow"><Sparkles size={14}/> YOUR LABEL WORKSPACE</div><h1>Make every label<br/><span>count.</span></h1><p>Design, organize and print with precision. Your workspace is ready to get started.</p></div>
      <div className="hero-art"><div className="hero-glow"/><div className="label-stack"><div className="sample-label"><small>MAXIGO • SAMPLE</small><strong>GOLD</strong><span>22K · 916</span><div className="sample-barcode"/></div><div className="label-back"/></div><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/></div>
    </section>
    <section className="quick-actions">
      <button className="quick-card primary" onClick={()=>onNavigate('create')}><div className="quick-icon"><Plus/></div><div><strong>Start designing</strong><small>Build a label from scratch</small></div><ArrowUpRight/></button>
      <button className="quick-card" onClick={()=>onNavigate('templates')}><div className="quick-icon"><LayoutGrid/></div><div><strong>Browse templates</strong><small>Start from a ready layout</small></div><ArrowUpRight/></button>
      <button className="quick-card" onClick={()=>onNavigate('printers')}><div className="quick-icon"><Printer/></div><div><strong>Set up printer</strong><small>Connect and calibrate</small></div><ArrowUpRight/></button>
    </section>
    <section className="dashboard-grid">
      <div className="panel recent-panel">
        <div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest workspace activity</p></div><button className="text-btn" onClick={()=>onNavigate('records')}>View history <ChevronRight size={15}/></button></div>
        <div className="empty-state"><div className="empty-icon"><History/></div><strong>No activity yet</strong><p>Your designs and print jobs will appear here.</p><button className="outline-btn" onClick={()=>onNavigate('create')}>Create your first label</button></div>
      </div>
      <div className="panel status-panel">
        <div className="panel-heading"><div><h2>Workspace status</h2><p>Setup overview</p></div><Activity size={18} className="green-icon"/></div>
        <StatusLine icon={CloudOff} title="Cloud sync" detail="Not connected" badge="Local mode"/>
        <StatusLine icon={Printer} title="Printer" detail="No printer configured" badge="Setup needed"/>
        <StatusLine icon={Layers} title="Templates" detail="Starter library coming soon" badge="0 saved"/>
        <button className="panel-link" onClick={()=>onNavigate('settings')}>Configure workspace <ArrowUpRight size={15}/></button>
      </div>
    </section>
    <section className="bottom-promo"><div className="promo-symbol"><ScanBarcode/></div><div><strong>Built for precision printing</strong><p>Set up your media and calibration profile before your first print.</p></div><button onClick={()=>onNavigate('printers')}>Printer setup <ChevronRight size={16}/></button></section>
  </>
}
function StatusLine({icon:Icon,title,detail,badge}:{icon:typeof Cloud,title:string,detail:string,badge:string}) {
  return <div className="status-line"><div className="status-icon"><Icon size={17}/></div><div className="status-text"><strong>{title}</strong><small>{detail}</small></div><span className="status-badge">{badge}</span></div>
}
function PageHeading({eyebrow,title,description,action}:{eyebrow:string,title:string,description:string,action?:ReactNode}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>
}
function TemplatesPage({onNavigate,onNotice}:{onNavigate:(p:Page)=>void,onNotice:(s:string)=>void}) {
  const categories=['All templates','Jewellery','Garments','Barcode & QR','Shipping']
  const [selected,setSelected]=useState('All templates')
  return <><PageHeading eyebrow="DESIGN STARTERS" title="Template library" description="Choose a starting point. Customize it to your product and media." action={<button className="primary-btn" onClick={()=>onNavigate('create')}><Plus size={17}/> New design</button>}/>
    <div className="filter-row">{categories.map(c=><button key={c} className={`filter-chip ${selected===c?'selected':''}`} onClick={()=>setSelected(c)}>{c}</button>)}</div>
    <div className="template-empty panel"><div className="empty-icon"><LayoutGrid/></div><h3>Template library is being built</h3><p>Official, tested templates will be added here. You’ll be able to filter by label size, category, roll profile and printer compatibility.</p><button className="outline-btn" onClick={()=>onNotice('Template catalog is planned. No sample template has been published yet.')}>About templates</button></div>
  </>
}
function CreatePage({onNavigate,onNotice}:{onNavigate:(p:Page)=>void,onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="LABEL STUDIO" title="Create a label" description="Choose how you want to begin. The full precision designer is coming in the next build."/>
    <div className="create-choice-grid">
      <button className="create-choice featured" onClick={()=>onNotice('Designer canvas is the next development milestone. This entry point is ready.')}>
        <div className="choice-art art-canvas"><div className="art-ruler"/><div className="art-paper"><div className="art-text-lines"/><div className="art-code"/></div><div className="art-cursor"/></div><span className="choice-tag">COMING NEXT</span><h2>Blank canvas</h2><p>Set exact size, place objects and design freely.</p><span className="choice-cta">Open designer <ArrowUpRight size={16}/></span>
      </button>
      <button className="create-choice" onClick={()=>onNavigate('templates')}><div className="choice-art art-template"><div className="mini-label"><span>GOLD</span><b>22K</b><small>916</small></div><div className="mini-label second"><span>PRODUCT</span><b>BARCODE</b><small>QR READY</small></div></div><h2>Use a template</h2><p>Start with a layout and fill in your details.</p><span className="choice-cta">Browse library <ArrowUpRight size={16}/></span>
      </button>
      <button className="create-choice" onClick={()=>onNotice('Product data import is planned. CSV and spreadsheet mapping will be supported after the core designer.')}>
        <div className="choice-art art-data"><div className="data-row"><span>Item name</span><b>Gold chain</b></div><div className="data-row"><span>Weight</span><b>12.450 g</b></div><div className="data-row"><span>Purity</span><b>22K / 916</b></div><div className="data-row"><span>Barcode</span><b>••••••••</b></div></div><h2>From product data</h2><p>Connect a product record to a label layout.</p><span className="choice-cta">Explore data tools <ArrowUpRight size={16}/></span>
      </button>
    </div>
  </>
}
function RecordsPage({onNotice}:{onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="YOUR OUTPUT" title="Print history" description="Track print jobs, repeat a previous label and inspect job details." action={<button className="outline-btn" onClick={()=>onNotice('Export is not implemented yet.')}>Export <ArrowUpRight size={15}/></button>}/>
    <div className="record-summary"><div className="panel summary-card"><span>Labels printed</span><strong>—</strong><small>Lifetime total</small></div><div className="panel summary-card"><span>Print jobs</span><strong>—</strong><small>Recorded jobs</small></div><div className="panel summary-card"><span>Reprints</span><strong>—</strong><small>Tracked repeats</small></div></div>
    <div className="panel empty-table"><div className="empty-icon"><History/></div><h3>No print records yet</h3><p>Print jobs will be recorded here once the print pipeline is implemented.</p></div>
  </>
}
function PrintersPage({onNotice}:{onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="DEVICE & MEDIA" title="Printer setup" description="Manage printer connections, media profiles and calibration." action={<button className="primary-btn" onClick={()=>onNotice('Printer discovery is not available in this foundation build. We will implement platform-specific adapters and verify hardware before enabling it.')}><Plus size={17}/> Add printer</button>}/>
    <div className="printer-layout"><div className="panel printer-empty"><div className="printer-illustration"><Printer size={40}/><div className="printer-paper"/></div><h2>No printer connected</h2><p>Maxigo’s printer engine will support tested adapters for OS printing, USB, Bluetooth, Wi-Fi/LAN and compatible thermal protocols.</p><button className="outline-btn" onClick={()=>onNotice('Connection discovery will be added after the rendering engine and adapter interface are ready.')}>Connection methods</button></div>
      <div className="panel calibration-info"><div className="panel-heading"><div><h2>Calibration</h2><p>Print alignment and media setup</p></div><SlidersHorizontal size={18}/></div><div className="calibration-step"><span>01</span><div><strong>Choose media</strong><small>Label width, height, gap and roll direction</small></div></div><div className="calibration-step"><span>02</span><div><strong>Test print</strong><small>Verify scale, offset and orientation</small></div></div><div className="calibration-step"><span>03</span><div><strong>Save profile</strong><small>Keep settings for this printer and media</small></div></div><div className="note-box"><AlertCircle size={16}/> Calibration requires a real test print. No automatic measurement is assumed.</div></div></div>
  </>
}
function SettingsPage({theme,onTheme,onNotice}:{theme:Theme,onTheme:(t:Theme)=>void,onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="PREFERENCES" title="Settings" description="Workspace appearance and project preferences."/><div className="settings-grid"><div className="panel setting-card"><div className="setting-title"><Sun/><div><strong>Appearance</strong><small>Choose your workspace theme</small></div></div><div className="theme-options"><button className={theme==='dark'?'selected':''} onClick={()=>onTheme('dark')}><Moon/> Dark</button><button className={theme==='light'?'selected':''} onClick={()=>onTheme('light')}><Sun/> Light</button></div></div><div className="panel setting-card"><div className="setting-title"><Cloud/><div><strong>Data & backup</strong><small>Local storage is used in this foundation build</small></div></div><button className="outline-btn" onClick={()=>onNotice('Backup/export workflows are scheduled after local database implementation.')}>Backup settings</button></div><div className="panel setting-card"><div className="setting-title"><ShieldCheck/><div><strong>Privacy & devices</strong><small>Account security and device management</small></div></div><button className="outline-btn" onClick={()=>onNotice('Account/device security settings require authentication services, planned for a later phase.')}>Security settings</button></div></div></>
}
function BilloraPage({onNavigate}:{onNavigate:(p:Page)=>void}) {
  return <div className="billora-locked panel"><div className="billora-hero-mark">B</div><div className="eyebrow">INDEPENDENT PRODUCT</div><h1>Billora</h1><p>Billing, receipts and business management are a separate product with their own account, subscription, data and administration.</p><div className="lock-notice"><LockKeyhole size={18}/><div><strong>Separate subscription required</strong><small>Your Maxigo subscription does not unlock Billora.</small></div></div><button className="primary-btn" onClick={()=>onNavigate('home')}>Return to Maxigo <ChevronRight size={16}/></button></div>
}

export default App
