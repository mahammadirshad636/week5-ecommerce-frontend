import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchTerm } from '../../store/productSlice.js';
import { debounce } from '../../utils/debounce.js';

const SearchBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.items);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const updateSearch = useMemo(
    () =>
      debounce((value) => {
        dispatch(setSearchTerm(value));
      }, 250),
    [dispatch]
  );

  const suggestions = products
    .filter((item) => item.name.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 5);

  const handleChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    updateSearch(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSelect = (item) => {
    setQuery('');
    dispatch(setSearchTerm(''));
    setShowSuggestions(false);
    navigate(`/products/${item.id}`);
  };

  return (
    <div className="search-autocomplete" onBlur={() => setShowSuggestions(false)}>
      <input
        className="input-dark"
        value={query}
        onChange={handleChange}
        onFocus={() => query && setShowSuggestions(true)}
        placeholder="Search gear, accessories, bundles..."
      />
      {showSuggestions && (
        <div className="suggestions">
          {suggestions.length === 0 ? (
            <button type="button" disabled>
              No matches
            </button>
          ) : (
            suggestions.map((item) => (
              <button type="button" key={item.id} onMouseDown={() => handleSelect(item)}>
                {item.name}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
