import React, { useState } from 'react'
import { Plus, Pencil, Trash2, FolderTree } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import Modal from '../../components/Modal'

export default function Categories() {
  const { categories, menu, addCategory, updateCategory, deleteCategory } = useStore()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [err, setErr] = useState('')

  const sorted = [...categories].sort((a, b) => (a.sort || 0) - (b.sort || 0))
  const countFor = (id) => menu.filter(m => m.categoryId === id).length

  const openAdd = () => { setEditing(null); setName(''); setErr(''); setOpen(true) }
  const openEdit = (c) => { setEditing(c); setName(c.name); setErr(''); setOpen(true) }

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return setErr('Category name is required.')
    if (editing) updateCategory(editing.id, { name: name.trim() })
    else addCategory({ name: name.trim() })
    setOpen(false)
  }

  const onDelete = (c) => {
    const count = countFor(c.id)
    const msg = count > 0
      ? `Delete "${c.name}"? ${count} menu item(s) are in this category (they will remain but become uncategorized).`
      : `Delete "${c.name}"?`
    if (confirm(msg)) deleteCategory(c.id)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Categories</h1>
          <p className="text-slate-500 mt-1">Organize your menu into categories. Saved in this browser.</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><Plus size={18} /> Add Category</button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {sorted.map(c => (
          <div key={c.id} className="card p-5 flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                <FolderTree size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{c.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{countFor(c.id)} item{countFor(c.id) !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => openEdit(c)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"><Pencil size={17} /></button>
              <button onClick={() => onDelete(c)} className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"><Trash2 size={17} /></button>
            </div>
          </div>
        ))}
      </div>
      {sorted.length === 0 && <div className="card p-10 text-center text-slate-500">No categories yet. Add one to organize your menu.</div>}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={submit} className="space-y-4">
          {err && <div className="bg-rose-50 text-rose-700 border border-rose-100 rounded-xl px-4 py-3 text-sm">{err}</div>}
          <div>
            <label className="label">Category name *</label>
            <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Starters" autoFocus />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">{editing ? 'Save Changes' : 'Add Category'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
