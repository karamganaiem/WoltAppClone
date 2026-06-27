import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { workspaceStyles as styles } from '../styles/workspace.styles';

export default function RestaurantDetailsCard({ restaurant, isEditing, setIsEditing, refresh, apiBase }) {
  const [name, setName] = useState(restaurant?.name || '');
  const [desc, setDesc] = useState(restaurant?.description || '');

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('user_token');
      const res = await fetch(`${apiBase}/restaurants/${restaurant.id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, description: desc })
      });

      if (res.ok) {
        setIsEditing(false);
        refresh();
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to update restaurant profile.');
    }
  };

  return (
    <View style={styles.profileCard}>
      <Image 
        source={{ uri: restaurant?.imageUrl || 'https://placehold.co/700x180.png' }} 
        style={styles.bannerImage} 
      />

      {isEditing ? (
        <View style={styles.cardPadding}>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
          <TextInput style={styles.input} value={desc} onChangeText={setDesc} placeholder="Description" />
          
          <View style={styles.rowActions}>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => setIsEditing(false)}>
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButtonHalf} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.cardPadding}>
          <Text style={styles.restaurantName}>{restaurant?.name}</Text>
          <Text style={styles.restaurantDesc}>{restaurant?.description}</Text>
          <Text style={styles.categoryBadge}>{restaurant?.category}</Text>

          <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
            <Text style={styles.editButtonText}>Edit Details</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}