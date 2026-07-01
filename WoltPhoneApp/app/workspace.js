import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RestaurantDetailsCard from '../components/RestaurantDetailsCard';
import ProductManagementSection from '../components/ProductManagementSection';
import { workspaceStyles as styles } from '../styles/workspace.styles';
import { API_URL } from '../config/api';

export default function WorkspaceScreen() {
  const [user, setUser] = useState({});
  const [restaurant, setRestaurant] = useState(null);
  const [activeTab, setActiveTab] = useState('restaurant');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [ownedId, setOwnedId] = useState(null);

  const isOwner = user.role === 'restaurantOwner'
    || user.role === 'restaurantadmin'
    || user.isAdmin
    || !!user.ownedRestaurantId;

  const showMsg = useCallback((text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3500);
  }, []);

  const fetchRestaurant = useCallback(async (id) => {
    if (!id) { setLoading(false); return; }
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await fetch(`${API_URL}/restaurants/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setRestaurant(await res.json());
      } else if (res.status === 401) {
        showMsg('Session expired.', 'error');
        await AsyncStorage.multiRemove(['token', 'user_session']);
      } else {
        const session = await AsyncStorage.getItem('user_session');
        const parsed = session ? JSON.parse(session) : {};
        if (parsed.username) await AsyncStorage.removeItem(`owned_restaurant_id_${parsed.username}`);
        await AsyncStorage.removeItem('owned_restaurant_id');
        setOwnedId(null);
        setRestaurant(null);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, [showMsg]);

  useEffect(() => {
    const init = async () => {
      const session = await AsyncStorage.getItem('user_session');
      const parsedUser = session ? JSON.parse(session) : {};
      setUser(parsedUser);

      const owner = parsedUser.role === 'restaurantOwner'
        || parsedUser.role === 'restaurantadmin'
        || parsedUser.isAdmin
        || !!parsedUser.ownedRestaurantId;

      if (!owner) { setLoading(false); return; }

      const cachedId = await AsyncStorage.getItem(`owned_restaurant_id_${parsedUser.username}`)
        || await AsyncStorage.getItem('owned_restaurant_id');

      if (cachedId) {
        setOwnedId(cachedId);
        await fetchRestaurant(cachedId);
      } else {
        setLoading(false);
      }
    };
    init();
  }, [fetchRestaurant]);

  const handleRestaurantCreated = async (id) => {
    setOwnedId(id);
    setActiveTab('restaurant');
    setLoading(true);
    await fetchRestaurant(id);
  };

  const handleRestaurantDeleted = () => {
    setOwnedId(null);
    setRestaurant(null);
    setActiveTab('restaurant');
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#009de0" />
        <Text style={styles.loadingHint}>Loading workspace…</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>Workspace</Text>
        <Text style={styles.screenSubtitle}>Manage your restaurant and menu</Text>
      </View>

      {message && (
        <View style={[
          styles.messageBox,
          message.type === 'error' ? styles.messageError : styles.messageSuccess,
        ]}>
          <Text style={styles.messageText}>{message.text}</Text>
        </View>
      )}

      {isOwner && !restaurant ? (
        <RestaurantDetailsCard
          user={user}
          restaurant={null}
          onCreated={handleRestaurantCreated}
          showMsg={showMsg}
        />
      ) : (
        <View>
          {isOwner && restaurant && (
            <View style={styles.tabsContainer}>
              <TouchableOpacity
                style={[styles.tab, activeTab === 'restaurant' && styles.activeTab]}
                onPress={() => setActiveTab('restaurant')}
              >
                <Text style={[styles.tabText, activeTab === 'restaurant' && styles.activeTabText]}>
                  My Restaurant
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, activeTab === 'products' && styles.activeTab]}
                onPress={() => setActiveTab('products')}
              >
                <Text style={[styles.tabText, activeTab === 'products' && styles.activeTabText]}>
                  Products
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {restaurant ? (
            activeTab === 'restaurant' ? (
              <RestaurantDetailsCard
                user={user}
                restaurant={restaurant}
                onCreated={handleRestaurantCreated}
                onDeleted={handleRestaurantDeleted}
                onSwitchTab={setActiveTab}
                showMsg={showMsg}
              />
            ) : (
              <ProductManagementSection restaurantId={ownedId} showMsg={showMsg} />
            )
          ) : (
            isOwner && (
              <Text style={styles.emptyHint}>Loading your restaurant details…</Text>
            )
          )}
        </View>
      )}
    </ScrollView>
  );
}
