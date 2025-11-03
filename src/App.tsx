import { Routes, Route } from 'react-router-dom'
import { ShopProvider } from './components/ShopContext'
import { NavBar } from './components/NavBar'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'

export default function App() {
  return (
    <ShopProvider>
      <div className="nav">
        <div className="nav-inner">
          <NavBar />
        </div>
      </div>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
        <footer className="footer">© {new Date().getFullYear()} Men’s Indian Outfits • Built with ❤️</footer>
      </div>
    </ShopProvider>
  )
}
