import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/cartcontext.jsx'
import Register from './pages/register.jsx'
import Login from './pages/login.jsx'
import AdminLogin from './pages/admin-login.jsx'
import DashboardLayout from './layouts/dashboardlayout.jsx'
import Dashboard from './pages/dashboard.jsx'
import Products from './pages/product.jsx'
import Orders from './pages/orders.jsx'
import TrackOrder from './pages/trackorder.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <BrowserRouter>
    <CartProvider>
      <Routes>
        <Route path='/Home' element={<App />} errorElement={<div>Page not found</div>} />
        <Route path='/register' element={<Register />} errorElement={<div>Page not found</div>} />
        <Route path='/login' element={<Login />} errorElement={<div>Page not found</div>} />
        <Route path='/adminlog' element={<AdminLogin />} errorElement={<div>Page not found</div>} />
        <Route path='/trackorder' element={<TrackOrder />} errorElement={<div>Page not found</div>} />
      </Routes>
    </CartProvider>
    <Routes>
      <Route element={<DashboardLayout />}>

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/products" element={<Products />} />

        <Route path="/orders" element={<Orders />} />

      </Route>
    </Routes>

  </BrowserRouter>
  // </StrictMode>,
)
