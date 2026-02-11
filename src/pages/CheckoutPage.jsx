import React from 'react';
import Checkout from '../components/Checkout/Checkout.jsx';

const CheckoutPage = () => {
  return (
    <div className="container fade-in">
      <h2 className="section-title">Secure Checkout</h2>
      <p className="section-subtitle">Complete your purchase in a few steps.</p>
      <Checkout />
    </div>
  );
};

export default CheckoutPage;
