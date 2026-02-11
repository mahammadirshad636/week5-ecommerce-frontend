import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle',
  filters: {
    category: 'All',
    price: 'All',
    rating: 'All'
  },
  sortBy: 'popularity',
  searchTerm: '',
  wishlist: [],
  compare: []
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.status = 'ready';
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((item) => item !== id);
      } else {
        state.wishlist.push(id);
      }
    },
    toggleCompare: (state, action) => {
      const id = action.payload;
      if (state.compare.includes(id)) {
        state.compare = state.compare.filter((item) => item !== id);
      } else if (state.compare.length < 3) {
        state.compare.push(id);
      }
    },
    clearCompare: (state) => {
      state.compare = [];
    }
  }
});

export const {
  setProducts,
  setStatus,
  setFilters,
  setSortBy,
  setSearchTerm,
  toggleWishlist,
  toggleCompare,
  clearCompare
} = productSlice.actions;

export default productSlice.reducer;
