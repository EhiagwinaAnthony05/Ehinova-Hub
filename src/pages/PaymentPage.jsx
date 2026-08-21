import { Link } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard, LockKeyhole, ShieldCheck, WalletCards } from 'lucide-react';
import './PaymentPage.css';

export default function PaymentPage({ items }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="payment-page route-page">
      <section className="payment-intro">
        <div className="container">
          <Link className="route-back-link" to="/checkout"><ArrowLeft size={16} /> Return to checkout</Link>
          <span className="eyebrow light"><i /> Reserved integration route</span>
          <h1>Payment comes next.</h1>
          <p>This screen marks the future handoff point between the React frontend and a payment provider such as Paystack, Flutterwave or Stripe.</p>
        </div>
      </section>

      <section className="payment-content-section">
        <div className="container payment-layout">
          <div className="payment-placeholder-card">
            <div className="payment-icon"><WalletCards size={28} /></div>
            <span className="payment-status">Frontend placeholder</span>
            <h2>Payment provider not connected yet.</h2>
            <p>When the backend is introduced, this route will initialise a transaction, redirect or display the provider interface, and verify the payment before granting access.</p>

            <div className="payment-method-placeholders">
              <button disabled><CreditCard size={18} /><span><b>Card payment</b><small>Provider component</small></span></button>
              <button disabled><LockKeyhole size={18} /><span><b>Bank or transfer</b><small>Provider options</small></span></button>
            </div>

            <button className="payment-disabled-button" disabled>Payment integration pending</button>
            <Link className="text-link payment-back-link" to="/checkout"><ArrowLeft size={16} /> Edit checkout details</Link>
          </div>

          <aside className="payment-reference-card">
            <span>Implementation map</span>
            <h3>What will happen here later</h3>
            <ol>
              <li><b>01</b><div><strong>Prepare the order</strong><small>The backend confirms products, licences and trusted prices.</small></div></li>
              <li><b>02</b><div><strong>Initialise payment</strong><small>The server requests a transaction from the selected provider.</small></div></li>
              <li><b>03</b><div><strong>Verify the result</strong><small>A callback or webhook confirms that payment truly succeeded.</small></div></li>
              <li><b>04</b><div><strong>Grant access</strong><small>The order appears in the customer dashboard with secure downloads.</small></div></li>
            </ol>
            <div className="payment-order-value"><span>Current frontend total</span><strong>${total}</strong></div>
            <div className="payment-trust"><ShieldCheck size={17} /><span>Never trust a payment result or product price only from the browser.</span></div>
          </aside>
        </div>
      </section>
    </main>
  );
}
