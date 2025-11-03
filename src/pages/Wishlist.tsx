import { Link } from 'react-router-dom';
import { useShop } from '../components/ShopContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist, products } = useShop();
  const wished = products.filter(p => wishlist.includes(p.id));

  if (wished.length === 0) {
    return (
      <div className="section">
        <h2>Your wishlist is empty</h2>
        <p className="muted">Save items to compare later.</p>
        <Link to="/catalog" className="btn">Browse Catalog</Link>
      </div>
    )
  }

  return (
    <div>
      <h2>Wishlist</h2>
      <div className="grid grid-3">
        {wished.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}
