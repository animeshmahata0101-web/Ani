import React from 'react'
import { Link } from 'react-router-dom'
import { QrCode, LayoutDashboard, ChefHat, ArrowRight, Smartphone, BarChart3, Clock, ShieldCheck, UtensilsCrossed, Sparkles } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Landing() {
  const { settings, orders, menu } = useStore()
  const r = settings.restaurant

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-sm">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight">Town<span className="text-brand-500">Bite</span></div>
              <div className="text-[11px] text-slate-500 -mt-0.5">Smart QR Ordering</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#demo" className="hover:text-slate-900">Live Demo</a>
            <span className="inline-flex items-center gap-1.5 text-brand-600 font-medium"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>Demo Mode</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-amber-50" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-100 px-4 py-1.5 text-sm font-medium text-brand-700 mb-6">
                <Sparkles size={16} />
                Built for restaurants in your town
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Let customers order
                <span className="text-brand-500"> from the table.</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
                TownBite turns your menu into a QR code ordering experience. Faster service, fewer mistakes, happier customers — no app download needed.
              </p>
              <div className="mt-8 flex flex-wrap gap-4" id="demo">
                <Link to="/order/t1" className="btn-primary text-base px-7 py-3.5">
                  <QrCode size={20} />
                  Customer Demo
                  <ArrowRight size={18} />
                </Link>
                <Link to="/admin" className="btn-secondary text-base px-7 py-3.5">
                  <LayoutDashboard size={20} />
                  Admin Demo
                </Link>
                <Link to="/kitchen" className="btn-secondary text-base px-7 py-3.5">
                  <ChefHat size={20} />
                  Kitchen Demo
                </Link>
              </div>
              <p className="mt-4 text-sm text-slate-500">No login required. This is a fully interactive demo.</p>

              <div className="mt-10 flex flex-wrap gap-8">
                <div>
                  <div className="text-2xl font-extrabold text-slate-900">{menu.length}+</div>
                  <div className="text-sm text-slate-500">Menu items ready</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900">{orders.length}</div>
                  <div className="text-sm text-slate-500">Live demo orders</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900">100%</div>
                  <div className="text-sm text-slate-500">Mobile friendly</div>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-200 to-amber-100 rounded-[2rem] rotate-2 opacity-60"></div>
                <div className="relative bg-white rounded-[1.75rem] shadow-card border border-slate-100 overflow-hidden">
                  <div className="relative h-44">
                    <img src={r.cover} alt="Restaurant" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-xs uppercase tracking-wider text-white/80">Sample restaurant</p>
                      <p className="text-xl font-bold">{r.name}</p>
                      <p className="text-sm text-white/90">{r.location}</p>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                      Table 1
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold text-slate-900 mb-3">Popular right now</p>
                    <div className="space-y-3">
                      {[
                        { name: 'Chicken Biryani', price: '₹290', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=150&fit=crop&auto=format&q=60' },
                        { name: 'Paneer Tikka', price: '₹220', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&h=150&fit=crop&auto=format&q=60' },
                        { name: 'Cold Coffee', price: '₹120', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=150&fit=crop&auto=format&q=60' },
                      ].map((item) => (
                        <div key={item.name} className="flex items-center gap-3">
                          <img src={item.img} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-slate-800 text-sm">{item.name}</p>
                            <p className="text-brand-600 font-semibold text-sm">{item.price}</p>
                          </div>
                          <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1.5 rounded-lg">ADD</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -left-4 sm:-left-8 top-24 bg-white rounded-2xl shadow-card border border-slate-100 p-4 animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Order placed!</p>
                      <p className="text-xs text-slate-500">Sent to kitchen instantly</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-3">Everything you need</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">One system. A smoother restaurant.</h2>
            <p className="mt-4 text-slate-600 text-lg">From QR menu to kitchen screen to sales overview — TownBite handles the full flow.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: QrCode, title: 'QR Table Ordering', desc: 'Each table gets its own QR. Customers scan, browse, and order in seconds.' },
              { icon: Smartphone, title: 'Mobile-first Menu', desc: 'A beautiful menu that looks great on any phone. No app install needed.' },
              { icon: Clock, title: 'Live Kitchen Screen', desc: 'Orders appear instantly on the kitchen display. Update status in one tap.' },
              { icon: BarChart3, title: 'Sales & Orders Dashboard', desc: 'Track orders, sales, and menu performance from a clean admin panel.' },
            ].map((f) => (
              <div key={f.title} className="card p-6 hover:shadow-card transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                  <f.icon size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-3">Try it yourself</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Explore the live demo</h2>
            <p className="mt-4 text-slate-600 text-lg">Click any demo below. Place an order as a customer and watch it appear in the admin and kitchen.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/order/t1" className="group card p-8 hover:shadow-card transition-all hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-600 flex items-center justify-center mb-5">
                <QrCode size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Customer Demo</h3>
              <p className="text-slate-600 mb-6">Browse the menu as a Table 1 customer, add items to cart, and place an order.</p>
              <span className="inline-flex items-center gap-2 text-brand-600 font-semibold group-hover:gap-3 transition-all">Open menu <ArrowRight size={18} /></span>
            </Link>
            <Link to="/admin" className="group card p-8 hover:shadow-card transition-all hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-5">
                <LayoutDashboard size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Admin Demo</h3>
              <p className="text-slate-600 mb-6">Manage orders, menu, categories, tables & QR codes from a professional dashboard.</p>
              <span className="inline-flex items-center gap-2 text-brand-600 font-semibold group-hover:gap-3 transition-all">Open dashboard <ArrowRight size={18} /></span>
            </Link>
            <Link to="/kitchen" className="group card p-8 hover:shadow-card transition-all hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <ChefHat size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Kitchen Demo</h3>
              <p className="text-slate-600 mb-6">See incoming orders live and move them from New to Preparing to Ready to Completed.</p>
              <span className="inline-flex items-center gap-2 text-brand-600 font-semibold group-hover:gap-3 transition-all">Open kitchen <ArrowRight size={18} /></span>
            </Link>
          </div>
          <p className="mt-8 text-center text-sm text-slate-500 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 max-w-3xl mx-auto">
            <span className="font-medium text-amber-800">Demo note:</span> This demo uses browser-local storage (LocalStorage). Orders and edits are saved in this browser only and do not sync across different phones or devices. A real backend can be added later.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-500 text-white flex items-center justify-center">
              <UtensilsCrossed size={18} />
            </div>
            <div>
              <p className="font-bold text-slate-900">TownBite</p>
              <p className="text-xs text-slate-500">QR Ordering System Demo</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} TownBite. Built to demo for local restaurants.</p>
        </div>
      </footer>
    </div>
  )
}
