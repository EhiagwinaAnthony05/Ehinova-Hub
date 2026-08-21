import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import './CartDrawer.css';

export default function CartDrawer({ open, items, onClose, onIncrement, onDecrement, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`drawer-layer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close cart" />
      <aside className="cart-drawer" aria-label="Shopping cart">
        <div className="drawer-header">
          <div><span>YOUR CART</span><h2>{items.length ? `${items.length} selected template${items.length > 1 ? 's' : ''}` : 'Your cart is empty'}</h2></div>
          <button onClick={onClose} aria-label="Close cart"><X size={21} /></button>
        </div>

        <div className="drawer-content">
          {!items.length ? (
            <div className="cart-empty">
              <ShoppingBag size={38} />
              <h3>No templates yet</h3>
              <p>Add a template to compare your favourites and continue to checkout.</p>
              <button className="button button-primary" onClick={onClose}>Browse templates</button>
            </div>
          ) : (
            items.map((item) => (
              <article className="cart-item" key={item.cartKey}>
                <div className={`cart-thumb palette-${item.palette}`}><span>{item.name.slice(0, 2)}</span></div>
                <div className="cart-item-copy">
                  <div><h3>{item.name}</h3><button onClick={() => onRemove(item.cartKey)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button></div>
                  <span>{item.licence || 'Commercial licence'}</span>
                  <div className="cart-item-bottom">
                    <div className="quantity-control">
                      <button onClick={() => onDecrement(item.cartKey)}><Minus size={14} /></button>
                      <b>{item.quantity}</b>
                      <button onClick={() => onIncrement(item.cartKey)}><Plus size={14} /></button>
                    </div>
                    <strong>${item.price * item.quantity}</strong>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {!!items.length && (
          <div className="drawer-footer">
            <div className="subtotal-row"><span>Subtotal</span><strong>${subtotal}</strong></div>
            <p>Taxes are calculated at checkout. Your files become available after payment verification.</p>
            <button className="checkout-button" onClick={onCheckout}>Continue to checkout <ArrowRight size={18} /></button>
            <button className="continue-button" onClick={onClose}>Continue shopping</button>
          </div>
        )}
      </aside>
    </div>
  );
}
