import { Link } from 'react-router-dom';
import { Check, ExternalLink, ShoppingBag, Star, X } from 'lucide-react';
import TemplateArtwork from './TemplateArtwork';
import './ProductModal.css';

export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-label={`${product.name} preview`} onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close preview"><X size={20} /></button>
        <div className="modal-art"><TemplateArtwork palette={product.palette} name={product.name} /></div>
        <div className="modal-content">
          <span className="modal-category">{product.category} template</span>
          <h2>{product.name}</h2>
          <div className="modal-rating"><Star size={15} fill="currentColor" /> {product.rating} <span>from {product.reviews} customer reviews</span></div>
          <p>{product.description}</p>
          <div className="modal-facts">
            <div><small>Pages</small><strong>{product.pages}</strong></div>
            <div><small>Version</small><strong>{product.version}</strong></div>
            <div><small>Framework</small><strong>{product.tech[0]}</strong></div>
          </div>
          <ul>{product.features.map((feature) => <li key={feature}><Check size={16} /> {feature}</li>)}</ul>
          <div className="modal-license">
            <div><small>Commercial licence</small><strong>${product.price}</strong></div>
            <span>Use in one client or commercial project.</span>
          </div>
          <div className="modal-actions">
            <button className="button button-primary" onClick={() => { onAdd(product); onClose(); }}><ShoppingBag size={17} /> Add to cart</button>
            <Link className="button button-outline" to={`/templates/${product.slug}`} onClick={onClose}>View product <ExternalLink size={17} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}