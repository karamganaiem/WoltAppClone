// components/Header.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { iconStyles as styles } from '../styles/header.styles';

export function ChevronDown() {
  return <View style={styles.chevron} />;
}

export default function Header() {
  const router = useRouter();

  return (
    <View style={styles.headerContainer}>
      {/* Left Side Profile Button -> Navigates to profile screen */}
      <TouchableOpacity 
        style={styles.leftProfileButton} 
        activeOpacity={0.7}
        onPress={() => router.navigate('/profile')}
      >
        <Text style={{ fontSize: 18 }}>👤</Text>
      </TouchableOpacity>

      {/* Center Address Dropdown Menu -> Goes back home */}
      <TouchableOpacity 
        style={styles.centerSection} 
        activeOpacity={0.7}
        onPress={() => router.navigate('/')}
      >
        <Text style={styles.locationText}>Al-Muhajirun Street 9</Text>
        <ChevronDown />
      </TouchableOpacity>

      {/* Right Invisible Balance Spacer to keep text perfectly centered */}
      <View style={styles.rightHeaderSpacer} />
    </View>
  );
}