import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from '../styles/RestaurantCard.styles';

interface RestaurantCardProps {
  name: string;
  description: string;
  category: string;
  image: string;
  distance: number;
  onPress?: () => void;
}

// Map category strings to specific hex colors
const getCategoryColor = (category: string) => {
  const colors: { [key: string]: string } = {
    'Burgers': '#ef4444',   // Red
    'Pizza': '#f97316',     // Orange
    'Sushi': '#3b82f6',     // Blue
    'Asian': '#ec4899',     // Pink
    'Mexican': '#10b981',   // Emerald
    'Desserts': '#8b5cf6',  // Violet
    'Breakfast': '#eab308', // Yellow
    'Vegan': '#22c55e',     // Green
    'Italian': '#dc2626',   // Crimson
  };
  return colors[category] || '#6b7280'; // Default gray if category isn't in the list
};

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  name,
  description,
  category,
  image,
  distance,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>{description}</Text>
        
        {/* Dynamic Category Color Applied Here */}
        <View style={styles.metaRow}>
          <Text style={[styles.categoryText, { color: getCategoryColor(category) }]}>
            {category}
          </Text>
          <Text style={styles.distanceText}> • {distance} km</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};