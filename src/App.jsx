import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import CustomerMenu from './pages/customer/CustomerMenu'
import OrderStatus from './pages/customer/OrderStatus'
import AdminLayout from './pages/admin/AdminLayout'
import Overview from './pages/admin/Overview'
import Orders from './pages/admin/Orders'
import MenuManager from './pages/admin/MenuManager'
import Categories from './pages/admin/Categories'
import TablesQR from './pages/admin/TablesQR'
import Customers from './pages/admin/Customers'
import SettingsPage from './pages/admin/Settings'
import Kitchen from './pages/Kitchen'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Customer */}
      <Route path="/order/:tableId" element={<CustomerMenu />} />
      <Route path="/order/:tableId/track/:orderId" element={<OrderStatus />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="orders" element={<Orders />} />
        <Route path="menu" element={<MenuManager />} />
        <Route path="categories" element={<Categories />} />
        <Route path="tables" element={<TablesQR />} />
        <Route path="customers" element={<Customers />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Kitchen */}
      <Route path="/kitchen" element={<Kitchen />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
