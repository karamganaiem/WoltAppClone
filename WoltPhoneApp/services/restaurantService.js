import AsyncStorage from '@react-native-async-storage/async-storage';

import { BACKEND_URL } from '../config/api';

export const getRestaurants = async () => {
    const token = await AsyncStorage.getItem('token');

    const response = await fetch(`${BACKEND_URL}/api/restaurants`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
    });

  if (!response.ok) {
    throw new Error('Failed to fetch restaurants');
  }

  const restaurants = await response.json();

  return restaurants.map((restaurant) => ({
    ...restaurant,
    id: restaurant._id || restaurant.id,
    image: restaurant.imageUrl
      ? `${BACKEND_URL}/${restaurant.imageUrl.replace(/\\/g, '/')}`
      : 'https://picsum.photos/400/300',
  }));
};

export const getRestaurantById = async (restaurantId) => {
  const response = await fetch(
    `${BACKEND_URL}/api/restaurants/${restaurantId}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch restaurant');
  }

  const restaurant = await response.json();

  return {
    ...restaurant,
    id: restaurant._id || restaurant.id,
    image: restaurant.imageUrl
      ? `${BACKEND_URL}/${restaurant.imageUrl.replace(/\\/g, '/')}`
      : 'https://picsum.photos/800/400',
  };
};