import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Clock, ChefHat, Bell, UtensilsCrossed, ChevronLeft, Receipt, MapPin } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR, formatTime } from '../../utils/storage'
import StatusBadge from '../../components/StatusBadge'

const steps = [
  { key: 'new', label: 'Order Placed', icon: Receipt, desc: 'We received your order.' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, desc: 'Kitchen is preparing your food.' },
  { key: 'ready', label: 'Ready', icon: Bell, desc: 'Your order is ready to serve.' },
  { key: 'completed', label: 'Completed', icon: UtensilsCrossed, desc: 'Enjoy your meal!' },
]

function stepIndex(status) {
  const idx = steps.findIndex(s => s.key === status)
  return idx === -1 ? 0 : idx
}

export default function OrderStatus() {
  const { tableId, orderId } = useParams()
  const [params] = useSearchParams()
  const placed = params.get('placed') === '1'
  const { getOrder, getTable, settings } = useStore()
  const order = getOrder(orderId)
  const table = getTable(tableId)
  const r = settings.restaurant
  const [showConfetti, setShowConfetti] = useState(placed)

  useEffect(() => {
    if (placed) {
      const t = setTimeout(() => setShowConfetti(false), 2500)
      return () => clearTimeout(t)
    }
  }, [placed])

  const current = stepIndex(order?.status)

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="card p-8 max-w-md w-full text-center">
          <h1 className="text-xl font-bold text-slate-900 mb-2">Order not found</h1>
          <p className="text-slate-600 mb-6">This order may have been cleared in the demo reset.</p>
          <Link to={`/order/${tableId}`} className="btn-primary w-full">Back to Menu</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to={`/order/${tableId}`} className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium text-sm">
            <ChevronLeft size={18} /> Back to Menu
          </Link>
          <span className="text-sm font-semibold text-brand-600">{table?.name || order.tableName}</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Confirmation */}
        <div className="card p-6 sm:p-8 text-center relative overflow-hidden">
          {showConfetti && <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-amber-400 to-emerald-400" />}
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={34} />
          </div>
          <p className="text-sm font-semibold text-emerald-700 mb-1">{placed ? 'Order placed successfully!' : 'Order details'}</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Thank you{order.customerName && order.customerName !== 'Guest' ? `, ${order.customerName}` : ''}!</h1>
          <p className="text-slate-600 mt-2">Your order has been sent to the kitchen.</p>
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3">
            <span className="bg-slate-100 text-slate-800 px-4 py-2 rounded-xl text-sm font-semibold">Order {order.code}</span>
            <StatusBadge status={order.status} />
          </div>
          <p className="mt-4 text-xs text-slate-500">Demo: status updates when Admin/Kitchen changes it (same browser).</p>
        </div>

        {/* Tracking */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Order tracking</h2>
            <span className="text-xs text-slate-500 inline-flex items-center gap-1"><Clock size={14} /> Live demo status</span>
          </div>
          <div className="space-y-0">
            {steps.map((s, i) => {
              const done = i <= current && order.status !== 'cancelled'
              const active = i === current && order.status !== 'cancelled'
              const Icon = s.icon
              return (
                <div key={s.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-400'} ${active ? 'ring-4 ring-brand-100' : ''}`}>
                      <Icon size={18} />
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`w-0.5 h-10 ${i < current ? 'bg-brand-400' : 'bg-slate-200'}`} />
                    )}
                  </div>
                  <div className="pb-6 pt-1">
                    <p className={`font-semibold ${done ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</p>
                    <p className={`text-sm ${done ? 'text-slate-500' : 'text-slate-400'}`}>{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
          {order.status === 'cancelled' && (
            <div className="mt-2 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl p-3 text-sm font-medium">This order was cancelled.</div>
          )}
        </div>

        {/* Order summary */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Order summary</h2>
          <div className="text-sm text-slate-500 mb-4 space-y-1">
            <p className="flex items-center gap-2"><MapPin size={14} /> {r.name}, {r.location} · {order.tableName}</p>
            <p className="flex items-center gap-2"><Clock size={14} /> {formatTime(order.createdAt)}</p>
          </div>
          <div className="divide-y divide-slate-100">
            {order.items.map((it, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${it.veg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                  <span className="text-slate-800">{it.name} <span className="text-slate-400">x{it.qty}</span></span>
                </div>
                <span className="font-medium text-slate-800">{formatINR(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
          {order.note && (
            <div className="mt-4 bg-slate-50 rounded-xl p-3 text-sm">
              <span className="font-medium text-slate-700">Note: </span>
              <span className="text-slate-600">{order.note}</span>
            </div>
          )}
          <div className="border-t border-slate-100 mt-4 pt-4 flex items-center justify-between">
            <span className="font-semibold text-slate-900">Total</span>
            <span className="text-xl font-extrabold text-slate-900">{formatINR(order.total)}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to={`/order/${tableId}`} className="btn-primary flex-1">Order More Items</Link>
          <Link to="/" className="btn-secondary flex-1">Back to Home</Link>
        </div>
      </div>
    </div>
  )
}
