import React, { useState } from 'react'
import { Save, RotateCcw, Store, Info } from 'lucide-react'
import { useStore } from '../../context/StoreContext'

export default function Settings() {
  const { settings, updateSettings, resetDemo } = useStore()
  const r = settings.restaurant
  const [form, setForm] = useState({
    name: r.name || '',
    tagline: r.tagline || '',
    location: r.location || '',
    phone: r.phone || '',
    address: r.address || '',
    currencySymbol: r.currencySymbol || '₹',
    logo: r.logo || '',
    cover: r.cover || '',
  })
  const [saved, setSaved] = useState(false)

  const onSave = (e) => {
    e.preventDefault()
    updateSettings({ restaurant: { ...form } })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const onReset = () => {
    if (confirm('Reset all demo data? This will restore sample menu, tables, and orders, and clear cart data in this browser.')) {
      resetDemo()
      const fresh = JSON.parse(localStorage.getItem('townbite_settings') || '{}')
      const nr = fresh.restaurant || {}
      setForm({
        name: nr.name || 'The Food House',
        tagline: nr.tagline || '',
        location: nr.location || '',
        phone: nr.phone || '',
        address: nr.address || '',
        currencySymbol: nr.currencySymbol || '₹',
        logo: nr.logo || '',
        cover: nr.cover || '',
      })
      alert('Demo data has been reset.')
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage restaurant details and demo controls. Saved in this browser.</p>
      </div>

      <form onSubmit={onSave} className="card p-6 space-y-5">
        <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center"><Store size={20} /></div>
          <div>
            <h2 className="font-bold text-slate-900">Restaurant Profile</h2>
            <p className="text-sm text-slate-500">Shown on the customer menu.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Restaurant name</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Tagline</label>
            <input className="input" value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div>
            <label className="label">Location / Town</label>
            <input className="input" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Address</label>
            <input className="input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div>
            <label className="label">Currency symbol</label>
            <input className="input" value={form.currencySymbol} onChange={e => setForm({ ...form, currencySymbol: e.target.value })} />
          </div>
          <div>
            <label className="label">Logo URL</label>
            <input className="input" value={form.logo} onChange={e => setForm({ ...form, logo: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Cover image URL</label>
            <input className="input" value={form.cover} onChange={e => setForm({ ...form, cover: e.target.value })} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" className="btn-primary"><Save size={18} /> Save Settings</button>
          {saved && <span className="text-sm text-emerald-700 font-medium">Saved!</span>}
        </div>
      </form>

      <div className="card p-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0"><Info size={20} /></div>
          <div>
            <h2 className="font-bold text-slate-900">Demo Mode (LocalStorage)</h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              This TownBite demo runs without a backend. Orders, menu edits, tables, and settings are saved in <span className="font-medium">this browser's LocalStorage only</span>. They do <span className="font-medium">not</span> sync across different phones, browsers, or devices.
            </p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              This is perfect for showing the product to a restaurant owner. When you're ready for real use, the project can be connected to a backend (database, auth, real-time order sync).
            </p>
            <button onClick={onReset} className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 text-rose-700 font-semibold hover:bg-rose-50 transition">
              <RotateCcw size={16} /> Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
