import React from 'react';
import { Stack, usePathname } from 'expo-router'; // 1. Import usePathname
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  const pathname = usePathname(); // 2. Get the current route
  
  // Define routes where you want to hide the header
  const hideHeaderRoutes = ['/login', '/register'];
  const showHeader = !hideHeaderRoutes.includes(pathname);

  return (
    <CartProvider>
      <SafeAreaProvider>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: '#ffffff' }}
          edges={['top', 'left', 'right']}
        >
          <Header />

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
          </Stack>
        </SafeAreaView>
      </SafeAreaProvider>
    </CartProvider>
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} edges={['top', 'left', 'right']}>
        
        {/* 3. Render header conditionally based on path */}
        {showHeader && <Header />}

        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="(tabs)" />
        </Stack>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}