import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { login } from '../store/userSlice.js';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login({ name: name || 'Arcade Fan', email }));
    const redirectTo = location.state?.from || '/';
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="container fade-in">
      <div className="filter-panel" style={{ maxWidth: 460 }}>
        <h2 className="section-title">Sign In</h2>
        <p className="section-subtitle">Sign in to access your account and saved preferences.</p>
        <form className="d-grid gap-3" onSubmit={handleSubmit}>
          <input
            className="input-dark"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            className="input-dark"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
