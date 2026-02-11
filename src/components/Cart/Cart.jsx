import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../store/cartSlice.js';
import QuantityControl from '../common/QuantityControl.jsx';
import { formatCurrency } from '../../utils/formatCurrency.js';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, shipping, taxRate } = useSelector((state) => state.cart);

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax + shipping;

  return (
    <div className="cart-grid">
      <div className="d-grid gap-3">
        {items.length === 0 ? (
          <div className="filter-panel">
            <h3>Your cart is empty.</h3>
            <p className="section-subtitle">Add something from the catalog to get started.</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} loading="lazy" />
              <div>
                <h4>{item.name}</h4>
                <p className="section-subtitle">{formatCurrency(item.price)}</p>
              </div>
              <QuantityControl
                quantity={item.quantity}
                onDecrease={() =>
                  item.quantity === 1
                    ? dispatch(removeFromCart(item.id))
                    : dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                }
                onIncrease={() =>
                  dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                }
              />
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>{formatCurrency(shipping)}</span>
        </div>
        <div className="summary-row">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default Cart;
