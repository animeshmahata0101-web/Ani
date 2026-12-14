import React, { useMemo } from 'react'
import { Users, ShoppingBag, IndianRupee } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR, formatTime } from '../../utils/storage'

export default function Customers() {
  const { orders } = useStore()

  const customers = useMemo(() => {
    const map = new Map()
    for (const o of orders) {
      const name = (o.customerName || 'Guest').trim() || 'Guest'
      const key = name.toLowerCase()
      if (!map.has(key)) map.set(key, { name, orders: 0, total: 0, lastOrder: o.createdAt, lastTable: o.tableName })
      const c = map.get(key)
      c.orders += 1
      c.total += o.total
      if (new Date(o.createdAt) > new Date(c.lastOrder)) {
        c.lastOrder = o.createdAt
        c.lastTable = o.tableName
      }
    }
    return Array.from(map.values()).sort((a, b) => new Date(b.lastOrder) - new Date(a.lastOrder))
  }, [orders])

  const totalRevenue = customers.reduce((s, c) => s + c.total, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Customers</h1>
        <p className="text-slate-500 mt-1">Simple customer list built from demo orders (LocalStorage). No login needed.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Users size={22} /></div>
          <div>
            <p className="text-sm text-slate-500">Customers</p>
            <p className="text-2xl font-extrabold text-slate-900">{customers.length}</p>
          </div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-600 flex items-center justify-center"><ShoppingBag size={22} /></div>
          <div>
            <p className="text-sm text-slate-500">Total Orders</p>
            <p className="text-2xl font-extrabold text-slate-900">{orders.length}</p>
          </div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><IndianRupee size={22} /></div>
          <div>
            <p className="text-sm text-slate-500">Total Revenue</p>
            <p className="text-2xl font-extrabold text-slate-900">{formatINR(totalRevenue)}</p>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left font-medium px-5 py-3">Customer</th>
                <th className="text-left font-medium px-4 py-3">Orders</th>
                <th className="text-left font-medium px-4 py-3">Total Spent</th>
                <th className="text-left font-medium px-4 py-3">Last Table</th>
                <th className="text-left font-medium px-4 py-3">Last Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.name.toLowerCase()} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-800">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{c.orders}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{formatINR(c.total)}</td>
                  <td className="px-4 py-3 text-slate-600">{c.lastTable}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatTime(c.lastOrder)}</td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-500">No customers yet. Place an order from the Customer Demo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
