import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../components/ShopContext';

export default function Cart() {
  const { cart, products, updateQty, removeFromCart } = useShop();
  const nav = useNavigate();
  const rows = cart.map(ci => ({
    ...ci,
    product: products.find(p => p.id === ci.productId)!
  }));
  const total = rows.reduce((sum, r) => sum + r.product.price * r.qty, 0);

  if (rows.length === 0) {
    return (
      <div className="section">
        <h2>Your cart is empty</h2>
        <p className="muted">Browse items and add them to your cart.</p>
        <Link to="/catalog" className="btn">Go to Catalog</Link>
      </div>
    )
  }

  return (
    <div className="split">
      <div className="section">
        <table className="table">
          <thead>
            <tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.productId}>
                <td style={{display:'flex', alignItems:'center', gap:10}}>
                  <img src={r.product.image} alt="" style={{width:56, height:56, objectFit:'cover', borderRadius:8, border:'1px solid var(--border)'}}/>
                  <div>
                    <div><strong>{r.product.name}</strong></div>
                    <div className="muted">{r.product.category} {r.size ? `• Size ${r.size}` : ''}</div>
                  </div>
                </td>
                <td>${r.product.price.toFixed(2)}</td>
                <td>
                  <div className="qty">
                    <button onClick={()=>updateQty(r.productId, Math.max(1, r.qty-1))}>-</button>
                    <span>{r.qty}</span>
                    <button onClick={()=>updateQty(r.productId, r.qty+1)}>+</button>
                  </div>
                </td>
                <td>${(r.product.price * r.qty).toFixed(2)}</td>
                <td><button className="btn" onClick={()=>removeFromCart(r.productId)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="section">
        <h3>Order Summary</h3>
        <div className="row" style={{justifyContent:'space-between'}}>
          <span className="muted">Subtotal</span><span>${total.toFixed(2)}</span>
        </div>
        <div className="row" style={{justifyContent:'space-between'}}>
          <span className="muted">Estimated Shipping</span><span>$0.00</span>
        </div>
        <hr style={{borderColor:'var(--border)'}}/>
        <div className="row" style={{justifyContent:'space-between', fontWeight:700}}>
          <span>Total</span><span>${total.toFixed(2)}</span>
        </div>
        <button className="btn primary" style={{marginTop:12}} onClick={()=>nav('/checkout')}>Checkout</button>
      </div>
    </div>
  )
}
