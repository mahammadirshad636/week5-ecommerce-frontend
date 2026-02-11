import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCompare } from '../store/productSlice.js';
import { formatCurrency } from '../utils/formatCurrency.js';

const ComparePage = () => {
  const dispatch = useDispatch();
  const { items, compare } = useSelector((state) => state.products);
  const compareItems = items.filter((item) => compare.includes(item.id));

  return (
    <div className="container fade-in">
      <h2 className="section-title">Compare Products</h2>
      <p className="section-subtitle">Select up to three products to compare.</p>
      {compareItems.length === 0 ? (
        <div className="filter-panel">
          <p>No products selected for comparison.</p>
        </div>
      ) : (
        <div className="filter-panel">
          <div className="d-grid" style={{ gap: '16px' }}>
            {compareItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div>
                  <h4>{item.name}</h4>
                  <p className="section-subtitle">{item.category}</p>
                  <p>{formatCurrency(item.price)}</p>
                  <p>Rating: {item.rating}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-outline-light" onClick={() => dispatch(clearCompare())}>
            Clear Comparison
          </button>
        </div>
      )}
    </div>
  );
};

export default ComparePage;
