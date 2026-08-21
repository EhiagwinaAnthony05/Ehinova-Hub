import Hero from '../components/Hero';
import Catalog from '../components/Catalog';
import ValueSection from '../components/ValueSection';
import './HomePage.css';

export default function HomePage({
  products,
  currentPage,
  totalPages,
  setCurrentPage,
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
    <main className="home-page">
      <Hero />
      <Catalog
        products={products}
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        wishlist={wishlist}
        onWishlist={onWishlist}
        onPreview={onPreview}
        onAdd={onAdd}
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
      <ValueSection />
    </main>
  );
}