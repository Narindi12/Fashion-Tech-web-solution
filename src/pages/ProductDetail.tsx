import { useParams } from 'react-router-dom';
import { useShop } from '../components/ShopContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart, wishlist, addToWishlist, removeFromWishlist } = useShop();
  const p = products.find(x => x.id === id);
  const wished = p ? wishlist.includes(p.id) : false;
  const defaultSize = p?.sizes[0];

  if (!p) return <div className="section">Product not found.</div>;

  return (
    <div className="split">
      <div className="section">
        <img src={p.image} alt={p.name} style={{width:'100%', borderRadius:12, border:'1px solid var(--border)'}} />
      </div>
      <div className="section">
        <div className="badge">{p.category}</div>
        <h2 style={{marginTop:8}}>{p.name}</h2>
        <div className="row">
          <div className="price">${p.price.toFixed(2)}</div>
          {p.mrp && <div className="muted" style={{textDecoration:'line-through'}}>${p.mrp.toFixed(2)}</div>}
        </div>
        <p className="muted" style={{marginTop:6}}>{p.description}</p>

        <div style={{marginTop:12}}>
          <label htmlFor="size">Size</label>
          <select id="size" defaultValue={defaultSize}>
            {p.sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="row" style={{marginTop:12}}>
          <button className="btn primary" onClick={() => addToCart(p.id, 1, defaultSize)}>Add to Cart</button>
          <button className="btn" onClick={() => wished ? removeFromWishlist(p.id) : addToWishlist(p.id)}>
            {wished ? "♥ In wishlist" : "♡ Wishlist"}
          </button>
        </div>
      </div>
    </div>
  )
}
