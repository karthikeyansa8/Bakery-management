import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/cartcontext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Publicrouter from './components/publicrouter.jsx'
import Privaterouter from './components/privaterouter.jsx'
import Register from './pages/register.jsx'
import Login from './pages/login.jsx'
import AdminLogin from './pages/admin-login.jsx'
import DashboardLayout from './layouts/dashboardlayout.jsx'
import Dashboard from './pages/dashboard.jsx'
import Products from './pages/product.jsx'
import Orders from './pages/orders.jsx'
import TrackOrder from './pages/trackorder.jsx'
import CustomerHome from './pages/customerpage.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <Routes>

          {/* Customer */}
          <Route path='/Home' element={<CustomerHome />} errorElement={<div>Page not found</div>} />
          <Route path='/trackorder' element={<TrackOrder />} errorElement={<div>Page not found</div>} />
          
          {/*Public  */}
          <Route path='/register' element={<Publicrouter><Register /></Publicrouter>} errorElement={<div>Page not found</div>} />
          <Route path='/login' element={<Publicrouter><Login /></Publicrouter>} errorElement={<div>Page not found</div>} />
          <Route path='/adminlog' element={<Publicrouter><AdminLogin /></Publicrouter>} errorElement={<div>Page not found</div>} />

          {/* Private */}
          <Route element={<Privaterouter><DashboardLayout /></Privaterouter>}>

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/products" element={<Products />} />

            <Route path="/orders" element={<Orders />} />

          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>

  </BrowserRouter >
  // </StrictMode>,
)
