import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button, Input } from '@heroui/react'
import { Bell, Check, ChevronDown, ChevronRight, CircleHelp, Cloud, LayoutDashboard, Plus, Search, Settings2, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'
import type { Category, Widget } from './data/dashboard'
import { dashboardData } from './data/dashboard'
import { addWidget, removeWidget } from './store'
import { useAppDispatch, useAppSelector } from './hooks'
import { ShadButton } from './components/ui/button'

function useDashboardTemplate() {
  return useQuery({ queryKey: ['dashboard-template'], queryFn: async () => dashboardData, initialData: dashboardData })
}

function Donut({ widget }: { widget: Widget }) {
  const values = widget.values ?? [2, 1]
  const total = values.reduce((sum, value) => sum + value, 0)
  const percent = total ? Math.round(values[0] / total * 100) : 0
  const colors = widget.kind === 'risk' ? ['#1aaa68', '#dc4447', '#f4bd4c'] : ['#5374f5', '#e3eaff']
  const gradient = widget.kind === 'risk'
    ? `conic-gradient(${colors[0]} 0 ${percent}%, ${colors[1]} ${percent}% ${Math.min(93, percent + 18)}%, ${colors[2]} ${Math.min(93, percent + 18)}% 100%)`
    : `conic-gradient(${colors[0]} 0 ${percent}%, ${colors[1]} ${percent}% 100%)`
  return <div className="donut-layout">
    <div className="donut" style={{ background: gradient }}><div className="donut-hole"><strong>{widget.kind === 'risk' ? '9,659' : total}</strong><small>Total</small></div></div>
    <div className="legend">{(widget.labels ?? []).map((label, index) => <div className="legend-row" key={label}><i style={{ backgroundColor: colors[index] ?? colors[0] }} />{label}<b>{widget.kind === 'risk' ? ['7,253', '1,689', '681'][index] : values[index]}</b></div>)}</div>
  </div>
}

function RegistryBars({ widget }: { widget: Widget }) {
  return <div className="registry-view">
    <div className="registry-total"><strong>{widget.id === 'image-risk' ? '1,470' : '2'}</strong><span>{widget.id === 'image-risk' ? 'Total vulnerabilities' : 'Total images'}</span></div>
    <div className="risk-bar"><i /><i /><i /><i /><i /></div>
    <div className="risk-legend"><span>Critical <b>9</b></span><span>High <b>150</b></span><span>Medium <b>732</b></span><span>Low <b>579</b></span></div>
  </div>
}

function WidgetCard({ category, widget, onRemove }: { category: Category; widget: Widget; onRemove: () => void }) {
  return <article className="widget-card">
    <div className="widget-heading"><h3>{widget.name}</h3><button className="icon-button remove-button" onClick={onRemove} aria-label={`Remove ${widget.name} from ${category.name}`} title="Remove widget"><X size={16} /></button></div>
    {widget.kind === 'accounts' || widget.kind === 'risk' ? <Donut widget={widget} />
      : widget.kind === 'registry' ? <RegistryBars widget={widget} />
      : <div className="empty-chart"><div className="chart-icon"><i /><i /><i /><i /><span /></div><p>{widget.kind === 'alerts' ? 'No graph data available!' : widget.text}</p></div>}
  </article>
}

function AddWidgetDialog({ categories, initialCategoryId, onClose }: { categories: Category[]; initialCategoryId?: string; onClose: () => void }) {
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [widgetText, setWidgetText] = useState('')
  const [categoryId, setCategoryId] = useState(initialCategoryId ?? categories[0]?.id ?? '')
  const [error, setError] = useState('')
  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim() || !widgetText.trim()) { setError('Add a widget name and a short description.'); return }
    const widget: Widget = { id: crypto.randomUUID(), name: name.trim(), text: widgetText.trim(), kind: 'plain' }
    dispatch(addWidget({ categoryId, widget }))
    onClose()
  }
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="add-title">
      <div className="dialog-head"><div><span className="eyebrow">CUSTOMIZE DASHBOARD</span><h2 id="add-title">Add a widget</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
      <p className="dialog-copy">Give your widget a name and choose where it should live.</p>
      <form onSubmit={submit} className="widget-form">
        <label className="field-label">Widget name<Input aria-label="Widget name" placeholder="e.g. Recent incidents" value={name} onChange={event => setName(event.target.value)} variant="secondary" className="hero-input" /></label>
        <label className="field-label">Widget text<textarea className="text-area" placeholder="A short note or sample data for this widget…" value={widgetText} onChange={event => setWidgetText(event.target.value)} rows={3} /></label>
        <label className="field-label">Category<select className="select-field" value={categoryId} onChange={event => setCategoryId(event.target.value)}>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        {error && <p role="alert" className="form-error">{error}</p>}
        <div className="dialog-actions"><ShadButton type="button" variant="outline" onClick={onClose}>Cancel</ShadButton><Button type="submit" variant="primary" className="primary-button"><Plus size={16} /> Add widget</Button></div>
      </form>
    </section>
  </div>
}

function ManageWidgetsDialog({ categories, onClose }: { categories: Category[]; onClose: () => void }) {
  const dispatch = useAppDispatch()
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <section className="dialog manage-dialog" role="dialog" aria-modal="true" aria-labelledby="manage-title">
      <div className="dialog-head"><div><span className="eyebrow">DASHBOARD SETTINGS</span><h2 id="manage-title">Manage widgets</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
      <p className="dialog-copy">Uncheck a widget to remove it from its category.</p>
      <div className="manage-list">{categories.map(category => <section className="manage-category" key={category.id}><h3>{category.name}</h3>{category.widgets.length ? category.widgets.map(widget => <label className="manage-row" key={widget.id}><span className="check-wrap"><input type="checkbox" checked onChange={() => dispatch(removeWidget({ categoryId: category.id, widgetId: widget.id }))} /><Check size={12} /></span><span>{widget.name}</span></label>) : <p className="no-widgets">No widgets in this category.</p>}</section>)}</div>
      <div className="dialog-actions"><Button onClick={onClose} variant="primary" className="primary-button">Done</Button></div>
    </section>
  </div>
}

export default function App() {
  const template = useDashboardTemplate()
  const categories = useAppSelector(state => state.dashboard.categories)
  const dispatch = useAppDispatch()
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState<'add' | 'manage' | null>(null)
  const [addCategoryId, setAddCategoryId] = useState<string | undefined>()
  function openAddWidget(categoryId?: string) { setAddCategoryId(categoryId); setDialog('add') }
  const normalizedSearch = search.trim().toLowerCase()
  const filtered = useMemo(() => categories.map(category => ({ ...category, widgets: category.widgets.filter(widget => `${widget.name} ${widget.text} ${category.name}`.toLowerCase().includes(normalizedSearch)) })).filter(category => !normalizedSearch || category.widgets.length), [categories, normalizedSearch])
  const totalWidgets = categories.reduce((sum, category) => sum + category.widgets.length, 0)

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#dashboard" aria-label="Cloudscope home"><span className="brand-mark"><Cloud size={18} /></span><span>cloud<span className="brand-light">scope</span></span></a><div className="breadcrumb"><span>Home</span><ChevronRight size={14} /><strong>Dashboard</strong></div><div className="search-wrap"><Search size={17} /><Input aria-label="Search widgets" placeholder="Search widgets…" value={search} onChange={event => setSearch(event.target.value)} variant="secondary" className="search-input" />{search && <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear search"><X size={14} /></button>}<kbd>⌘ K</kbd></div><div className="top-actions"><button className="icon-button top-icon" aria-label="Help"><CircleHelp size={18} /></button><button className="icon-button top-icon notification" aria-label="Notifications"><Bell size={18} /><i /></button><span className="avatar">JD</span><div className="profile"><strong>Jordan Davis</strong><small>Security analyst</small></div><ChevronDown size={15} className="profile-chevron" /></div></header>
    <aside className="sidebar"><div className="side-label">WORKSPACE</div><a className="side-link active" href="#dashboard"><LayoutDashboard size={17} />Overview</a><a className="side-link" href="#cspm"><ShieldCheck size={17} />Cloud security</a><a className="side-link" href="#registry"><Cloud size={17} />Registries</a><div className="sidebar-bottom"><button className="side-link" onClick={() => setDialog('manage')}><Settings2 size={17} />Preferences</button><div className="help-card"><span className="help-glyph"><CircleHelp size={17} /></span><strong>Need a hand?</strong><p>Visit the help center for tips and guides.</p><button onClick={() => setDialog('manage')}>Explore dashboard <ChevronRight size={13} /></button></div></div></aside>
    <main id="dashboard" className="main-content"><div className="page-heading"><div><div className="eyebrow"><span className="status-dot" />SECURITY OVERVIEW</div><h1>CNAPP Dashboard</h1><p className="page-subtitle">Your cloud security posture, all in one place.</p></div><div className="page-controls"><span className="updated-label"><span className="live-dot" /> All systems operational</span><Button variant="outline" className="manage-button" onClick={() => setDialog('manage')}><SlidersHorizontal size={15} /> Manage widgets</Button><Button variant="primary" className="primary-button add-top" onClick={() => openAddWidget()}><Plus size={16} /> Add widget</Button></div></div>
      {normalizedSearch && <div className="results-note">{filtered.reduce((count, category) => count + category.widgets.length, 0)} {filtered.reduce((count, category) => count + category.widgets.length, 0) === 1 ? 'widget' : 'widgets'} matching “{search.trim()}”</div>}
      <div className="categories">{filtered.map(category => <section className="category-section" id={category.id} key={category.id}><div className="category-heading"><div><span className="category-marker" /><h2>{category.name}</h2><span className="widget-count">{category.widgets.length}</span></div><button className="section-add" onClick={() => openAddWidget(category.id)}><Plus size={14} /> Add widget</button></div><div className="widget-grid">{category.widgets.map(widget => <WidgetCard key={widget.id} category={category} widget={widget} onRemove={() => dispatch(removeWidget({ categoryId: category.id, widgetId: widget.id }))} />)}{!normalizedSearch && <button className="add-card" onClick={() => openAddWidget(category.id)}><span className="add-card-icon"><Plus size={19} /></span><strong>Add a widget</strong><small>Build out this category</small></button>}</div></section>)}
      </div>
      {filtered.length === 0 && <div className="no-results"><div><Search size={20} /></div><h2>No widgets found</h2><p>Try another name or description, or add a new widget.</p><Button onClick={() => { setSearch(''); openAddWidget() }} variant="primary" className="primary-button"><Plus size={15} /> Add widget</Button></div>}
      <footer className="page-footer"><span><ShieldCheck size={14} /> Dashboard data is stored on this device</span><span>{totalWidgets} widgets · Updated just now</span></footer>
    </main>
    {dialog === 'add' && <AddWidgetDialog categories={categories.length ? categories : template.data} initialCategoryId={addCategoryId} onClose={() => setDialog(null)} />}
    {dialog === 'manage' && <ManageWidgetsDialog categories={categories} onClose={() => setDialog(null)} />}
  </div>
}
