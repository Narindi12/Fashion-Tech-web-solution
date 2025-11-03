import { Link, NavLink } from 'react-router-dom';
import { useShop } from './ShopContext';

export function NavBar() {
  const { cart, wishlist } = useShop();
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const wishCount = wishlist.length;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'pill' : 'pill';

  return (
    <div style={{display:'flex', alignItems:'center', gap:12, width:'100%', justifyContent:'space-between'}}>
      <Link to="/" className="brand">Men’s <em>Ethnic</em> Shop</Link>
      <nav className="links">
        <NavLink to="/catalog" className={linkClass}>Catalog</NavLink>
        <NavLink to="/wishlist" className={linkClass}>Wishlist ({wishCount})</NavLink>
        <NavLink to="/cart" className={linkClass}>Cart ({cartCount})</NavLink>
      </nav>
    </div>
  )
}
