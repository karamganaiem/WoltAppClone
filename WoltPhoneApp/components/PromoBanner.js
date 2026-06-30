import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from '../styles/HomeScreen.styles';

export const PromoBanner = ({ source, title, subtitle }) => (
// Ensure this order in PromoBanner.js
<View style={styles.bannerContainer}>
  <Image source={source} style={styles.bannerImage} /> 
  {/* The overlay MUST come after the Image to appear on top */}
  <View style={styles.bannerTextOverlay}>
    <Text style={styles.bannerTitle}>{title}</Text>
    <Text style={styles.bannerSubtitle}>{subtitle}</Text>
  </View>
</View>
);