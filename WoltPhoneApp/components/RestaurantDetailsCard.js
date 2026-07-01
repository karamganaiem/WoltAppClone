import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { workspaceStyles as styles } from '../styles/workspace.styles';

const BACKEND_URL = `http://${process.env.EXPO_PUBLIC_BACKEND_IP}:3000`;
const API_BASE = `${BACKEND_URL}/api`;
const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];

// Build a usable image URL from the stored path (handles Windows backslashes and absolute URLs)
const resolveImageUrl = (imageUrl) => {
  if (!imageUrl) return 'https://placehold.co/700x180';
  if (imageUrl.startsWith('http')) return imageUrl;
  const normalized = imageUrl.replace(/\\/g, '/').replace(/^\/+/, '');
  return `${BACKEND_URL}/${normalized}`;
};

// Destructured onSwitchTab from props to avoid the 'props' undefined error
export default function RestaurantDetailsCard({ restaurant, onRefresh, onDelete, onSwitchTab }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(restaurant || {});
  const [editFile, setEditFile] = useState(null);

  useEffect(() => {
    if (restaurant) setEditData(restaurant);
  }, [restaurant]);

  const handlePickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.4,
    });
    if (!result.canceled) setEditFile(result.assets[0]);
  };

  const handleSave = async () => {
    const token = await AsyncStorage.getItem('token');
    const session = await AsyncStorage.getItem('user_session');
    const userId = session ? (JSON.parse(session).id || '') : '';
    const formData = new FormData();
    
    formData.append('name', editData.name);
    formData.append('description', editData.description);
    formData.append('category', editData.category);
    formData.append('latitude', editData.latitude || '');
    formData.append('longitude', editData.longitude || '');

    if (editFile) {
      formData.append('imageFile', {
        uri: editFile.uri,
        name: 'banner.jpg',
        type: 'image/jpeg',
      });
    }

    try {
      const res = await fetch(`${API_BASE}/restaurants/${restaurant._id || restaurant.id}`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'x-user-id': userId },
        body: formData,
      });

      if (res.ok) {
        setIsEditing(false);
        setEditFile(null);
        Alert.alert("Success", "Restaurant updated!");
        if (onRefresh) onRefresh();
      } else if (res.status === 403) {
        Alert.alert("Not allowed", "You can only edit your own restaurant.");
      } else {
        Alert.alert("Error", "Update failed.");
      }
    } catch (err) {
      Alert.alert("Error", "Could not connect to server.");
    }
  };

  return (
    <View style={styles.profileCard}>
      {isEditing ? (
        <ScrollView style={styles.cardPadding}>
          <TextInput style={styles.input} placeholder="Name" value={editData.name} onChangeText={t => setEditData({...editData, name: t})} />
          <TextInput style={styles.input} placeholder="Description" value={editData.description} onChangeText={t => setEditData({...editData, description: t})} multiline />
          <TextInput style={styles.input} placeholder="Latitude" keyboardType="numeric" value={String(editData.latitude || '')} onChangeText={t => setEditData({...editData, latitude: t})} />
          <TextInput style={styles.input} placeholder="Longitude" keyboardType="numeric" value={String(editData.longitude || '')} onChangeText={t => setEditData({...editData, longitude: t})} />
          
          <Text style={styles.fieldLabel}>Category:</Text>
          <View style={styles.categoryContainer}>
            {ALLOWED_CATEGORIES.map(cat => {
              const selected = editData.category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.categoryBadge, selected ? styles.categoryBadgeSelected : styles.categoryBadgeUnselected]}
                  onPress={() => setEditData({...editData, category: cat})}
                >
                  <Text style={[styles.categoryText, selected ? styles.categoryTextSelected : styles.categoryTextUnselected]}>{cat}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity style={styles.secondaryButton} onPress={handlePickImage}>
            <Text>{editFile ? '✓ Image Selected' : 'Change Banner'}</Text>
          </TouchableOpacity>

          <View style={styles.rowActions}>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => { setIsEditing(false); setEditFile(null); setEditData(restaurant); }}><Text style={styles.secondaryButtonText}>Cancel</Text></TouchableOpacity>
            <TouchableOpacity style={styles.primaryButtonHalf} onPress={handleSave}><Text style={styles.buttonText}>Save</Text></TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.cardPadding}>
          <Image 
            source={{ uri: resolveImageUrl(restaurant?.imageUrl) }} 
            style={styles.bannerImage} 
          />
          <Text style={styles.restaurantName}>{restaurant?.name}</Text>
          <Text style={styles.restaurantDesc}>{restaurant?.description}</Text>
          <Text style={styles.restaurantDesc}>Category: {restaurant?.category}</Text>
          <Text style={styles.restaurantDesc}>Lat: {restaurant?.latitude} | Long: {restaurant?.longitude}</Text>
          
          <View style={styles.rowActions}>
            <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
              <Text>Edit</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.editButton} onPress={() => onSwitchTab && onSwitchTab('products')}>
              <Text>Manage Menu</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.editButton, {borderColor: 'red'}]} onPress={onDelete}>
              <Text style={{color: 'red'}}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}