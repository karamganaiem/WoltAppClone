import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { profileStyles as styles } from '../../styles/profile.styles';

export default function ProfileScreen() {
  const router = useRouter();
  
  const { token, user: userParam } = useLocalSearchParams();
  const [currentUser, setCurrentUser] = useState(null);

  const BACKEND_URL = `http://${process.env.EXPO_PUBLIC_BACKEND_IP}:3000`;
  useEffect(() => {
    if (userParam) {
      try {
        setCurrentUser(JSON.parse(userParam));
      } catch (error) {
        console.error("Failed to parse navigation user payload:", error);
      }
    } else {
      const loadUserSession = async () => {
        try {
          const sessionData = await AsyncStorage.getItem('user_session');
          if (sessionData) {
            setCurrentUser(JSON.parse(sessionData));
          }
        } catch (error) {
          console.error("Failed to load user session from storage:", error);
        }
      };
      loadUserSession();
    }
  }, [userParam]);

  // Handle path rendering for profile image
  const userImage = currentUser?.profileImage 
    ? (currentUser.profileImage.startsWith('http') ? currentUser.profileImage : `${BACKEND_URL}/${currentUser.profileImage}`)
    : null;

  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleNavigateToAccount = () => {
    router.push({
      pathname: '/account',
      params: {
        token: token,
        user: JSON.stringify(currentUser)
      }
    });
  };

  const handleNavigateToWorkspace = () => {
    router.push({
      pathname: '/workspace',
      params: { token: token } 
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* 1. TOP HEADER DISMISS BUTTON */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.dismissCircle} onPress={() => router.back()}>
          <Text style={styles.dismissArrow}>∨</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.welcomeGreeting}>
        Hi {currentUser?.username ? currentUser.username.split(' ')[0].toUpperCase() : 'USER'}!
      </Text>

      {/* 2. ACCOUNT BANNER CARD */}
      <TouchableOpacity 
        style={styles.accountCard} 
        activeOpacity={0.7}
        onPress={handleNavigateToAccount}
      >
        <View style={styles.cardLeftGroup}>
          {/* Profile Image with Initials Fallback */}
          <View style={styles.avatarCircle}>
            {userImage ? (
              <Image 
                source={{ uri: userImage }} 
                style={{ width: '100%', height: '100%', borderRadius: 999 }} 
              />
            ) : (
              <Text style={styles.avatarText}>{getInitials(currentUser?.username)}</Text>
            )}
          </View>
          
          <View style={styles.userInfoTextGroup}>
            <Text style={styles.profileName}>{currentUser?.username || "Loading..."}</Text>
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

        {/* Management Workspace Row - Conditional Rendering based on isAdmin */}
        {currentUser?.isAdmin && (
          <TouchableOpacity 
            style={styles.menuItemRow} 
            activeOpacity={0.7}
            onPress={handleNavigateToWorkspace}
          >
            <Text style={styles.menuItemText}>Management Workspace</Text>
            <Text style={styles.chevronRightItem}>›</Text>
          </TouchableOpacity>
        )}

      </View>

    </ScrollView>
  );
}