import React, { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, Search, ImagePlus, ToggleLeft, ToggleRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utils/storage'
import Modal from '../../components/Modal'

const empty = { name: '', description: '', price: '', categoryId: '', veg: true, available: true, image: '', bestseller: false }

export default function MenuManager() {
  const { menu, categories, addMenuItem, updateMenuItem, deleteMenuItem, toggleAvailability } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [err, setErr] = useState('')

  const filtered = useMemo(() => {
    return menu.filter(m => {
      if (cat !== 'all' && m.categoryId !== cat) return false
      if (q.trim()) return m.name.toLowerCase().includes(q.toLowerCase())
      return true
    })
  }, [menu, q, cat])

  const openAdd = () => { setEditing(null); setForm({ ...empty, categoryId: categories[0]?.id || '' }); setErr(''); setOpen(true) }
  const openEdit = (item) => { setEditing(item); setForm({ name: item.name, description: item.description || '', price: item.price, categoryId: item.categoryId, veg: !!item.veg, available: item.available !== false, image: item.image || '', bestseller: !!item.bestseller }); setErr(''); setOpen(true) }

  const onImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm(f => ({ ...f, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Food name is required.')
    if (!form.price || Number(form.price) <= 0) return setErr('Enter a valid price.')
    if (!form.categoryId) return setErr('Select a category.')
    const payload = { ...form, name: form.name.trim(), description: form.description.trim(), price: Number(form.price), image: form.image.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&auto=format&q=70' }
    if (editing) updateMenuItem(editing.id, payload)
    else addMenuItem(payload)
    setOpen(false)
  }

  const catName = (id) => categories.find(c => c.id === id)?.name || 'Uncategorized'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Menu Management</h1>
          <p className="text-slate-500 mt-1">Add, edit, and manage food items. Changes are saved in this browser.</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><Plus size={18} /> Add Food</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} className="input pl-10 py-2.5" placeholder="Search food..." />
        </div>
        <select value={cat} onChange={e => setCat(e.target.value)} className="input sm:w-56 py-2.5">
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(item => (
          <div key={item.id} className={`card overflow-hidden ${!item.available ? 'opacity-70' : ''}`}>
            <div className="h-44 bg-slate-100 relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`badge ${item.veg ? 'bg-green-50 text-green-700 ring-1 ring-green-200' : 'bg-red-50 text-red-700 ring-1 ring-red-200'}`}>{item.veg ? 'Veg' : 'Non-Veg'}</span>
                {!item.available && <span className="badge bg-slate-800 text-white">Unavailable</span>}
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{catName(item.categoryId)}</p>
                </div>
                <span className="font-bold text-brand-600">{formatINR(item.price)}</span>
              </div>
              <p className="text-sm text-slate-500 mt-2 line-clamp-2">{item.description}</p>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button onClick={() => toggleAvailability(item.id)} className={`inline-flex items-center gap-2 text-sm font-medium ${item.available ? 'text-emerald-700' : 'text-slate-500'} hover:opacity-80`}>
                  {item.available ? <ToggleRight size={20} className="text-emerald-500" /> : <ToggleLeft size={20} />} 
                  {item.available ? 'Available' : 'Unavailable'}
                </button>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"><Pencil size={17} /></button>
                  <button onClick={() => { if (confirm(`Delete "${item.name}"?`)) deleteMenuItem(item.id) }} className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"><Trash2 size={17} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <div className="card p-10 text-center text-slate-500">No menu items found.</div>}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Food Item' : 'Add Food Item'} wide>
        <form onSubmit={submit} className="space-y-4">
          {err && <div className="bg-rose-50 text-rose-700 border border-rose-100 rounded-xl px-4 py-3 text-sm">{err}</div>}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Food name *</label>
              <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Paneer Tikka" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea className="input min-h-[80px]" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Short description of the dish" />
            </div>
            <div>
              <label className="label">Price (₹) *</label>
              <input type="number" min="1" className="input" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="220" />
            </div>
            <div>
              <label className="label">Category *</label>
              <select className="input" value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })}>
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Food type</label>
              <div className="flex gap-4 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700"><input type="radio" name="veg" checked={form.veg === true} onChange={() => setForm({ ...form, veg: true })} /> Veg</label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700"><input type="radio" name="veg" checked={form.veg === false} onChange={() => setForm({ ...form, veg: false })} /> Non-Veg</label>
              </div>
            </div>
            <div>
              <label className="label">Availability</label>
              <label className="inline-flex items-center gap-2 text-sm text-slate-700 pt-2">
                <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} />
                Available for ordering
              </label>
            </div>
            <div className="sm:col-span-2">
              <label className="label">Image URL</label>
              <input className="input" value={form.image.startsWith('data:') ? '' : form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
              <div className="mt-3 flex items-center gap-3">
                <label className="btn-secondary py-2 px-4 text-sm cursor-pointer">
                  <ImagePlus size={16} /> Upload Image
                  <input type="file" accept="image/*" className="hidden" onChange={onImage} />
                </label>
                {form.image && <span className="text-xs text-slate-500">Image selected</span>}
              </div>
              {form.image && (
                <img src={form.image} alt="Preview" className="mt-3 w-full max-w-xs h-40 object-cover rounded-xl border border-slate-200 bg-slate-50" />
              )}
              <p className="text-xs text-slate-500 mt-2">Tip: paste an image URL or upload. Uploaded images are stored in this browser (demo).</p>
            </div>
            <div className="sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={form.bestseller} onChange={e => setForm({ ...form, bestseller: e.target.checked })} />
                Mark as Bestseller
              </label>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">{editing ? 'Save Changes' : 'Add Food Item'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
