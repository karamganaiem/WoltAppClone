import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { restaurantStyles as styles } from '../../styles/restaurant.styles';
import { resolveImageUrl } from '../../utils/image';

export default function RestaurantView({ restaurant, onEdit, onManageMenu, onDelete }) {
  return (
    <View>
      <Image source={{ uri: resolveImageUrl(restaurant.imageUrl) }} style={styles.bannerImage} />
      <View style={styles.cardPadding}>
        {!!restaurant.category && (
          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{restaurant.category}</Text>
          </View>
        )}
        <Text style={styles.restaurantName}>{restaurant.name}</Text>
        {!!restaurant.description && (
          <Text style={styles.restaurantDesc}>{restaurant.description}</Text>
        )}
        {(restaurant.latitude || restaurant.longitude) && (
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>
              📍 {restaurant.latitude || '—'}, {restaurant.longitude || '—'}
            </Text>
          </View>
        )}

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={onManageMenu}>
            <Text style={styles.actionButtonText}>Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dangerButton} onPress={onDelete}>
            <Text style={styles.dangerButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
