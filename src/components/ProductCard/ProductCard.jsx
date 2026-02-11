import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice.js';
import { toggleWishlist, toggleCompare } from '../../store/productSlice.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.products.wishlist);
  const compare = useSelector((state) => state.products.compare);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compare.includes(product.id);

  return (
    <div className="product-card stagger">
      <span className="tag">{product.tag}</span>
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div>
        <h3>{product.name}</h3>
        <p className="section-subtitle">{product.category}</p>
        <p className="price">{formatCurrency(product.price)}</p>
        <p className="section-subtitle">Rating: {product.rating} / 5</p>
      </div>
      <div className="product-actions">
        <button className="btn btn-sm btn-primary" onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
        <button
          className={`btn btn-sm ${isWishlisted ? 'btn-warning' : 'btn-outline-light'}`}
          onClick={() => dispatch(toggleWishlist(product.id))}
        >
          {isWishlisted ? 'Wishlisted' : 'Wishlist'}
        </button>
        <button
          className={`btn btn-sm ${isCompared ? 'btn-info' : 'btn-outline-light'}`}
          onClick={() => dispatch(toggleCompare(product.id))}
        >
          {isCompared ? 'Compared' : 'Compare'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
