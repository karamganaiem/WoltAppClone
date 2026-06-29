import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { profileStyles as styles } from '../../styles/profile.styles';


import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const router = useRouter();

  // Grab the active token and current user data passed to this screen from memory
  const { token, user: userParam } = useLocalSearchParams();

  // Safely parse user data if it's already a JSON string, or replace with mock data for testing
  const currentUser = userParam 
    ? JSON.parse(userParam) 
    : {
        username: "Mariam Amer",
        email: "mariam@example.com",
        phonenumber: "050-1234567",
        role: "owner",
        latitude: 32.0853,
        longitude: 34.7818,
        profileImage: null // Or a valid server path
      };

  // Helper logic to grab initials dynamically for the avatar badge
  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleNavigateToAccount = () => {
    router.push({
      pathname: '/account',
      params: {
        token: token,
        user: JSON.stringify(currentUser) // Serialize the object so it passes through routing safely
      }
    });
  };

  const handleNavigateToWorkspace = () => {
    router.push({
      pathname: '/workspace',
      params: { token: token } // Make sure workspace also gets the memory token!
    });
  };

  const handleLogout = async () => {
  try {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user_session');

    router.replace('/login');
  } catch (error) {
    console.error('Logout failed:', error);
  }
};

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* 1. TOP HEADER DISMISS BUTTON */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.dismissCircle} onPress={() => router.back()}>
          <Text style={styles.dismissArrow}>∨</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.welcomeGreeting}>Hi {currentUser?.username?.split(' ')[0].toUpperCase()}!</Text>

      {/* 2. ACCOUNT BANNER CARD - Tapping navigates to Account/Info screen */}
      <TouchableOpacity 
        style={styles.accountCard} 
        activeOpacity={0.7}
        onPress={handleNavigateToAccount}
      >
        <View style={styles.cardLeftGroup}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{getInitials(currentUser?.username)}</Text>
          </View>
          <View style={styles.userInfoTextGroup}>
            <Text style={styles.profileName}>{currentUser?.username || "Mariam Amer"}</Text>
            <Text style={styles.orderCountSub}>50+ orders</Text>
          </View>
        </View>
        <Text style={styles.chevronRight}>›</Text>
      </TouchableOpacity>

      {/* 3. ACTION MENU ITEMS */}
      <View style={styles.menuList}>
        
        {/* Order History Row */}
        <TouchableOpacity 
          style={styles.menuItemRow} 
          activeOpacity={0.7}
          onPress={() => router.navigate('/orders')}
        >
          <Text style={styles.menuItemText}>Order History</Text>
          <Text style={styles.chevronRightItem}>›</Text>
        </TouchableOpacity>

        {/* Management Workspace Row */}
        <TouchableOpacity 
          style={styles.menuItemRow} 
          activeOpacity={0.7}
          onPress={handleNavigateToWorkspace}
        >
          <Text style={styles.menuItemText}>Management Workspace</Text>
          <Text style={styles.chevronRightItem}>›</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        activeOpacity={0.7}
        onPress={handleLogout}
      >
  <Text style={styles.logoutText}>Log out</Text>
</TouchableOpacity>

    </ScrollView>
  );
}