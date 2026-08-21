import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import './CheckoutPage.css';

export default function CheckoutPage({items, onIncrement, onDecrement, onRemove}) {
    const navigate = useNavigate();
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);


    return (
        <main className="checkout-page">
            <section className="checkout-intro">
                <div className="container">
                    <Link className="route-back-link" to="/#templates"><ArrowLeft size={16} /> Continue shopping</Link>
          <div className="checkout-heading-row">
            <div>
              <span className="eyebrow light"><i /> Checkout</span>
              <h1>Complete your order.</h1>
              <p>The frontend journey is ready. Payment verification will connect to the reserved payment route later.</p>
            </div>
            <div className="checkout-steps" aria-label="Checkout progress">
              <span className="active"><b>1</b> Details</span>
              <i />
              <span><b>2</b> Payment</span>
              <i />
              <span><b>3</b> Access</span>
            </div>
          </div> 
                </div>
            </section>
            <section className="checkout-content-section">
        <div className="container checkout-layout">
          {!items.length ? (
            <div className="checkout-empty-state">
              <ShoppingBag size={42} />
              <h2>Your checkout is empty.</h2>
              <p>Select a template before continuing to the future payment flow.</p>
              <Link className="button button-primary" to="/#templates">Browse templates</Link>
            </div>
          ) : (
            <>
              <div className="checkout-form-column">
                <div className="checkout-panel">
                  <span className="checkout-panel-number">01</span>
                  <div className="checkout-panel-heading"><h2>Customer details</h2><p>Used for your purchase receipt and customer dashboard.</p></div>
                  <div className="checkout-form-grid">
                    <label><span>First name</span><input type="text" placeholder="Anthony" /></label>
                    <label><span>Last name</span><input type="text" placeholder="Ehiagwina" /></label>
                    <label className="full-field"><span>Email address</span><input type="email" placeholder="you@company.com" /></label>
                    <label><span>Country</span><select defaultValue="Nigeria"><option>Nigeria</option><option>United Kingdom</option><option>United States</option><option>Sweden</option></select></label>
                    <label><span>Company <small>Optional</small></span><input type="text" placeholder="Ehinova Digital" /></label>
                  </div>
                </div>

                <div className="checkout-panel">
                  <span className="checkout-panel-number">02</span>
                  <div className="checkout-panel-heading"><h2>Order confirmation</h2><p>Review the selected products and licences before payment.</p></div>
                  <label className="checkout-consent">
                    <input type="checkbox" defaultChecked />
                    <span><Check size={15} /> I understand that these are digital products supplied under the selected licence.</span>
                  </label>
                </div>
              </div>

              <aside className="order-summary-card">
                <div className="order-summary-heading"><span>Order summary</span><strong>{items.length} item{items.length > 1 ? 's' : ''}</strong></div>
                <div className="checkout-items">
                  {items.map((item) => (
                    <article key={item.cartKey}>
                      <div className={`checkout-item-thumb palette-${item.palette}`}><span>{item.name.slice(0, 2)}</span></div>
                      <div className="checkout-item-copy">
                        <div><h3>{item.name}</h3><button onClick={() => onRemove(item.cartKey)} aria-label={`Remove ${item.name}`}><Trash2 size={15} /></button></div>
                        <small>{item.licence || 'Commercial licence'}</small>
                        <div className="checkout-item-bottom">
                          <div className="quantity-control">
                            <button onClick={() => onDecrement(item.cartKey)}><Minus size={13} /></button>
                            <b>{item.quantity}</b>
                            <button onClick={() => onIncrement(item.cartKey)}><Plus size={13} /></button>
                          </div>
                          <strong>${item.price * item.quantity}</strong>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <label className="coupon-field"><input type="text" placeholder="Discount code" /><button>Apply</button></label>
                <div className="summary-totals">
                  <div><span>Subtotal</span><b>${subtotal}</b></div>
                  <div><span>Taxes</span><b>Calculated later</b></div>
                  <div className="summary-total"><span>Total</span><strong>${subtotal}</strong></div>
                </div>
                <button className="checkout-payment-button" onClick={() => navigate('/payment')}>
                  Continue to payment <ArrowRight size={18} />
                </button>
                <p className="checkout-security"><ShieldCheck size={16} /> The payment provider will be connected to the next route during backend integration.</p>
              </aside>
            </>
          )}
        </div>
      </section>
    </main>
  );
}