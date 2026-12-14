import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { buildSeed } from '../data/seed'
import { STORAGE_KEYS, load, save, uid, orderCode, isToday } from '../utils/storage'

const StoreContext = createContext(null)

function initData() {
  const seeded = load(STORAGE_KEYS.menu, null)
  if (!seeded) {
    const fresh = buildSeed()
    save(STORAGE_KEYS.menu, fresh.menu)
    save(STORAGE_KEYS.categories, fresh.categories)
    save(STORAGE_KEYS.tables, fresh.tables)
    save(STORAGE_KEYS.orders, fresh.orders)
    save(STORAGE_KEYS.settings, fresh.settings)
    return fresh
  }
  return {
    menu: load(STORAGE_KEYS.menu, []),
    categories: load(STORAGE_KEYS.categories, []),
    tables: load(STORAGE_KEYS.tables, []),
    orders: load(STORAGE_KEYS.orders, []),
    settings: load(STORAGE_KEYS.settings, buildSeed().settings),
  }
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(() => initData())

  // persist
  useEffect(() => { save(STORAGE_KEYS.menu, data.menu) }, [data.menu])
  useEffect(() => { save(STORAGE_KEYS.categories, data.categories) }, [data.categories])
  useEffect(() => { save(STORAGE_KEYS.tables, data.tables) }, [data.tables])
  useEffect(() => { save(STORAGE_KEYS.orders, data.orders) }, [data.orders])
  useEffect(() => { save(STORAGE_KEYS.settings, data.settings) }, [data.settings])

  // sync across tabs in same browser
  useEffect(() => {
    const onStorage = (e) => {
      if (!e.key || !Object.values(STORAGE_KEYS).includes(e.key)) return
      setData({
        menu: load(STORAGE_KEYS.menu, []),
        categories: load(STORAGE_KEYS.categories, []),
        tables: load(STORAGE_KEYS.tables, []),
        orders: load(STORAGE_KEYS.orders, []),
        settings: load(STORAGE_KEYS.settings, buildSeed().settings),
      })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const api = useMemo(() => {
    const setMenu = (updater) => setData(d => ({ ...d, menu: typeof updater === 'function' ? updater(d.menu) : updater }))
    const setCategories = (updater) => setData(d => ({ ...d, categories: typeof updater === 'function' ? updater(d.categories) : updater }))
    const setTables = (updater) => setData(d => ({ ...d, tables: typeof updater === 'function' ? updater(d.tables) : updater }))
    const setOrders = (updater) => setData(d => ({ ...d, orders: typeof updater === 'function' ? updater(d.orders) : updater }))
    const setSettings = (updater) => setData(d => ({ ...d, settings: typeof updater === 'function' ? updater(d.settings) : updater }))

    return {
      ...data,
      // menu
      addMenuItem: (item) => setMenu(list => [{ ...item, id: uid('m') }, ...list]),
      updateMenuItem: (id, patch) => setMenu(list => list.map(m => m.id === id ? { ...m, ...patch } : m)),
      deleteMenuItem: (id) => setMenu(list => list.filter(m => m.id !== id)),
      toggleAvailability: (id) => setMenu(list => list.map(m => m.id === id ? { ...m, available: !m.available } : m)),

      // categories
      addCategory: (cat) => setCategories(list => [...list, { ...cat, id: uid('cat'), sort: list.length + 1 }]),
      updateCategory: (id, patch) => setCategories(list => list.map(c => c.id === id ? { ...c, ...patch } : c)),
      deleteCategory: (id) => {
        setCategories(list => list.filter(c => c.id !== id))
        // keep items but mark uncategorized? we just leave them; UI handles missing category
      },

      // tables
      addTable: (table) => setTables(list => [...list, { ...table, id: uid('t') }]),
      updateTable: (id, patch) => setTables(list => list.map(t => t.id === id ? { ...t, ...patch } : t)),
      deleteTable: (id) => setTables(list => list.filter(t => t.id !== id)),

      // orders
      placeOrder: ({ tableId, tableName, customerName, items, note }) => {
        const total = items.reduce((s, i) => s + i.price * i.qty, 0)
        const order = {
          id: uid('ord'),
          code: orderCode(),
          tableId,
          tableName,
          customerName: customerName?.trim() || 'Guest',
          items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, veg: i.veg, image: i.image })),
          total,
          status: 'new',
          note: note?.trim() || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        setOrders(list => [order, ...list])
        return order
      },
      updateOrderStatus: (id, status) => setOrders(list => list.map(o => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o)),
      deleteOrder: (id) => setOrders(list => list.filter(o => o.id !== id)),

      // settings
      updateSettings: (patch) => setSettings(s => ({ ...s, ...patch, restaurant: { ...s.restaurant, ...(patch.restaurant || {}) } })),

      resetDemo: () => {
        const fresh = buildSeed()
        setData(fresh)
        // also clear carts
        Object.keys(localStorage).forEach(k => { if (k.startsWith(STORAGE_KEYS.cartPrefix)) localStorage.removeItem(k) })
      },

      getTable: (id) => data.tables.find(t => t.id === id) || null,
      getOrder: (id) => data.orders.find(o => o.id === id) || null,
    }
  }, [data])

  const stats = useMemo(() => {
    const orders = data.orders
    const totalOrders = orders.length
    const todaysOrders = orders.filter(o => isToday(o.createdAt))
    const todaysSales = todaysOrders.reduce((s, o) => s + o.total, 0)
    const pendingOrders = orders.filter(o => ['new', 'preparing', 'ready'].includes(o.status)).length
    const completedOrders = orders.filter(o => o.status === 'completed').length
    return { totalOrders, todaysSales, pendingOrders, completedOrders, todaysOrdersCount: todaysOrders.length }
  }, [data.orders])

  return <StoreContext.Provider value={{ ...api, stats }}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
