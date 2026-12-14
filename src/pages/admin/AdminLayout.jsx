import React, { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, FolderTree, QrCode, Users, Settings, Menu, X, ChefHat, ExternalLink, Store } from 'lucide-react'
import { useStore } from '../../context/StoreContext'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/menu', label: 'Menu Management', icon: UtensilsCrossed },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/tables', label: 'Tables & QR Codes', icon: QrCode },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { stats, settings } = useStore()
  const r = settings.restaurant

  const Nav = ({ mobile = false }) => (
    <nav className="p-3 space-y-1">
      {nav.map(item => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => mobile && setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon size={18} />
            <span className="flex-1">{item.label}</span>
            {item.label === 'Orders' && stats.pendingOrders > 0 && (
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${'bg-white/20 text-white'}`}>{stats.pendingOrders}</span>
            )}
          </NavLink>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200">
        <div className="px-5 py-5 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-sm">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-lg leading-tight">Town<span className="text-brand-500">Bite</span></div>
              <div className="text-[11px] text-slate-500">Admin Dashboard</div>
            </div>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-3">
          <p className="px-6 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Management</p>
          <Nav />
        </div>
        <div className="p-4 border-t border-slate-100 space-y-2">
          <Link to="/kitchen" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
            <ChefHat size={18} /> Kitchen Display <ExternalLink size={14} className="ml-auto text-slate-400" />
          </Link>
          <Link to="/order/t1" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
            <Store size={18} /> Customer Menu <ExternalLink size={14} className="ml-auto text-slate-400" />
          </Link>
          <div className="mt-3 bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p className="text-xs font-semibold text-slate-700">{r.name}</p>
            <p className="text-[11px] text-slate-500">{r.location}</p>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-xl flex flex-col">
            <div className="px-5 py-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center">
                  <UtensilsCrossed size={20} />
                </div>
                <div>
                  <div className="font-extrabold text-slate-900">TownBite</div>
                  <div className="text-[11px] text-slate-500">Admin Dashboard</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto py-3"><Nav mobile /></div>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:pl-72 min-w-0">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-slate-100 text-slate-600">
                <Menu size={22} />
              </button>
              <div className="hidden sm:block">
                <p className="text-sm text-slate-500">Welcome back</p>
                <p className="text-sm font-semibold text-slate-900 -mt-0.5">{r.name} Dashboard</p>
              </div>
              <p className="sm:hidden font-semibold text-slate-900">Dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden md:inline-flex items-center gap-2 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Demo Mode · LocalStorage
              </span>
              <Link to="/" className="btn-ghost text-sm">Exit to Home</Link>
            </div>
          </div>
        </header>
        <main className="px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
