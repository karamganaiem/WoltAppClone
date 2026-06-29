import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { RestaurantDetailsScreen } from '../../screens/RestaurantScreen';

export default function RestaurantPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // You can now use the 'id' to fetch specific data for this restaurant
  return <RestaurantDetailsScreen restaurantId={id} />;
}