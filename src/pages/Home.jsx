import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api.js';
import { setProducts, setStatus } from '../store/productSlice.js';
import ProductCard from '../components/ProductCard/ProductCard.jsx';

const Home = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(setStatus('loading'));
      fetchProducts().then((data) => dispatch(setProducts(data)));
    }
  }, [dispatch, status]);

  const featured = [...items].sort((a, b) => b.popularity - a.popularity).slice(0, 4);

  return (
    <div className="container fade-in">
      <section className="hero">
        <div className="hero-card">
          <h1>Build your ultimate arcade-ready setup.</h1>
          <p>
            Curated tech drops, gaming essentials, and creator gear with bold visuals and smart
            recommendations.
          </p>
          <div className="hero-cta">
            <Link className="btn-primary-custom" to="/products">
              Explore Catalog
            </Link>
            <Link className="btn-outline-custom" to="/wishlist">
              View Wishlist
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <h2 className="section-title">Weekly Drops</h2>
          <p className="section-subtitle">
            12 new items, 3 limited bundles, and a lineup built for late-night sessions.
          </p>
          <div className="filter-grid" style={{ marginTop: '16px' }}>
            <div className="filter-panel">
              <h4>Creator Tools</h4>
              <p className="section-subtitle">Stabilizers, mics, and mobile rigs.</p>
            </div>
            <div className="filter-panel">
              <h4>Audio</h4>
              <p className="section-subtitle">Noise cancellation and punchy bass.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '48px' }}>
        <h2 className="section-title">Featured Gear</h2>
        <p className="section-subtitle">
          Hand-picked essentials chosen by our community of creators and gamers.
        </p>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
