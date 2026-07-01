import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { productStyles as styles } from '../../styles/product.styles';
import { resolveImageUrl } from '../../utils/image';

export default function ProductCard({ item, onEdit, onDelete }) {
  const id = item._id || item.id;
  return (
    <View style={styles.productItemCard}>
      <Image
        source={{ uri: resolveImageUrl(item.imageUrl, 'https://placehold.co/200x200') }}
        style={styles.productSquareThumbnail}
      />
      <View style={styles.productDetailsBox}>
        <Text style={styles.productTitleText} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productPriceText}>₪{item.price}</Text>
        {!!item.category && <Text style={styles.productCategoryChip}>{item.category}</Text>}
        <View style={styles.productActions}>
          <TouchableOpacity style={styles.productActionBtn} onPress={() => onEdit(item)}>
            <Text style={styles.productActionBtnText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.productDeleteBtn} onPress={() => onDelete(id)}>
            <Text style={styles.productDeleteBtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
