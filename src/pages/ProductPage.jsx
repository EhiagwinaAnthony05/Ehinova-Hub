import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Code2,
  Download,
  ExternalLink,
  FileCode2,
  Heart,
  MonitorSmartphone,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import TemplateArtwork from '../components/TemplateArtwork';
import TemplateCard from '../components/TemplateCard';
import './ProductPage.css';

const licenceOptions = [
  { id: 'personal', label: 'Personal licence', multiplier: 1, note: 'One personal, non-client project.' },
  { id: 'commercial', label: 'Commercial licence', multiplier: 1.45, note: 'One commercial or client project.' },
  { id: 'agency', label: 'Agency licence', multiplier: 2.2, note: 'Use across multiple client projects.' },
];

export default function ProductPage({ products, wishlist, onWishlist, onPreview, onAdd }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [licence, setLicence] = useState('commercial');
  const product = products.find((item) => item.slug === slug);

  const relatedProducts = useMemo(
    () => products.filter((item) => item.id !== product?.id).slice(0, 3),
    [product, products],
  );

  if (!product) {
    return (
      <main className="route-page route-page-dark not-found-page">
        <div className="container not-found-copy">
          <span className="eyebrow light"><i /> Product unavailable</span>
          <h1>That template could not be found.</h1>
          <p>The product may have been moved, renamed or removed from the current collection.</p>
          <Link className="button button-primary" to="/#templates">Return to templates</Link>
        </div>
      </main>
    );
  }

  const selectedLicence = licenceOptions.find((item) => item.id === licence);
  const licencePrice = Math.round(product.price * selectedLicence.multiplier);
  const cartProduct = { ...product, price: licencePrice, licence: selectedLicence.label };

  const buyNow = () => {
    onAdd(cartProduct, false);
    navigate('/checkout');
  };

  return (
    <main className="product-page">
      <section className="product-hero-section">
        <div className="container product-breadcrumb">
          <Link to="/#templates"><ArrowLeft size={16} /> All templates</Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>

        <div className="container product-hero-grid">
          <div className="product-gallery-card">
            <TemplateArtwork palette={product.palette} name={product.name} />
            <div className="product-gallery-caption">
              <span>Responsive preview</span>
              <strong>{product.pages} designed pages</strong>
            </div>
          </div>

          <div className="product-purchase-panel">
            <div className="product-page-meta">
              <span>{product.badge}</span>
              <button
                className={wishlist.includes(product.id) ? 'active' : ''}
                onClick={() => onWishlist(product.id)}
              >
                <Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                {wishlist.includes(product.id) ? 'Saved' : 'Save'}
              </button>
            </div>
            <span className="eyebrow light"><i /> {product.category} template</span>
            <h1>{product.name}</h1>
            <div className="product-page-rating">
              <Star size={16} fill="currentColor" />
              <strong>{product.rating}</strong>
              <span>{product.reviews} verified reviews</span>
              <small>Version {product.version}</small>
            </div>
            <p>{product.longDescription || product.description}</p>

            <div className="product-tech-row">
              {product.tech.map((item) => <span key={item}><Code2 size={14} /> {item}</span>)}
              <span><MonitorSmartphone size={14} /> Responsive</span>
            </div>

            <fieldset className="licence-selector">
              <legend>Choose a licence</legend>
              {licenceOptions.map((option) => {
                const price = Math.round(product.price * option.multiplier);
                return (
                  <label className={licence === option.id ? 'selected' : ''} key={option.id}>
                    <input
                      type="radio"
                      name="licence"
                      value={option.id}
                      checked={licence === option.id}
                      onChange={() => setLicence(option.id)}
                    />
                    <span><strong>{option.label}</strong><small>{option.note}</small></span>
                    <b>${price}</b>
                  </label>
                );
              })}
            </fieldset>

            <div className="product-price-row">
              <div><small>Selected licence</small><strong>${licencePrice}</strong></div>
              <span>One-time payment</span>
            </div>

            <div className="product-page-actions">
              <button className="button button-primary" onClick={() => onAdd(cartProduct)}>
                <ShoppingBag size={18} /> Add to cart
              </button>
              <button className="button button-ghost product-buy-button" onClick={buyNow}>
                Buy now <ArrowRight size={18} />
              </button>
            </div>
            <button className="product-live-demo"><ExternalLink size={16} /> Open live demo</button>

            <div className="purchase-trust-row">
              <span><ShieldCheck size={17} /> Secure licence</span>
              <span><Download size={17} /> Instant access</span>
              <span><Clock3 size={17} /> Future updates</span>
            </div>
          </div>
        </div>
      </section>

      <section className="product-details-section">
        <div className="container product-details-grid">
          <article className="product-description-card">
            <span className="eyebrow"><i /> Product overview</span>
            <h2>A considered foundation for a complete digital experience.</h2>
            <p>{product.longDescription || product.description}</p>
            <p>The project is organised to remain approachable for developers who are learning React while still providing a professional visual reference for real client work.</p>

            <div className="included-pages">
              <h3>Included page concepts</h3>
              <div>
                {product.includedPages.map((page) => <span key={page}><Check size={15} /> {page}</span>)}
              </div>
            </div>
          </article>

          <aside className="product-spec-card">
            <h3>Template details</h3>
            <dl>
              <div><dt>Framework</dt><dd>{product.tech[0]}</dd></div>
              <div><dt>Styling</dt><dd>Custom CSS</dd></div>
              <div><dt>Total pages</dt><dd>{product.pages}</dd></div>
              <div><dt>Current version</dt><dd>{product.version}</dd></div>
              <div><dt>Responsive</dt><dd>Desktop, tablet, mobile</dd></div>
              <div><dt>Documentation</dt><dd>Included</dd></div>
            </dl>
          </aside>
        </div>

        <div className="container product-feature-grid">
          {product.features.map((feature, index) => (
            <article key={feature}>
              <span>0{index + 1}</span>
              {index % 2 === 0 ? <FileCode2 size={23} /> : <ShieldCheck size={23} />}
              <h3>{feature}</h3>
              <p>Designed as a reusable section that can be adapted as the project grows.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="related-products-section">
        <div className="container">
          <div className="section-heading split-heading compact-heading">
            <div>
              <span className="eyebrow"><i /> Continue exploring</span>
              <h2>Other strong starting points.</h2>
            </div>
            <Link className="text-link" to="/#templates">View the full collection <ArrowRight size={17} /></Link>
          </div>
          <div className="template-grid related-product-grid">
            {relatedProducts.map((item) => (
              <TemplateCard
                key={item.id}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onWishlist={onWishlist}
                onPreview={onPreview}
                onAdd={onAdd}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
