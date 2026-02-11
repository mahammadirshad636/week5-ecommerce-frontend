import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../../store/cartSlice.js';
import { formatCurrency } from '../../utils/formatCurrency.js';
import { validateCheckout } from '../../utils/validators.js';

const Checkout = () => {
  const dispatch = useDispatch();
  const { items, shipping, taxRate } = useSelector((state) => state.cart);
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax + shipping;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateCheckout(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      dispatch(clearCart());
    }
  };

  return (
    <div className="checkout-grid">
      <form className="checkout-card" onSubmit={handleSubmit}>
        <h3>Checkout</h3>
        <p className="section-subtitle">Secure payment for your arcade kit.</p>
        <div className="d-grid gap-3">
          <input
            className="input-dark"
            name="fullName"
            placeholder="Full Name"
            value={values.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <small className="text-warning">{errors.fullName}</small>}
          <input
            className="input-dark"
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <small className="text-warning">{errors.email}</small>}
          <input
            className="input-dark"
            name="address"
            placeholder="Address"
            value={values.address}
            onChange={handleChange}
          />
          {errors.address && <small className="text-warning">{errors.address}</small>}
          <div className="d-grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <input
              className="input-dark"
              name="city"
              placeholder="City"
              value={values.city}
              onChange={handleChange}
            />
            <input
              className="input-dark"
              name="zip"
              placeholder="ZIP"
              value={values.zip}
              onChange={handleChange}
            />
          </div>
          {(errors.city || errors.zip) && (
            <small className="text-warning">City and ZIP are required.</small>
          )}
          <input
            className="input-dark"
            name="cardNumber"
            placeholder="Card Number"
            value={values.cardNumber}
            onChange={handleChange}
          />
          {errors.cardNumber && <small className="text-warning">{errors.cardNumber}</small>}
          <div className="d-grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <input
              className="input-dark"
              name="expiry"
              placeholder="MM/YY"
              value={values.expiry}
              onChange={handleChange}
            />
            <input
              className="input-dark"
              name="cvc"
              placeholder="CVC"
              value={values.cvc}
              onChange={handleChange}
            />
          </div>
          {(errors.expiry || errors.cvc) && (
            <small className="text-warning">Expiry and CVC are required.</small>
          )}
          <button className="btn btn-primary" type="submit">
            Place Order
          </button>
          {submitted && (
            <div className="alert alert-success">Order placed. Thanks for shopping!</div>
          )}
        </div>
      </form>
      <div className="checkout-card">
        <h4>Order Summary</h4>
        <div className="d-grid gap-2">
          {items.map((item) => (
            <div key={item.id} className="summary-row">
              <span>{item.name}</span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <hr />
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>{formatCurrency(shipping)}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
