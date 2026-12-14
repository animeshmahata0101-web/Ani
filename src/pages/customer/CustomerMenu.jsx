import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ShoppingBag, Plus, Minus, ChevronLeft, MapPin, Clock, Star, Search, X, UtensilsCrossed, Info } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR, load, save, STORAGE_KEYS } from '../../utils/storage'

function VegIcon({ veg }) {
  return (
    <span className={`inline-flex items-center justify-center w-4 h-4 border ${veg ? 'border-green-600' : 'border-red-600'} rounded-sm`}>
      <span className={`w-2 h-2 rounded-full ${veg ? 'bg-green-600' : 'bg-red-600'}`} />
    </span>
  )
}

export default function CustomerMenu() {
  const { tableId } = useParams()
  const navigate = useNavigate()
  const { menu, categories, getTable, placeOrder, settings } = useStore()
  const table = getTable(tableId)
  const r = settings.restaurant

  const cartKey = STORAGE_KEYS.cartPrefix + tableId
  const [cart, setCart] = useState(() => load(cartKey, {})) // { [itemId]: qty }
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [note, setNote] = useState('')
  const [placing, setPlacing] = useState(false)
  const [justAdded, setJustAdded] = useState(null)

  useEffect(() => { save(cartKey, cart) }, [cart, cartKey])

  const sortedCats = useMemo(() => [...categories].sort((a, b) => (a.sort || 0) - (b.sort || 0)), [categories])

  const items = useMemo(() => {
    return menu.filter(m => {
      if (!m.available) return false
      if (activeCat !== 'all' && m.categoryId !== activeCat) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return m.name.toLowerCase().includes(q) || (m.description || '').toLowerCase().includes(q)
      }
      return true
    })
  }, [menu, activeCat, search])

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const item = menu.find(m => m.id === id)
        if (!item || qty <= 0) return null
        return { ...item, qty }
      })
      .filter(Boolean)
  }, [cart, menu])

  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0)
  const cartTotal = cartLines.reduce((s, l) => s + l.qty * l.price, 0)

  const add = (id) => {
    setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }))
    setJustAdded(id)
    setTimeout(() => setJustAdded(null), 400)
  }
  const dec = (id) => {
    setCart(c => {
      const next = { ...c, [id]: (c[id] || 0) - 1 }
      if (next[id] <= 0) delete next[id]
      return next
    })
  }

  const handlePlaceOrder = () => {
    if (cartLines.length === 0) return
    setPlacing(true)
    const order = placeOrder({
      tableId: tableId,
      tableName: table ? table.name : `Table ${tableId}`,
      customerName,
      items: cartLines,
      note,
    })
    setCart({})
    save(cartKey, {})
    setPlacing(false)
    setCartOpen(false)
    navigate(`/order/${tableId}/track/${order.id}?placed=1`)
  }

  if (!table) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4"><Info /></div>
          <h1 className="text-xl font-bold text-slate-900 mb-2">Table not found</h1>
          <p className="text-slate-600 mb-6">This QR code link is not valid. Please scan a valid TownBite table QR code.</p>
          <Link to="/" className="btn-primary w-full">Go to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28">
      {/* Header / cover */}
      <div className="relative h-52 sm:h-64 bg-slate-200">
        <img src={r.cover} alt={r.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 bg-white/90 hover:bg-white text-slate-800 text-sm font-medium px-3 py-2 rounded-xl shadow-sm backdrop-blur">
            <ChevronLeft size={18} /> Home
          </Link>
          <span className="bg-brand-500 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm">
            {table.name}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
          <div className="max-w-5xl mx-auto flex items-end gap-4">
            <img src={r.logo} alt={r.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-4 border-white shadow-lg bg-white hidden sm:block" />
            <div className="flex-1">
              <p className="text-white/80 text-xs uppercase tracking-wider mb-1">Welcome to</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{r.name}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-white/90">
                <span className="inline-flex items-center gap-1"><MapPin size={14} /> {r.location}</span>
                <span className="inline-flex items-center gap-1"><Clock size={14} /> 10:00 AM - 11:00 PM</span>
                <span className="inline-flex items-center gap-1"><Star size={14} className="text-amber-400 fill-amber-400" /> 4.6</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Our Menu</h2>
            <p className="text-slate-500 text-sm mt-1">Freshly prepared. Tap + to add to your order.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="input pl-10 py-2.5"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => setActiveCat('all')}
            className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-semibold transition ${activeCat === 'all' ? 'bg-brand-500 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
          >
            All
          </button>
          {sortedCats.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-semibold transition ${activeCat === cat.id ? 'bg-brand-500 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Items grid */}
        {items.length === 0 ? (
          <div className="card p-10 text-center text-slate-500">
            <p className="font-medium text-slate-700 mb-1">No items found</p>
            <p className="text-sm">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map(item => {
              const qty = cart[item.id] || 0
              return (
                <div key={item.id} className="card overflow-hidden hover:shadow-card transition-shadow group">
                  <div className="relative h-44 bg-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" loading="lazy" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-white/95 backdrop-blur px-2 py-1 rounded-lg shadow-sm flex items-center gap-1.5">
                        <VegIcon veg={item.veg} />
                        <span className={`text-[11px] font-semibold ${item.veg ? 'text-green-700' : 'text-red-700'}`}>{item.veg ? 'VEG' : 'NON-VEG'}</span>
                      </span>
                    </div>
                    {item.bestseller && (
                      <span className="absolute top-3 right-3 bg-amber-400 text-amber-950 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm">BESTSELLER</span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-900 leading-snug">{item.name}</h3>
                        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{item.description}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold text-slate-900">{formatINR(item.price)}</span>
                      {qty === 0 ? (
                        <button
                          onClick={() => add(item.id)}
                          className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl font-semibold text-sm border transition ${justAdded === item.id ? 'bg-brand-500 text-white border-brand-500' : 'bg-brand-50 text-brand-700 border-brand-200 hover:bg-brand-500 hover:text-white hover:border-brand-500'}`}
                        >
                          <Plus size={16} /> ADD
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-xl border border-brand-200 bg-brand-50 overflow-hidden">
                          <button onClick={() => dec(item.id)} className="px-3 py-2 text-brand-700 hover:bg-brand-100"><Minus size={16} /></button>
                          <span className="w-8 text-center font-bold text-brand-700 text-sm">{qty}</span>
                          <button onClick={() => add(item.id)} className="px-3 py-2 text-brand-700 hover:bg-brand-100"><Plus size={16} /></button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Floating cart bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-8">
          <div className="max-w-5xl mx-auto">
            <button
              onClick={() => setCartOpen(true)}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white rounded-2xl px-5 py-4 shadow-lg shadow-brand-500/20 flex items-center justify-between transition active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <span className="bg-white/20 rounded-lg px-2.5 py-1 text-sm font-bold">{cartCount} item{cartCount > 1 ? 's' : ''}</span>
                <span className="font-semibold">{formatINR(cartTotal)}</span>
              </div>
              <span className="flex items-center gap-2 font-semibold">
                View Cart <ShoppingBag size={20} />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={() => setCartOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-up">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Your Order</h3>
                <p className="text-sm text-slate-500">{table.name} · {r.name}</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartLines.map(line => (
                <div key={line.id} className="flex gap-3">
                  <img src={line.image} alt={line.name} className="w-16 h-16 rounded-xl object-cover bg-slate-100" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      <VegIcon veg={line.veg} />
                      <p className="font-medium text-slate-900 text-sm leading-snug">{line.name}</p>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{formatINR(line.price)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                      <button onClick={() => dec(line.id)} className="px-2 py-1 text-slate-600 hover:bg-slate-50"><Minus size={14} /></button>
                      <span className="w-7 text-center font-semibold text-sm text-slate-800">{line.qty}</span>
                      <button onClick={() => add(line.id)} className="px-2 py-1 text-slate-600 hover:bg-slate-50"><Plus size={14} /></button>
                    </div>
                    <span className="text-sm font-semibold text-slate-800">{formatINR(line.price * line.qty)}</span>
                  </div>
                </div>
              ))}

              <div className="border-t border-slate-100 pt-4 space-y-4">
                <div>
                  <label className="label">Your name (optional)</label>
                  <input value={customerName} onChange={e => setCustomerName(e.target.value)} className="input" placeholder="e.g. Rahul" />
                </div>
                <div>
                  <label className="label">Special instructions (optional)</label>
                  <textarea value={note} onChange={e => setNote(e.target.value)} className="input min-h-[90px] resize-none" placeholder="Less spicy, no onion, extra sauce..." />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-xs text-amber-800 leading-relaxed">
                <span className="font-semibold">Demo note:</span> This is a demo. Your order is saved only in this browser (LocalStorage) and will appear in the Admin & Kitchen dashboards on this same device/browser.
              </div>
            </div>

            <div className="border-t border-slate-100 p-5 bg-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-600">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">{formatINR(cartTotal)}</span>
              </div>
              <button
                onClick={handlePlaceOrder}
                disabled={placing || cartLines.length === 0}
                className="btn-primary w-full text-base py-3.5"
              >
                {placing ? 'Placing Order...' : 'Place Order'}
              </button>
              <p className="text-[11px] text-slate-500 text-center mt-3">Pay at counter · No online payment in demo</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
