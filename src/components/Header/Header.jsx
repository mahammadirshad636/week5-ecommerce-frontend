import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/userSlice.js';
import { fetchProducts } from '../../services/api.js';
import { setProducts, setStatus } from '../../store/productSlice.js';
import SearchBar from './SearchBar.jsx';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const { isAuthenticated, profile } = useSelector((state) => state.user);
  const status = useSelector((state) => state.products.status);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(setStatus('loading'));
      fetchProducts().then((data) => dispatch(setProducts(data)));
    }
  }, [dispatch, status]);

  const handleAuth = () => {
    if (isAuthenticated) {
      dispatch(logout());
    } else {
      navigate('/login');
    }
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/">
          Arcade<span>Market</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/products">Catalog</NavLink>
          <NavLink to="/wishlist">Wishlist</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/cart">
            Cart
            <span className="badge-pill">{cartCount}</span>
          </NavLink>
        </nav>
        <div className="header-actions">
          <SearchBar />
          <button className="btn btn-sm btn-outline-light" onClick={handleAuth}>
            {isAuthenticated ? `Logout ${profile.name}` : 'Sign In'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
