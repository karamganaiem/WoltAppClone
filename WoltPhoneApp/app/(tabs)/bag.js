import React from 'react';
import { View, Text } from 'react-native';
import { globalStyles as styles } from '../../styles/_layout.styles';

export default function BagScreen() {
  return (
    <View style={styles.centerFallback}>
      <Text style={styles.fallbackText}>BAG</Text>
    </View>
  );
}