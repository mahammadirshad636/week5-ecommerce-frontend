# Advanced E-commerce Frontend

A modern React 18 e-commerce frontend showcasing advanced CSS layouts, state management, routing, and performance optimizations.

## Project Overview
This project demonstrates advanced frontend development skills with a product catalog, interactive shopping cart, simulated authentication, responsive layouts, and performance-minded code splitting.

## Features
- Product catalog with filtering and sorting
- Interactive shopping cart with real-time totals
- User authentication simulation with protected checkout
- Product search with autocomplete suggestions
- Wishlist and product comparison
- Responsive design with CSS Grid and Flexbox
- Lazy loading and route-based code splitting
- LocalStorage persistence

## Technologies
- React 18
- Redux Toolkit
- React Router
- Bootstrap 5
- Vite

## Setup Instructions
1. Install dependencies:
   `npm install`
2. Start the development server:
   `npm run dev`
3. Build for production:
   `npm run build`
4. Preview production build:
   `npm run preview`

## Code Structure
- `src/components/` reusable UI pieces
- `src/pages/` route-level views
- `src/store/` Redux slices and store
- `src/services/` mock API
- `src/utils/` helpers (debounce, validation, storage)

## Component Architecture
Data flows from Redux store -> components. Actions are dispatched from UI components to update cart, filters, and user data.

## Performance Optimizations
- Route-based code splitting with `React.lazy`
- Lazy-loaded images using `loading="lazy"`
- Service worker for basic offline caching

## Testing Evidence
Manual validation included:
- Add/remove items updates totals
- Filtering + sorting changes catalog results
- Protected checkout redirects to sign-in
- Autocomplete navigation to product detail

## Screenshots
Add screenshots of Home, Catalog, Cart, Checkout, and Wishlist pages here.
