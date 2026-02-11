import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../services/api.js';
import {
  setProducts,
  setStatus,
  setFilters,
  setSortBy,
  setSearchTerm
} from '../store/productSlice.js';
import ProductCard from '../components/ProductCard/ProductCard.jsx';

const ProductList = () => {
  const dispatch = useDispatch();
  const { items, status, filters, sortBy, searchTerm } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(setStatus('loading'));
      fetchProducts().then((data) => dispatch(setProducts(data)));
    }
  }, [dispatch, status]);

  const categories = useMemo(
    () => ['All', ...new Set(items.map((item) => item.category))],
    [items]
  );

  const filtered = useMemo(() => {
    let list = [...items];

    if (filters.category !== 'All') {
      list = list.filter((item) => item.category === filters.category);
    }
    if (filters.price !== 'All') {
      const [min, max] = filters.price.split('-').map(Number);
      list = list.filter((item) => item.price >= min && item.price <= max);
    }
    if (filters.rating !== 'All') {
      const minRating = Number(filters.rating);
      list = list.filter((item) => item.rating >= minRating);
    }
    if (searchTerm.trim()) {
      list = list.filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [items, filters, sortBy, searchTerm]);

  return (
    <div className="container fade-in">
      <h2 className="section-title">Product Catalog</h2>
      <p className="section-subtitle">
        Filter, sort, and explore. Add items to cart with instant updates.
      </p>

      <div className="filter-panel" style={{ marginTop: '20px' }}>
        <div className="filter-grid">
          <div>
            <label>Category</label>
            <select
              className="select-dark"
              value={filters.category}
              onChange={(event) => dispatch(setFilters({ category: event.target.value }))}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Price Range</label>
            <select
              className="select-dark"
              value={filters.price}
              onChange={(event) => dispatch(setFilters({ price: event.target.value }))}
            >
              <option value="All">All</option>
              <option value="0-50">₹0 - ₹50</option>
              <option value="50-100">₹50 - ₹100</option>
              <option value="100-200">₹100 - ₹200</option>
              <option value="200-500">₹200 - ₹500</option>
            </select>
          </div>
          <div>
            <label>Rating</label>
            <select
              className="select-dark"
              value={filters.rating}
              onChange={(event) => dispatch(setFilters({ rating: event.target.value }))}
            >
              <option value="All">All</option>
              <option value="4.5">4.5+</option>
              <option value="4.0">4.0+</option>
              <option value="3.5">3.5+</option>
            </select>
          </div>
          <div>
            <label>Sort By</label>
            <select
              className="select-dark"
              value={sortBy}
              onChange={(event) => dispatch(setSortBy(event.target.value))}
            >
              <option value="popularity">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
          <div>
            <label>Quick Search</label>
            <input
              className="input-dark"
              value={searchTerm}
              onChange={(event) => dispatch(setSearchTerm(event.target.value))}
              placeholder="Search products"
            />
          </div>
        </div>
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
