import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Cart from '../components/Cart/Cart.jsx';

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);

  return (
    <div className="container fade-in">
      <h2 className="section-title">Shopping Cart</h2>
      <p className="section-subtitle">Review your selections and checkout when ready.</p>
      <Cart />
      {items.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <Link className="btn btn-success" to="/checkout">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPage;
