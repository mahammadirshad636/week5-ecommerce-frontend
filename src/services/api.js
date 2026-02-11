import { products } from '../data/products.js';

export const fetchProducts = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(products), 350);
  });

export const fetchProductById = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((item) => item.id === id);
      if (product) resolve(product);
      else reject(new Error('Product not found'));
    }, 250);
  });
