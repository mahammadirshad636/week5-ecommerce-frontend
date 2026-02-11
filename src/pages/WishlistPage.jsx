import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard/ProductCard.jsx';

const WishlistPage = () => {
  const { items, wishlist } = useSelector((state) => state.products);
  const wishlistItems = items.filter((item) => wishlist.includes(item.id));

  return (
    <div className="container fade-in">
      <h2 className="section-title">Wishlist</h2>
      <p className="section-subtitle">Save items to revisit later.</p>
      {wishlistItems.length === 0 ? (
        <div className="filter-panel">
          <p>Your wishlist is empty.</p>
        </div>
      ) : (
        <div className="product-grid">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
