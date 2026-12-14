import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, IndianRupee, Clock, CheckCircle2, TrendingUp, ArrowRight } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useStore } from '../../context/StoreContext'
import { formatINR, formatTime, isToday } from '../../utils/storage'
import StatusBadge from '../../components/StatusBadge'

function StatCard({ icon: Icon, label, value, sub, color }) {
  const colors = {
    orange: 'bg-orange-50 text-brand-600',
    green: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    slate: 'bg-slate-100 text-slate-600',
  }
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 font-medium">{label}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-2">{sub}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  )
}

export default function Overview() {
  const { orders, stats } = useStore()

  const salesData = useMemo(() => {
    // last 7 days
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      const label = d.toLocaleDateString('en-IN', { weekday: 'short' })
      const dayOrders = orders.filter(o => {
        const od = new Date(o.createdAt)
        const k = `${od.getFullYear()}-${String(od.getMonth() + 1).padStart(2, '0')}-${String(od.getDate()).padStart(2, '0')}`
        return k === key && o.status !== 'cancelled'
      })
      days.push({ name: label, sales: dayOrders.reduce((s, o) => s + o.total, 0), orders: dayOrders.length })
    }
    return days
  }, [orders])

  const recent = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8)
  const maxSales = Math.max(...salesData.map(d => d.sales), 1)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Overview</h1>
        <p className="text-slate-500 mt-1">See how your restaurant is doing today. (Demo data stored in this browser)</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.totalOrders} sub="All demo orders" color="blue" />
        <StatCard icon={IndianRupee} label="Today's Sales" value={formatINR(stats.todaysSales)} sub={`${stats.todaysOrdersCount} orders today`} color="green" />
        <StatCard icon={Clock} label="Pending Orders" value={stats.pendingOrders} sub="Need attention" color="orange" />
        <StatCard icon={CheckCircle2} label="Completed" value={stats.completedOrders} sub="Served successfully" color="slate" />
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Sales Analytics</h2>
              <p className="text-sm text-slate-500">Last 7 days (demo)</p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg font-medium">
              <TrendingUp size={16} /> Live demo
            </div>
          </div>
          <div className="h-72 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
                  formatter={(value, name) => [name === 'sales' ? formatINR(value) : value, name === 'sales' ? 'Sales' : 'Orders']}
                />
                <Bar dataKey="sales" fill="#f97316" radius={[6, 6, 0, 0]} maxBarSize={56} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Quick summary</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600 text-sm">Today's orders</span>
              <span className="font-bold text-slate-900">{stats.todaysOrdersCount}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600 text-sm">Average order (today)</span>
              <span className="font-bold text-slate-900">{formatINR(stats.todaysOrdersCount ? Math.round(stats.todaysSales / stats.todaysOrdersCount) : 0)}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
              <span className="text-orange-800 text-sm font-medium">Pending action</span>
              <span className="font-bold text-orange-700">{stats.pendingOrders}</span>
            </div>
            <div className="pt-2">
              <p className="text-xs text-slate-500 leading-relaxed">Tip: open <span className="font-medium text-slate-700">Customer Demo</span> and place an order to see it appear here and in the Kitchen.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
            <p className="text-sm text-slate-500">Latest orders from all tables</p>
          </div>
          <Link to="/admin/orders" className="text-sm font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left font-medium px-5 sm:px-6 py-3">Order</th>
                <th className="text-left font-medium px-4 py-3">Table</th>
                <th className="text-left font-medium px-4 py-3">Customer</th>
                <th className="text-left font-medium px-4 py-3">Items</th>
                <th className="text-left font-medium px-4 py-3">Total</th>
                <th className="text-left font-medium px-4 py-3">Status</th>
                <th className="text-left font-medium px-4 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.map(o => (
                <tr key={o.id} className="hover:bg-slate-50/60">
                  <td className="px-5 sm:px-6 py-3 font-semibold text-slate-800">{o.code}</td>
                  <td className="px-4 py-3 text-slate-700">{o.tableName}</td>
                  <td className="px-4 py-3 text-slate-700">{o.customerName}</td>
                  <td className="px-4 py-3 text-slate-600">{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{formatINR(o.total)}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatTime(o.createdAt)}</td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-10 text-center text-slate-500">No orders yet. Place one from the Customer Demo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
