import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api.js';
import { addToCart } from '../store/cartSlice.js';
import { toggleWishlist, toggleCompare } from '../store/productSlice.js';
import { formatCurrency } from '../utils/formatCurrency.js';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const wishlist = useSelector((state) => state.products.wishlist);
  const compare = useSelector((state) => state.products.compare);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const localProduct = products.find((item) => item.id === id);
    if (localProduct) {
      setProduct(localProduct);
    } else {
      fetchProductById(id).then(setProduct).catch(() => setProduct(null));
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="container fade-in">
        <div className="filter-panel">
          <h3>Product not found.</h3>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compare.includes(product.id);

  return (
    <div className="container fade-in">
      <div className="hero">
        <div className="hero-card">
          <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: 16 }} />
        </div>
        <div className="hero-card">
          <h2 className="section-title">{product.name}</h2>
          <p className="section-subtitle">{product.description}</p>
          <h3 className="price">{formatCurrency(product.price)}</h3>
          <p className="section-subtitle">Rating: {product.rating} / 5</p>
          <div className="product-actions" style={{ marginTop: 16 }}>
            <button className="btn btn-primary" onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
            <button
              className={`btn ${isWishlisted ? 'btn-warning' : 'btn-outline-light'}`}
              onClick={() => dispatch(toggleWishlist(product.id))}
            >
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
            <button
              className={`btn ${isCompared ? 'btn-info' : 'btn-outline-light'}`}
              onClick={() => dispatch(toggleCompare(product.id))}
            >
              {isCompared ? 'Compared' : 'Compare'}
            </button>
          </div>
        </div>
      </div>
      <section style={{ marginTop: 32 }}>
        <div className="filter-panel">
          <h4>Key Features</h4>
          <ul>
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>
      <section style={{ marginTop: 24 }}>
        <div className="filter-panel">
          <h4>Reviews</h4>
          {product.reviews.map((review, index) => (
            <p key={index} className="section-subtitle">
              <strong>{review.user}:</strong> {review.comment}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
