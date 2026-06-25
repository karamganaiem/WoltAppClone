import React from 'react';
import { View, Text } from 'react-native';
import { globalStyles as styles } from '../../styles/discovery.styles';

export default function ProfileScreen() {
  return (
    <View style={styles.centerFallback}>
      <Text style={styles.fallbackText}>Profile Screen</Text>
    </View>
  );
}