import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router'; 
import RestaurantDetailsCard from '../components/RestaurantDetailsCard';
import ProductManagementSection from '../components/ProductManagementSection';
import { workspaceStyles as styles } from '../styles/workspace.styles';

const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];
const API_BASE = 'http://10.0.2.2:3000/api'; // Android Emulator alias for localhost

export default function WorkspaceScreen() {
  const router = useRouter();
  
  // Extract token from in-memory navigation parameters to comply with storage bans
  const { token } = useLocalSearchParams(); 

  const [activeTab, setActiveTab] = useState('restaurant');
  const [restaurant, setRestaurant] = useState(null);
  const [products, setProducts] = useState([]);
  const [isEditingRest, setIsEditingRest] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form States for creating a new restaurant
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const fetchWorkspaceData = useCallback(async () => {
    try {
      setLoading(true);

      if (!token) {
        Alert.alert("Authentication Error", "Session token is missing. Please log in again.");
        return;
      }

      const headers = { 'Authorization': `Bearer ${token}` };

      // 1. Fetch Restaurant details from specialized endpoint
      const restRes = await fetch(`${API_BASE}/restaurants/mine`, { headers });
      if (restRes.ok) {
        const restData = await restRes.json();
        setRestaurant(restData);

        // 2. Fetch catalog products if restaurant exists mapping safely to its active id
        const targetId = restData?.id || restData?._id;
        if (targetId) {
          const prodRes = await fetch(`${API_BASE}/restaurants/${targetId}/products`, { headers });
          if (prodRes.ok) setProducts(await prodRes.json());
        }
      }
    } catch (err) {
      console.error('Error fetching workspace assets:', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchWorkspaceData();
  }, [fetchWorkspaceData]);

  const handleCreateRestaurant = async () => {
    if (!newName || !newDesc || !newCategory) {
      Alert.alert('Error', 'Please fill in all details');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/restaurants`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: newName, description: newDesc, category: newCategory })
      });

      if (res.ok) {
        Alert.alert('Success', 'Restaurant established successfully!');
        setNewName('');
        setNewDesc('');
        setNewCategory('');
        fetchWorkspaceData();
      } else {
        Alert.alert('Failed', 'Could not create restaurant profile. Check server requirements.');
      }
    } catch (err) {
      Alert.alert('Error', 'Network request failed');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#009de0" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER ROW */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Management Workspace</Text>
      </View>

      {/* SEGMENTED TAB SWITCHER */}
      {restaurant && (
        <View style={styles.tabsContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'restaurant' && styles.activeTab]} 
            onPress={() => setActiveTab('restaurant')}
          >
            <Text style={[styles.tabText, activeTab === 'restaurant' && styles.activeTabText]}>My Restaurant</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'products' && styles.activeTab]} 
            onPress={() => setActiveTab('products')}
          >
            <Text style={[styles.tabText, activeTab === 'products' && styles.activeTabText]}>Products</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {!restaurant ? (
          /* FORM TO CREATE RESTAURANT IF NONE EXISTS */
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Register Your Restaurant</Text>
            
            <TextInput style={styles.input} placeholder="Restaurant Name" value={newName} onChangeText={setNewName} />
            <TextInput style={styles.input} placeholder="Description" value={newDesc} onChangeText={setNewDesc} />
            
            {/* CATEGORY PICKER */}
            <Text style={styles.fieldLabel}>Select Category:</Text>
            <View style={styles.categoryContainer}>
              {ALLOWED_CATEGORIES.map((cat) => {
                const isSelected = newCategory === cat;
                return (
                  <TouchableOpacity 
                    key={cat}
                    onPress={() => setNewCategory(cat)}
                    style={[
                      styles.categoryBadge,
                      isSelected ? styles.categoryBadgeSelected : styles.categoryBadgeUnselected
                    ]}
                  >
                    <Text style={[
                      styles.categoryText,
                      isSelected ? styles.categoryTextSelected : styles.categoryTextUnselected
                    ]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={handleCreateRestaurant}>
              <Text style={styles.buttonText}>Create Restaurant</Text>
            </TouchableOpacity>
          </View>
        ) : activeTab === 'restaurant' ? (
          <RestaurantDetailsCard 
            restaurant={restaurant} 
            isEditing={isEditingRest} 
            setIsEditing={setIsEditingRest}
            refresh={fetchWorkspaceData}
            apiBase={API_BASE}
          />
        ) : (
          <ProductManagementSection 
            restaurantId={restaurant.id || restaurant._id} 
            products={products} 
            refresh={fetchWorkspaceData}
            apiBase={API_BASE}
          />
        )}
      </ScrollView>
    </View>
  );
}