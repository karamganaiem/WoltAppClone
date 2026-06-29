import React from 'react';
import { FlatList, View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/CategorySlider.styles';

export const CategorySlider = ({ categories, onSelectCategory, selectedCategoryId }) => {
  return (
    <FlatList
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const isSelected = item.id === selectedCategoryId;
        return (
          <TouchableOpacity 
            style={styles.categoryItem} 
            onPress={() => onSelectCategory(item.id)}
          >
            <View style={[styles.iconContainer, isSelected && styles.iconContainerSelected]}>
              <Text style={styles.iconText}>{item.icon}</Text>
            </View>
            <Text style={[styles.title, isSelected && styles.titleSelected]} numberOfLines={1}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
};