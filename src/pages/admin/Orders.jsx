import React, { useMemo, useState } from 'react'
import { Search, Eye, Trash2 } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR, formatTime } from '../../utils/storage'
import StatusBadge from '../../components/StatusBadge'
import Modal from '../../components/Modal'

const statuses = ['all', 'new', 'preparing', 'ready', 'completed', 'cancelled']

export default function Orders() {
  const { orders, updateOrderStatus, deleteOrder } = useStore()
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return orders
      .filter(o => filter === 'all' || o.status === filter)
      .filter(o => {
        if (!q.trim()) return true
        const s = q.toLowerCase()
        return o.code.toLowerCase().includes(s) || o.customerName.toLowerCase().includes(s) || o.tableName.toLowerCase().includes(s)
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders, filter, q])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Orders</h1>
          <p className="text-slate-500 mt-1">View and manage all customer orders.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} className="input pl-10 py-2.5" placeholder="Search order, name, table..." />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-sm font-semibold capitalize whitespace-nowrap transition ${filter === s ? 'bg-brand-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left font-medium px-5 py-3">Order</th>
                <th className="text-left font-medium px-4 py-3">Table</th>
                <th className="text-left font-medium px-4 py-3">Customer</th>
                <th className="text-left font-medium px-4 py-3">Items</th>
                <th className="text-left font-medium px-4 py-3">Total</th>
                <th className="text-left font-medium px-4 py-3">Time</th>
                <th className="text-left font-medium px-4 py-3">Status</th>
                <th className="text-right font-medium px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3 font-semibold text-slate-800 whitespace-nowrap">{o.code}</td>
                  <td className="px-4 py-3 text-slate-700">{o.tableName}</td>
                  <td className="px-4 py-3 text-slate-700">{o.customerName}</td>
                  <td className="px-4 py-3 text-slate-600">{o.items.reduce((s, i) => s + i.qty, 0)} items</td>
                  <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">{formatINR(o.total)}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatTime(o.createdAt)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className="text-xs font-medium border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-100"
                    >
                      <option value="new">New</option>
                      <option value="preparing">Preparing</option>
                      <option value="ready">Ready</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setSelected(o)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500" title="View"><Eye size={17} /></button>
                      <button onClick={() => { if (confirm('Delete this order?')) deleteOrder(o.id) }} className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600" title="Delete"><Trash2 size={17} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-6 py-12 text-center text-slate-500">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Order ${selected.code}` : 'Order'}>
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <div className="text-sm text-slate-600">
                <p><span className="font-medium text-slate-800">{selected.tableName}</span> · {selected.customerName}</p>
                <p className="text-slate-500 mt-1">{formatTime(selected.createdAt)}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="border border-slate-100 rounded-xl divide-y divide-slate-100">
              {selected.items.map((it, i) => (
                <div key={i} className="p-3 flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${it.veg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                    <span className="text-slate-800">{it.name} <span className="text-slate-400">x{it.qty}</span></span>
                  </div>
                  <span className="font-medium text-slate-800">{formatINR(it.price * it.qty)}</span>
                </div>
              ))}
            </div>
            {selected.note && <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-sm text-amber-800"><span className="font-semibold">Note:</span> {selected.note}</div>}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="font-semibold text-slate-900">Total</span>
              <span className="text-xl font-extrabold text-slate-900">{formatINR(selected.total)}</span>
            </div>
            <div>
              <label className="label">Update status</label>
              <select value={selected.status} onChange={(e) => { updateOrderStatus(selected.id, e.target.value); setSelected(s => ({ ...s, status: e.target.value })) }} className="input">
                <option value="new">New</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
