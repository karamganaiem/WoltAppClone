import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { COLORS } from '../../styles/Themes';
import { tabStyles as styles } from '../../styles/_layout.styles';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: styles.tabBarStyle,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discovery',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.unicodeIcon, { color }]}>🧭</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="restaurants"
        options={{
          title: 'Restaurants',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.unicodeIcon, { color }]}>🍴</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.unicodeIcon, { color }]}>🔍</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.unicodeIcon, { color }]}>👤</Text>
          ),
        }}
      />
    </Tabs>
  );
}