import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useShop } from './ShopContext';

export default function ProductCard({ p }: { p: Product }) {
  const { wishlist, addToWishlist, removeFromWishlist, addToCart } = useShop();
  const wished = wishlist.includes(p.id);
  return (
    <div className="card">
      <Link to={`/product/${p.id}`}>
        <img src={p.image} alt={p.name} />
      </Link>
      <div className="card-body">
        <div className="row" style={{justifyContent:'space-between'}}>
          <div>
            <Link to={`/product/${p.id}`} style={{color:'inherit', textDecoration:'none'}}><strong>{p.name}</strong></Link>
            <div className="muted">{p.category}</div>
          </div>
          <div className="price">${p.price.toFixed(2)}</div>
        </div>
        <div className="row" style={{marginTop:10}}>
          <button className="btn" onClick={() => addToCart(p.id, 1)} aria-label="Add to cart">Add to Cart</button>
          <button
            className="btn"
            onClick={() => wished ? removeFromWishlist(p.id) : addToWishlist(p.id)}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          >
            {wished ? "♥ In wishlist" : "♡ Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
