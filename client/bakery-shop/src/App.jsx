import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/footer'
import ProductCard from './components/productcard'
import CartSidebar from './components/cartsidebar'
import CustomerHome from './pages/customerpage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CustomerHome/>
    </>
  )
}

export default App
