import {useNavigate} from 'react-router-dom';
import { ArrowUpRight, Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import TemplateArtwork from './TemplateArtwork';
import './TemplateCard.css';

export default function TemplateCard({ product, isWishlisted, onWishlist, onPreview, onAdd }) {
    const navigate = useNavigate();
  const productPath = `/templates/${product.slug}`;

  const openProduct = () => navigate(productPath);
  const handleCardClick = (event) => {
    if (event.target.closest('button, a, input, select, textarea')) return;
    openProduct();
  };

    return (
        <article
        className="template-card template-card-clickable" 
      onClick={handleCardClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProduct();
        } 
      }}
      role="link"
      tabIndex={0}
      aria-label={`Open ${product.name} product page`}
        >
        <div className="template-media">
        <TemplateArtwork palette={product.palette} name={product.name} />
        <span className="product-badge">{product.badge}</span>
        <button
          className={`wishlist-button ${isWishlisted ? 'active' : ''}`}
          onClick={() => onWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <button className="quick-preview" onClick={() => onPreview(product)}>
          <Eye size={17} /> Quick preview
        </button>
      </div> 

      <div className="template-body">
        <div className="template-meta">
          <span>{product.category}</span>
          <div><Star size={14} fill="currentColor" /> {product.rating} <small>({product.reviews})</small></div>
        </div>
        <div className="template-title-row">
          <div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
          <button className="round-link" onClick={openProduct} aria-label={`View ${product.name}`}>
            <ArrowUpRight size={19} />
          </button>
        </div>
        <div className="template-tags">
          {product.tech.map((item) => <span key={item}>{item}</span>)}
          <span>{product.pages} pages</span>
        </div>
        <div className="template-footer">
          <div className="price"><strong>${product.price}</strong>{product.oldPrice && <del>${product.oldPrice}</del>}</div>
          <button className="add-button" onClick={() => onAdd(product)}>
            <ShoppingBag size={16} /> Add to cart
          </button>
        </div>
        </div>
      </article>
    );
}