import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react';
import { categories } from '../data/products';
import TemplateCard from './TemplateCard';
import Pagination from './Pagination';
import './Catalog.css';

export default function Catalog({
  currentPage,
  totalPages,
  setCurrentPage,
  products,
  query,
  setQuery,
  category,
  setCategory,
  sort,
  setSort,
  wishlist,
  onWishlist,
  onPreview,
  onAdd,    
}) { 
  return (
    <section className="catalog-section" id="templates">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow"><i /> Curated template library</span>
            <h2>Start with something<br />already exceptional.</h2>
          </div>
          <p>Every template is designed around a real business use case, then tested across desktop, tablet and mobile.</p>
        </div>

        <div className="catalog-toolbar">
          <label className="search-field">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search templates..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <button className="filter-mobile"><SlidersHorizontal size={18} /> Filters</button>
          <label className="sort-field">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
            <ChevronDown size={16} />
          </label>
        </div>

        <div className="category-tabs" id="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>


        
            {totalPages > 0 && (
            <p>
              Page {currentPage} of {totalPages}
            </p>
              )}
      

        <div className="catalog-result-row">
          <span>Showing <strong>{products.length}</strong> premium templates</span>
          <small>Instant access after verified payment</small>
        </div>

        {products.length ? (
            <>
          <div className="template-grid">
            {products.map((product) => (
              <TemplateCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onWishlist={onWishlist}
                onPreview={onPreview}
                onAdd={onAdd}
              />
            ))}
          </div>

          { totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages} 
            setCurrentPage={setCurrentPage}
          />
          )}
          </>
        ) : (
          <div className="empty-state">
            <span>0 results</span>
            <h3>No templates found</h3>
            <p>Try a different search phrase or select another category.</p>
            <button className="button button-primary" onClick={() => { setQuery(''); setCategory('All templates'); }}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
