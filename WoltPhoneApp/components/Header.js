import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { iconStyles as styles } from '../styles/header.styles';

export function ChevronDown() {
  return <View style={styles.chevron} />;
}

export default function Header() {
  const router = useRouter();
  const [locationDisplay, setLocationDisplay] = useState('Loading location...');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // useFocusEffect ensures the header updates instantly whenever the screen changes focus
  useFocusEffect(
    useCallback(() => {
      const loadUserLocation = async () => {
        try {
          const sessionData = await AsyncStorage.getItem('user_session');
          if (sessionData) {
            const currentUser = JSON.parse(sessionData);
            setIsLoggedIn(true);

            // If the user has valid geolocation coordinates, display them cleanly
            if (currentUser?.latitude !== null && currentUser?.longitude !== null && 
                currentUser?.latitude !== undefined && currentUser?.longitude !== undefined) {
              
              // Format coordinates nicely (e.g., "Lat: 32.085, Lon: 34.781")
              const lat = Number(currentUser.latitude).toFixed(3);
              const lon = Number(currentUser.longitude).toFixed(3);
              setLocationDisplay(`📍 ${lat}°, ${lon}°`);
            } else {
              // Fallback if they registered without choosing coordinates
              setLocationDisplay('Al-Muhajirun Street 9');
            }
          } else {
            // If there's no session in storage, they are logged out
            setIsLoggedIn(false);
            setLocationDisplay('Welcome to WoltApp');
          }
        } catch (error) {
          console.error("Failed to read location from session storage:", error);
          setLocationDisplay('Al-Muhajirun Street 9');
        }
      };

      loadUserLocation();
    }, [])
  );

  return (
    <View style={styles.headerContainer}>
      {/* Left Side Profile Button -> Navigates to profile if logged in */}
      <TouchableOpacity 
        style={styles.leftProfileButton} 
        activeOpacity={0.7}
        onPress={() => router.navigate(isLoggedIn ? '/profile' : '/login')}
      >
        <Text style={{ fontSize: 18 }}>👤</Text>
      </TouchableOpacity>

      {/* Center Address Dropdown Menu -> Goes back home layout */}
      <TouchableOpacity 
        style={styles.centerSection} 
        activeOpacity={0.7}
        onPress={() => router.navigate(isLoggedIn ? '/(tabs)' : '/login')}
      >
        <Text style={styles.locationText}>{locationDisplay}</Text>
        {isLoggedIn && <ChevronDown />}
      </TouchableOpacity>

      {/* Right Invisible Balance Spacer to keep text perfectly centered */}
      <View style={styles.rightHeaderSpacer} />
    </View>
  );
}