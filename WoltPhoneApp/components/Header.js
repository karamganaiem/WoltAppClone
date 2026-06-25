import React from 'react';
import { View } from 'react-native';
import { iconStyles as styles } from '../styles/header.styles';

export function LocationIcon() {
  return (
    <View style={styles.locationDotOuter}>
      <View style={styles.locationDotInner} />
    </View>
  );
}

export function ChevronDown() {
  return <View style={styles.chevron} />;
}

export function ShoppingBag() {
  return (
    <View style={styles.bagContainer}>
      <View style={styles.bagHandle} />
      <View style={styles.bagBody} />
    </View>
  );
}