import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { accountStyles as styles } from '../styles/account.styles';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AccountScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const hostIp = process.env.EXPO_PUBLIC_BACKEND_IP;
  const BACKEND_URL = `http://${hostIp}:3000`;

  // Synchronize state with incoming routing data parameters or storage memory fallback
  useEffect(() => {
    if (params.user) {
      try {
        setUser(JSON.parse(params.user));
      } catch (error) {
        console.error("Failed to parse navigation parameters user payload:", error);
      }
    } else {
      // Fallback: Pull directly from the active AsyncStorage session if missing from navigation context
      const fetchStoredSession = async () => {
        try {
          const sessionData = await AsyncStorage.getItem('user_session');
          if (sessionData) {
            setUser(JSON.parse(sessionData));
          }
        } catch (error) {
          console.error("Failed to read user session string from memory:", error);
        }
      };
      fetchStoredSession();
    }
  }, [params.user]);

  // Handle path rendering mapping for image uploads 
  const userImage = user?.profileImage 
    ? (user.profileImage.startsWith('http') ? user.profileImage : `${BACKEND_URL}/${user.profileImage}`)
    : null;

  const getInitials = (name) => {
    if (!name) return '?';
    return name.slice(0, 2).toUpperCase();
  };

  const handleSignOut = async () => {
    try {
      // Clean up session records safely 
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user_session');

      // Kick user back to authentication root entry screen
      router.replace('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        
        <View style={styles.avatarWrapper}>
          {userImage ? (
            <Image 
              source={{ uri: userImage }} 
              style={styles.avatarImage} 
              // Optional: Make sure this relative path asset file exists if used as a loader fallback
              defaultSource={require('../assets/fallback-avatar.png')} 
            />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarFallbackText}>{getInitials(user?.username)}</Text>
            </View>
          )}
          <Text style={styles.usernameTitle}>{user?.username || 'Loading Profile...'}</Text>
        </View>

        <View style={styles.infoGrid}>
          
          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Email Address</Text>
            <Text style={styles.infoValue}>{user?.email || 'Not Specified'}</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>{user?.phonenumber || 'Not Specified'}</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Registered Username</Text>
            <Text style={styles.infoValue}>{user?.username || 'Not Specified'}</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Account Role Privilege</Text>
            <Text style={[styles.infoValue, { textTransform: 'capitalize' }]}>
              {user?.role || 'Customer'}
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Geolocation Latitude</Text>
            <Text style={styles.infoValue}>
              {user?.latitude !== undefined && user?.latitude !== null ? String(user.latitude) : 'No Coordinates'}
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Geolocation Longitude</Text>
            <Text style={styles.infoValue}>
              {user?.longitude !== undefined && user?.longitude !== null ? String(user.longitude) : 'No Coordinates'}
            </Text>
          </View>

        </View>

        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}