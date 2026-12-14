import React from 'react'
import { Link } from 'react-router-dom'
import { ChefHat, Clock, ArrowRight, ArrowLeft, CheckCircle2, RefreshCw, Home, UtensilsCrossed } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, formatTime } from '../utils/storage'

const columns = [
  { key: 'new', label: 'New', color: 'blue', icon: BellIcon, hint: 'Just received' },
  { key: 'preparing', label: 'Preparing', color: 'amber', icon: ChefHat, hint: 'In the kitchen' },
  { key: 'ready', label: 'Ready', color: 'emerald', icon: CheckCircle2, hint: 'Ready to serve' },
  { key: 'completed', label: 'Completed', color: 'slate', icon: UtensilsCrossed, hint: 'Served' },
]

function BellIcon(props) { return <Clock {...props} /> }

const colorMap = {
  blue: { head: 'bg-blue-50 border-blue-200 text-blue-800', dot: 'bg-blue-500', badge: 'bg-blue-100 text-blue-700', btn: 'bg-blue-600 hover:bg-blue-700 text-white', card: 'border-blue-100' },
  amber: { head: 'bg-amber-50 border-amber-200 text-amber-800', dot: 'bg-amber-500', badge: 'bg-amber-100 text-amber-700', btn: 'bg-amber-500 hover:bg-amber-600 text-white', card: 'border-amber-100' },
  emerald: { head: 'bg-emerald-50 border-emerald-200 text-emerald-800', dot: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-700', btn: 'bg-emerald-600 hover:bg-emerald-700 text-white', card: 'border-emerald-100' },
  slate: { head: 'bg-slate-50 border-slate-200 text-slate-800', dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-700', btn: 'bg-slate-700 hover:bg-slate-800 text-white', card: 'border-slate-100' },
}

const nextStatus = { new: 'preparing', preparing: 'ready', ready: 'completed' }
const prevStatus = { preparing: 'new', ready: 'preparing', completed: 'ready' }
const nextLabel = { new: 'Start Preparing', preparing: 'Mark Ready', ready: 'Mark Completed' }

export default function Kitchen() {
  const { orders, updateOrderStatus, settings } = useStore()
  const r = settings.restaurant

  const byStatus = (s) => orders.filter(o => o.status === s).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  const activeCount = orders.filter(o => ['new', 'preparing', 'ready'].includes(o.status)).length

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="bg-slate-900 text-white sticky top-0 z-30">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-brand-500 flex items-center justify-center">
              <ChefHat size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Kitchen Display</h1>
              <p className="text-slate-300 text-sm">{r.name} · {r.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-200">{activeCount} active order{activeCount !== 1 ? 's' : ''}</span>
            </div>
            <Link to="/" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 px-4 py-2 rounded-xl text-sm font-medium transition">
              <Home size={16} /> <span className="hidden sm:inline">Home</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-slate-600 text-sm">Manage incoming orders in real time. Updates are saved in this browser (LocalStorage).</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <RefreshCw size={15} />
            <span className="hidden sm:inline">Live from demo storage</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {columns.map(col => {
            const list = byStatus(col.key)
            const c = colorMap[col.color]
            return (
              <div key={col.key} className="min-w-0">
                <div className={`rounded-t-2xl border ${c.head} px-4 py-3 flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${c.dot} ${col.key === 'new' && list.length > 0 ? 'animate-pulse' : ''}`}></span>
                    <h2 className="font-bold">{col.label}</h2>
                    <span className="text-xs opacity-75">· {col.hint}</span>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${c.badge}`}>{list.length}</span>
                </div>
                <div className="bg-slate-200/50 rounded-b-2xl p-3 min-h-[420px] space-y-3 border border-t-0 border-slate-200">
                  {list.length === 0 && (
                    <div className="h-40 flex items-center justify-center text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-xl bg-white/50">
                      No orders
                    </div>
                  )}
                  {list.map(order => (
                    <div key={order.id} className={`bg-white rounded-xl border ${c.card} shadow-sm p-4 ${col.key === 'new' ? 'ring-2 ring-blue-200' : ''}`}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900">{order.tableName}</span>
                            <span className="text-xs text-slate-400">{order.code}</span>
                          </div>
                          <p className="text-sm text-slate-600">{order.customerName}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-500 flex items-center gap-1 justify-end"><Clock size={12} /> {formatTime(order.createdAt)}</p>
                          <p className="font-bold text-slate-900 mt-1">{formatINR(order.total)}</p>
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-3 mb-3">
                        <ul className="space-y-1.5">
                          {order.items.map((it, i) => (
                            <li key={i} className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-2 text-slate-800">
                                <span className={`w-2 h-2 rounded-full ${it.veg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                                {it.name}
                              </span>
                              <span className="font-semibold text-slate-700">x{it.qty}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {order.note && (
                        <div className="mb-3 text-xs bg-amber-50 text-amber-800 border border-amber-100 rounded-lg px-3 py-2">
                          <span className="font-semibold">Note:</span> {order.note}
                        </div>
                      )}
                      <div className="flex gap-2">
                        {prevStatus[order.status] && (
                          <button
                            onClick={() => updateOrderStatus(order.id, prevStatus[order.status])}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium"
                            title="Move back"
                          >
                            <ArrowLeft size={15} />
                          </button>
                        )}
                        {nextStatus[order.status] && (
                          <button
                            onClick={() => updateOrderStatus(order.id, nextStatus[order.status])}
                            className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition ${c.btn}`}
                          >
                            {nextLabel[order.status]} <ArrowRight size={15} />
                          </button>
                        )}
                        {order.status === 'completed' && (
                          <div className="flex-1 text-center text-sm text-emerald-700 font-medium py-2 bg-emerald-50 rounded-lg">Served ✓</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
