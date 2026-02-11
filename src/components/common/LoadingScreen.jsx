import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="container fade-in" style={{ padding: '48px 0' }}>
      <div className="filter-panel">
        <h3>Loading experience...</h3>
        <p className="section-subtitle">We are syncing the catalog and your cart.</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
