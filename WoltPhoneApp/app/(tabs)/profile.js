import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { profileStyles as styles } from '../../styles/profile.styles';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* 1. TOP HEADER DISMISS BUTTON */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.dismissCircle} onPress={() => router.back()}>
          <Text style={styles.dismissArrow}>∨</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.welcomeGreeting}>Hi khaled!</Text>

      {/* 2. ACCOUNT BANNER CARD - Tapping navigates to Account/Info screen */}
      <TouchableOpacity 
        style={styles.accountCard} 
        activeOpacity={0.7}
        onPress={() => router.navigate('/account')}
      >
        <View style={styles.cardLeftGroup}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>KS</Text>
          </View>
          <View style={styles.userInfoTextGroup}>
            <Text style={styles.profileName}>khaled sabri</Text>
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
          onPress={() => router.navigate('/workspace')}
        >
          <Text style={styles.menuItemText}>Management Workspace</Text>
          <Text style={styles.chevronRightItem}>›</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}