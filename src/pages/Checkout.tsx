import { FormEvent, useState } from 'react';
import { useShop } from '../components/ShopContext';

export default function Checkout() {
  const { cart, products, clearCart } = useShop();
  const total = cart.reduce((sum, ci) => {
    const p = products.find(pp => pp.id === ci.productId)!;
    return sum + p.price * ci.qty;
  }, 0);

  const [done, setDone] = useState(false);
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // This is a mock checkout; integrate real payment gateway later.
    setDone(true);
    clearCart();
  };

  if (done) {
    return (
      <div className="section">
        <h2>Payment Successful 🎉</h2>
        <p className="muted">This was a demo checkout. You can connect Razorpay/Stripe later.</p>
      </div>
    )
  }

  return (
    <form className="split" onSubmit={handleSubmit}>
      <div className="section">
        <h3>Shipping Address</h3>
        <div className="row">
          <div style={{flex:1}}>
            <label>First Name</label>
            <input placeholder="Bagya" required/>
          </div>
          <div style={{flex:1}}>
            <label>Last Name</label>
            <input placeholder="Narindi" required/>
          </div>
        </div>
        <div className="row">
          <div style={{flex:2}}>
            <label>Address Line 1</label>
            <input placeholder="123 Peach St" required/>
          </div>
          <div style={{flex:1}}>
            <label>Address Line 2</label>
            <input placeholder="Apt / Suite"/>
          </div>
        </div>
        <div className="row">
          <div style={{flex:1}}>
            <label>City</label>
            <input placeholder="Atlanta" required/>
          </div>
          <div style={{flex:.7}}>
            <label>State</label>
            <input placeholder="GA" required/>
          </div>
          <div style={{flex:1}}>
            <label>Postal Code</label>
            <input placeholder="30303" required/>
          </div>
        </div>
        <div className="row">
          <div style={{flex:1}}>
            <label>Country</label>
            <input placeholder="USA" required/>
          </div>
          <div style={{flex:1}}>
            <label>Phone</label>
            <input placeholder="+1 678 000 0000" required/>
          </div>
        </div>
      </div>

      <div className="section">
        <h3>Payment</h3>
        <div>
          <label>Card Number</label>
          <input placeholder="4242 4242 4242 4242" required/>
        </div>
        <div className="row">
          <div style={{flex:1}}>
            <label>Expiry</label>
            <input placeholder="MM/YY" required/>
          </div>
          <div style={{flex:1}}>
            <label>CVC</label>
            <input placeholder="123" required/>
          </div>
        </div>
        <hr style={{borderColor:'var(--border)'}}/>
        <div className="row" style={{justifyContent:'space-between'}}>
          <span>Total</span><strong>${total.toFixed(2)}</strong>
        </div>
        <button type="submit" className="btn primary" style={{marginTop:12}}>Pay Now</button>
      </div>
    </form>
  )
}
