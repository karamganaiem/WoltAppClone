import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { workspaceStyles as styles } from '../../styles/workspace.styles';

export default function CategorySelector({ categories, selected, onSelect }) {
  return (
    <View style={styles.categoryContainer}>
      {categories.map(cat => {
        const isSelected = selected === cat;
        return (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryBadge, isSelected ? styles.categoryBadgeSelected : styles.categoryBadgeUnselected]}
            onPress={() => onSelect(cat)}
          >
            <Text style={[styles.categoryText, isSelected ? styles.categoryTextSelected : styles.categoryTextUnselected]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
