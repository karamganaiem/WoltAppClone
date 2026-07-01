import { BACKEND_URL } from '../config/api';

export const getRestaurantProducts = async (restaurantId) => {
  const response = await fetch(
    `${BACKEND_URL}/api/restaurants/${restaurantId}/products`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch restaurant products');
  }

  const products = await response.json();

  return products.map((product) => ({
    ...product,
    id: product._id || product.id,
    imageUrl: product.imageUrl
      ? `${BACKEND_URL}/${product.imageUrl.replace(/\\/g, '/')}`
      : 'https://picsum.photos/200',
  }));
};