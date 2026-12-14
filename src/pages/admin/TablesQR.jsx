import React, { useMemo, useRef, useState } from 'react'
import QRCode from 'react-qr-code'
import { Plus, Pencil, Trash2, Download, QrCode, ExternalLink, Copy, Check } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import Modal from '../../components/Modal'

function getBaseUrl() {
  // actual deployed URL + hash route (works on GitHub Pages & Netlify)
  return window.location.origin + window.location.pathname
}

function tableLink(tableId) {
  const base = getBaseUrl()
  // HashRouter format
  return `${base}#/order/${tableId}`
}

function downloadQrSvg(svgEl, filename) {
  if (!svgEl) return
  const serializer = new XMLSerializer()
  let source = serializer.serializeToString(svgEl)
  if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"')
  }
  if (!source.match(/^<svg[^>]+"http:\/\/www\.w3\.org\/1999\/xlink"/)) {
    source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"')
  }
  source = '<?xml version="1.0" standalone="no"?>\r\n' + source
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source)

  // Convert SVG to PNG for easy printing/sharing
  const img = new Image()
  img.onload = () => {
    const padding = 40
    const size = 600
    const canvas = document.createElement('canvas')
    canvas.width = size + padding * 2
    canvas.height = size + padding * 2 + 80
    const ctx = canvas.getContext('2d')
    // white background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    // QR
    ctx.drawImage(img, padding, padding, size, size)
    // label
    ctx.fillStyle = '#0f172a'
    ctx.font = 'bold 28px Inter, Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(filename.replace(/-qr\.png$/i, '').replace(/-/g, ' '), canvas.width / 2, size + padding + 55)
    ctx.fillStyle = '#f97316'
    ctx.font = '16px Inter, Arial, sans-serif'
    ctx.fillText('Scan to order with TownBite', canvas.width / 2, size + padding + 80 - 2)

    const pngUrl = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = pngUrl
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }
  img.src = url
}

function QRCard({ table, onEdit, onDelete }) {
  const wrapRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const link = tableLink(table.id)

  const handleDownload = () => {
    const svg = wrapRef.current?.querySelector('svg')
    downloadQrSvg(svg, `${table.name.replace(/\s+/g, '-')}-QR.png`)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // fallback
      const ta = document.createElement('textarea')
      ta.value = link
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <div className="card p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg">{table.name}</h3>
          <p className="text-sm text-slate-500">{table.seats} seats · {table.active ? 'Active' : 'Inactive'}</p>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => onEdit(table)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"><Pencil size={16} /></button>
          <button onClick={() => onDelete(table)} className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"><Trash2 size={16} /></button>
        </div>
      </div>

      <div ref={wrapRef} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-center mx-auto">
        <QRCode value={link} size={180} bgColor="#ffffff" fgColor="#0f172a" level="M" />
      </div>

      <div className="mt-4 bg-slate-50 rounded-xl p-3">
        <p className="text-[11px] text-slate-500 mb-1 font-medium">QR opens this link:</p>
        <p className="text-xs text-slate-700 break-all leading-relaxed">{link}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={handleDownload} className="btn-primary py-2.5 text-sm"><Download size={16} /> Download</button>
        <button onClick={handleCopy} className="btn-secondary py-2.5 text-sm">{copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy Link'}</button>
      </div>
      <a href={link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center justify-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium py-2">
        Open menu <ExternalLink size={15} />
      </a>
    </div>
  )
}

export default function TablesQR() {
  const { tables, addTable, updateTable, deleteTable } = useStore()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', seats: 4, active: true })
  const [err, setErr] = useState('')

  const sorted = useMemo(() => [...tables].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })), [tables])

  const openAdd = () => { setEditing(null); setForm({ name: `Table ${tables.length + 1}`, seats: 4, active: true }); setErr(''); setOpen(true) }
  const openEdit = (t) => { setEditing(t); setForm({ name: t.name, seats: t.seats || 4, active: t.active !== false }); setErr(''); setOpen(true) }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Table name is required.')
    const payload = { name: form.name.trim(), seats: Number(form.seats) || 2, active: !!form.active }
    if (editing) updateTable(editing.id, payload)
    else addTable(payload)
    setOpen(false)
  }

  const onDelete = (t) => { if (confirm(`Delete ${t.name}? Its QR code link will stop working.`)) deleteTable(t.id) }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Tables & QR Codes</h1>
          <p className="text-slate-500 mt-1">Generate and download QR codes for each table. Each QR opens the correct table menu.</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><Plus size={18} /> Add Table</button>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-sm text-amber-800">
        <span className="font-semibold">How it works:</span> Print a QR code and place it on the table. When a customer scans it, the menu opens with that table number pre-selected. QR links use your actual deployed website URL.
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {sorted.map(t => (
          <QRCard key={t.id} table={t} onEdit={openEdit} onDelete={onDelete} />
        ))}
      </div>
      {sorted.length === 0 && (
        <div className="card p-10 text-center text-slate-500">
          <QrCode size={40} className="mx-auto mb-3 text-slate-300" />
          <p>No tables yet. Add a table to generate its QR code.</p>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Table' : 'Add Table'}>
        <form onSubmit={submit} className="space-y-4">
          {err && <div className="bg-rose-50 text-rose-700 border border-rose-100 rounded-xl px-4 py-3 text-sm">{err}</div>}
          <div>
            <label className="label">Table name *</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Table 6" />
          </div>
          <div>
            <label className="label">Seats</label>
            <input type="number" min="1" className="input" value={form.seats} onChange={e => setForm({ ...form, seats: e.target.value })} />
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
            Active
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">{editing ? 'Save Changes' : 'Add Table'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
