import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from '../styles/ProductCard.styles';
import { useCart } from '../context/CartContext';

export const ProductCard = ({
  id,
  name, 
  description, 
  price, 
  imageUrl, 
  onPress 
}) => {
  const { addToCart } = useCart();
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description} numberOfLines={2}>{description}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₪{price.toFixed(2)}</Text>
          <TouchableOpacity
              style={styles.addButton}
              onPress={() =>
                addToCart({
                  id,
                  name,
                  description,
                  price,
                  imageUrl,
                })
              }
            >
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};