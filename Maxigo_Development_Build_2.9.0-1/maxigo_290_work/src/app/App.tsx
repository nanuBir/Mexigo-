import { useEffect, useState, type ReactNode } from 'react'
import TemplateForm from '../modules/templates/TemplateForm'
import { getAllTemplates, deleteTemplate, duplicateTemplate } from '../modules/templates/templateStore'
import type { LabelTemplate } from '../modules/templates/templateModel'
import Designer from '../modules/label-studio/Designer'
import PrinterCalibration from '../modules/printers/PrinterCalibration'
import PrinterProfiles from '../modules/printers/PrinterProfiles'
import PrintQueue from '../modules/printers/PrintQueue'
import PrinterEngineFoundation from '../modules/printers/PrinterEngineFoundation'
import UsbConnectionPanel from '../modules/printers/UsbConnectionPanel'
import BluetoothConnectionPanel from '../modules/printers/BluetoothConnectionPanel'
import NativeBluetoothSppPanel from '../modules/printers/NativeBluetoothSppPanel'
import NativeUsbConnectionPanel from '../modules/printers/NativeUsbConnectionPanel'
import NativeLanConnectionPanel from '../modules/printers/NativeLanConnectionPanel'
import ProductsPage from '../modules/products/ProductsPage'
import RecordsPage from '../modules/records/RecordsPage'
import { getProducts } from '../modules/products/productStore'
import type { ProductRecord } from '../modules/products/productModel'
import {
  Home, LayoutGrid, Plus, History, Printer, Menu, Search, Bell, ChevronDown, Package,
  Sun, Moon, Settings, HelpCircle, ShieldCheck, Cloud, CloudOff, Sparkles,
  ArrowUpRight, ScanBarcode, Layers, LockKeyhole, ChevronRight, X,
  SlidersHorizontal, Activity, CheckCircle2, AlertCircle
} from 'lucide-react'

type Page = 'home' | 'templates' | 'create' | 'designer' | 'products' | 'records' | 'printers' | 'settings' | 'billora'
type Theme = 'dark' | 'light'

const navItems: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'templates', label: 'Templates', icon: LayoutGrid },
  { id: 'create', label: 'Create', icon: Plus },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'records', label: 'History', icon: History },
  { id: 'printers', label: 'Printers', icon: Printer },
]
const titleMap: Record<Page, string> = {
  home: 'Workspace', templates: 'Template library', create: 'Create label', designer: 'Label Studio', products: 'Products',
  records: 'Print history', printers: 'Printer setup', settings: 'Settings', billora: 'Billora'
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [drawer, setDrawer] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('maxigo-theme') as Theme) || 'dark')
  const [notice, setNotice] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [templates, setTemplates] = useState<LabelTemplate[]>([])
  const [dataError, setDataError] = useState('')
  const refreshTemplates = async () => {
    try { setTemplates(await getAllTemplates()); setDataError('') }
    catch (error) { setDataError(error instanceof Error ? error.message : 'Local storage unavailable') }
  }
  useEffect(() => { void refreshTemplates() }, [])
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
        {page==='home' && <HomePage onNavigate={go} onNotice={showNotice} templateCount={templates.length} dataError={dataError}/>} 
        {page==='templates' && <TemplatesPage onNavigate={go} onNotice={showNotice}/>} 
        {page==='create' && <CreatePage onNavigate={go} onNotice={showNotice}/>}
        {page==='designer' && <Designer onBack={()=>go('create')} onNotice={showNotice}/>}
        {page==='products' && <ProductsPage onNotice={showNotice}/>} 
        {page==='records' && <RecordsPage onNotice={showNotice}/>}
        {page==='printers' && <PrintersPage onNotice={showNotice}/>}
        {page==='settings' && <SettingsPage theme={theme} onTheme={setTheme} onNotice={showNotice}/>}
        {page==='billora' && <BilloraPage onNavigate={go}/>}
      </div>
      <footer className="app-footer"><span>MAXIGO <b>•</b> Every count matters.</span><span>Build 2.4.0</span></footer>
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

function HomePage({onNavigate,onNotice,templateCount,dataError}:{onNavigate:(p:Page)=>void,onNotice:(s:string)=>void,templateCount:number,dataError:string}) {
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
        <StatusLine icon={Layers} title="My templates" detail={`${templateCount} saved on this device`} badge={`${templateCount} saved`}/>{dataError && <div className="note-box"><AlertCircle size={15}/>{dataError}</div>}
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
  const categories=['All templates','Jewellery','Garments','Barcode & QR','Shipping','General']
  const [selected,setSelected]=useState('All templates')
  const [query,setQuery]=useState('')
  const [templates,setTemplates]=useState<LabelTemplate[]>([])
  const [loading,setLoading]=useState(true)
  const [form,setForm]=useState(false)
  const [error,setError]=useState('')
  async function refresh(){setLoading(true);try{setTemplates(await getAllTemplates());setError('')}catch(e){setError(e instanceof Error?e.message:'Local database unavailable')}finally{setLoading(false)}}
  useEffect(()=>{void refresh()},[])
  const filtered=templates.filter(t=>(selected==='All templates'||t.category===selected)&&`${t.name} ${t.category} ${t.widthMm} ${t.heightMm}`.toLowerCase().includes(query.trim().toLowerCase()))
  async function copy(id:string){try{const copy=await duplicateTemplate(id);await refresh();onNotice(`Personal copy saved: ${copy.name}`)}catch(e){onNotice(e instanceof Error?e.message:'Copy failed')}}
  async function remove(t:LabelTemplate){if(t.source==='official')return onNotice('Starter templates are protected. Copy them to customize.');if(!confirm(`Delete “${t.name}” from this device?`))return;try{await deleteTemplate(t.id);await refresh()}catch(e){onNotice(e instanceof Error?e.message:'Delete failed')}}
  return <>
    <PageHeading eyebrow="DESIGN STARTERS" title="Template library" description="Choose a starting point or save your own physical label format." action={<button className="primary-btn" onClick={()=>setForm(true)}><Plus size={17}/> New template</button>}/>
    <div className="filter-row">{categories.map(c=><button key={c} className={`filter-chip ${selected===c?'selected':''}`} onClick={()=>setSelected(c)}>{c}</button>)}</div>
    <div className="template-library-tools"><label className="template-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by template, category or size…"/></label><span>{filtered.length} of {templates.length} layouts</span></div>
    {error&&<div className="note-box"><AlertCircle size={16}/>{error}</div>}
    {loading?<div className="template-empty panel"><div className="empty-icon"><Activity/></div><p>Loading local templates…</p></div>:filtered.length===0?<div className="template-empty panel"><div className="empty-icon"><LayoutGrid/></div><h3>No templates here yet</h3><p>No layout matches this search. Clear the search or choose another category.</p><button className="outline-btn" onClick={()=>setForm(true)}>Create template</button></div>:
    <div className="template-grid">{filtered.map(t=><article className="template-card panel" key={t.id}>
      <div className="template-preview"><div className="preview-label" style={{aspectRatio:`${t.widthMm}/${t.heightMm}`,maxWidth:'100%',maxHeight:110}}><span className="preview-text">{t.elements.some(e=>e.type==='text')?'LABEL TEXT':'BLANK LABEL'}</span>{t.elements.some(e=>e.type==='barcode')&&<div className="preview-bars"/>}</div><span className={`source-badge ${t.source}`}>{t.source==='official'?'STARTER':'MY TEMPLATE'}</span></div>
      <div className="template-card-body"><div className="template-category">{t.category}</div><h3>{t.name}</h3><p>{t.widthMm} × {t.heightMm} mm</p><div className="template-actions"><button className="outline-btn" onClick={()=>copy(t.id)}>Make a copy</button><button className="text-btn" onClick={()=>remove(t)}>{t.source==='user'?'Delete':'Protected'}</button></div></div>
    </article>)}</div>}
    {form&&<TemplateForm onCancel={()=>setForm(false)} onSaved={()=>{setForm(false);void refresh();onNotice('Template saved on this device.')}}/>}
  </>
}
function CreatePage({onNavigate,onNotice}:{onNavigate:(p:Page)=>void,onNotice:(s:string)=>void}) {
  const [form,setForm]=useState(false)
  const [products,setProducts]=useState<ProductRecord[]>([])
  const [templates,setTemplates]=useState<LabelTemplate[]>([])
  const [selectedProduct,setSelectedProduct]=useState('')
  const [selectedTemplate,setSelectedTemplate]=useState('')
  const [loading,setLoading]=useState(true)
  const [workflowError,setWorkflowError]=useState('')
  useEffect(()=>{void (async()=>{try{const [p,t]=await Promise.all([getProducts(),getAllTemplates()]);setProducts(p);setTemplates(t);setSelectedProduct(p[0]?.id??'');setSelectedTemplate(t[0]?.id??'')}catch(e){setWorkflowError(e instanceof Error?e.message:'Could not load local data')}finally{setLoading(false)}})()},[])
  function startProductWorkflow(){const product=products.find(p=>p.id===selectedProduct);const template=templates.find(t=>t.id===selectedTemplate);if(!product||!template){setWorkflowError('Choose a saved product and a template first.');return}sessionStorage.setItem('maxigo-product-label-launch',JSON.stringify({product,templateId:template.id,templateName:template.name,startedAt:new Date().toISOString()}));onNavigate('designer');onNotice('Product and template loaded into Label Studio. A personal copy will be created for editing.')}
  return <><PageHeading eyebrow="LABEL STUDIO" title="Create a label" description="Choose a workflow: design freely or build a label from saved product information."/>
    <div className="create-choice-grid">
      <button className="create-choice featured" onClick={()=>onNavigate('designer')}>
        <div className="choice-art art-canvas"><div className="art-ruler"/><div className="art-paper"><div className="art-text-lines"/><div className="art-code"/></div><div className="art-cursor"/></div><span className="choice-tag">DESIGNER</span><h2>Open Label Studio</h2><p>Start a blank canvas or choose a saved template. Add and move text, barcode and QR placeholders.</p><span className="choice-cta">Open designer <ArrowUpRight size={16}/></span>
      </button>
      <button className="create-choice" onClick={()=>onNavigate('templates')}><div className="choice-art art-template"><div className="mini-label"><span>GOLD</span><b>22K</b><small>916</small></div><div className="mini-label second"><span>PRODUCT</span><b>BARCODE</b><small>QR READY</small></div></div><h2>Use a template</h2><p>Copy a starter layout or reuse your saved label formats.</p><span className="choice-cta">Browse library <ArrowUpRight size={16}/></span>
      </button>
      <button className="create-choice" onClick={()=>onNavigate('products')}><div className="choice-art art-data"><div className="data-row"><span>Item name</span><b>Gold chain</b></div><div className="data-row"><span>Weight</span><b>12.450 g</b></div><div className="data-row"><span>Purity</span><b>22K / 916</b></div><div className="data-row"><span>Barcode</span><b>••••••••</b></div></div><h2>Manage products</h2><p>Save and organize product details, item codes, barcode values, prices and weights.</p><span className="choice-cta">Open products <ArrowUpRight size={16}/></span>
      </button>
    </div>
    <section className="panel product-label-workflow"><div className="workflow-heading"><div><div className="eyebrow">INTEGRATED WORKFLOW · 2.0</div><h2>Make label from product</h2><p>Load product fields into a template, then edit the personalized copy in Label Studio.</p></div><div className="workflow-icon"><Layers size={20}/></div></div>
      {loading?<p className="workflow-muted">Loading local products and templates…</p>:<div className="workflow-form"><label>Product<select value={selectedProduct} onChange={e=>setSelectedProduct(e.target.value)}><option value="">Select product…</option>{products.map(p=><option key={p.id} value={p.id}>{p.name}{p.sku?` · ${p.sku}`:''}</option>)}</select></label><label>Template<select value={selectedTemplate} onChange={e=>setSelectedTemplate(e.target.value)}><option value="">Select template…</option>{templates.map(t=><option key={t.id} value={t.id}>{t.name} · {t.widthMm}×{t.heightMm} mm</option>)}</select></label><button className="primary-btn" onClick={startProductWorkflow} disabled={!products.length||!templates.length||!selectedProduct||!selectedTemplate}><ScanBarcode size={16}/> Load product into template</button></div>}
      {workflowError&&<div className="note-box"><AlertCircle size={15}/>{workflowError}</div>}{!loading&&!products.length&&<div className="workflow-empty"><span>No products saved yet.</span><button className="outline-btn" onClick={()=>onNavigate('products')}>Add product</button></div>}
      <small className="workflow-footnote">Supported placeholders are replaced in the working copy: product name, SKU, barcode, brand, purity, price, gross/net/stone weight, size and color. Original templates remain unchanged.</small>
    </section>
    {form&&<TemplateForm onCancel={()=>setForm(false)} onSaved={()=>{setForm(false);onNavigate('templates');onNotice('Blank template saved locally.')}}/>}
  </>
}
function PrintersPage({onNotice}:{onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="DEVICE & MEDIA" title="Printer setup" description="Manage printer connections, media profiles and calibration." action={<button className="primary-btn" onClick={()=>onNotice('Printer discovery is not available in this foundation build. We will implement platform-specific adapters and verify hardware before enabling it.')}><Plus size={17}/> Add printer</button>}/>
    <UsbConnectionPanel onNotice={onNotice}/>
    <BluetoothConnectionPanel onNotice={onNotice}/>
    <NativeBluetoothSppPanel onNotice={onNotice}/>
    <NativeUsbConnectionPanel onNotice={onNotice}/>
    <NativeLanConnectionPanel onNotice={onNotice}/>
    <PrinterEngineFoundation onNotice={onNotice}/>
    <PrinterProfiles onNotice={onNotice}/>
    <PrintQueue onNotice={onNotice}/>
    <PrinterCalibration onNotice={onNotice}/>
  </>
}
function SettingsPage({theme,onTheme,onNotice}:{theme:Theme,onTheme:(t:Theme)=>void,onNotice:(s:string)=>void}) {
  return <><PageHeading eyebrow="PREFERENCES" title="Settings" description="Workspace appearance and project preferences."/><div className="settings-grid"><div className="panel setting-card"><div className="setting-title"><Sun/><div><strong>Appearance</strong><small>Choose your workspace theme</small></div></div><div className="theme-options"><button className={theme==='dark'?'selected':''} onClick={()=>onTheme('dark')}><Moon/> Dark</button><button className={theme==='light'?'selected':''} onClick={()=>onTheme('light')}><Sun/> Light</button></div></div><div className="panel setting-card"><div className="setting-title"><Cloud/><div><strong>Data & backup</strong><small>Local storage is used in this foundation build</small></div></div><button className="outline-btn" onClick={()=>onNotice('Backup/export workflows are scheduled after local database implementation.')}>Backup settings</button></div><div className="panel setting-card"><div className="setting-title"><ShieldCheck/><div><strong>Privacy & devices</strong><small>Account security and device management</small></div></div><button className="outline-btn" onClick={()=>onNotice('Account/device security settings require authentication services, planned for a later phase.')}>Security settings</button></div></div></>
}
function BilloraPage({onNavigate}:{onNavigate:(p:Page)=>void}) {
  return <div className="billora-locked panel"><div className="billora-hero-mark">B</div><div className="eyebrow">INDEPENDENT PRODUCT</div><h1>Billora</h1><p>Billing, receipts and business management are a separate product with their own account, subscription, data and administration.</p><div className="lock-notice"><LockKeyhole size={18}/><div><strong>Separate subscription required</strong><small>Your Maxigo subscription does not unlock Billora.</small></div></div><button className="primary-btn" onClick={()=>onNavigate('home')}>Return to Maxigo <ChevronRight size={16}/></button></div>
}

export default App
