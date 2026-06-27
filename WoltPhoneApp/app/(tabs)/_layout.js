import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { Text, View, TouchableOpacity } from 'react-native';
import { tabStyles as styles } from '../../styles/_layout.styles';

export default function TabsLayout() {
  const router = useRouter();

  return (
    <Tabs
      tabBar={({ state }) => {
        // Find the current active route name to handle active states if needed
        const currentRoute = state.routes[state.index].name;

        return (
          <View style={styles.floatingTabBarContainer}>
            {/* 1. FLOATING SEARCH PILL */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.navigate('/search')}
              style={[
                styles.floatingSearchPill,
                currentRoute === 'search' && { backgroundColor: '#009de0' } // Accent color when active
              ]}
            >
              <Text style={styles.searchIconText}>🔍</Text>
              <Text style={styles.floatingSearchText}>Search</Text>
            </TouchableOpacity>

            {/* 2. FLOATING BAG CIRCLE */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.navigate('/bag')}
              style={[
                styles.floatingBagCircle,
                currentRoute === 'bag' && { backgroundColor: '#009de0' }
              ]}
            >
              <Text style={styles.bagIconText}>🛍️</Text>
            </TouchableOpacity>
          </View>
        );
      }}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="bag" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}