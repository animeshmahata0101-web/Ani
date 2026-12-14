import React from 'react'

const map = {
  new: { label: 'New', cls: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200' },
  preparing: { label: 'Preparing', cls: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' },
  ready: { label: 'Ready', cls: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' },
  completed: { label: 'Completed', cls: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200' },
  cancelled: { label: 'Cancelled', cls: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
}

export default function StatusBadge({ status }) {
  const s = map[status] || { label: status, cls: 'bg-slate-100 text-slate-600' }
  return <span className={`badge ${s.cls}`}>{s.label}</span>
}
