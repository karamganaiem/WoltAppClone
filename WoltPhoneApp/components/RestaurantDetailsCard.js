import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { workspaceStyles as styles } from '../styles/workspace.styles';
import { restaurantStyles } from '../styles/restaurant.styles';
import { API_URL } from '../config/api';
import RestaurantForm from './restaurant/RestaurantForm';
import RestaurantView from './restaurant/RestaurantView';

const EMPTY_REST = { name: '', description: '', category: '', latitude: '', longitude: '' };

const cacheOwnedId = async (username, id) => {
  await AsyncStorage.setItem('owned_restaurant_id', id);
  if (username) await AsyncStorage.setItem(`owned_restaurant_id_${username}`, id);
};

const clearOwnedId = async (username) => {
  await AsyncStorage.removeItem('owned_restaurant_id');
  if (username) await AsyncStorage.removeItem(`owned_restaurant_id_${username}`);
};

export default function RestaurantDetailsCard({
  user,
  restaurant,
  onCreated,
  onDeleted,
  onSwitchTab,
  showMsg,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(restaurant || {});
  const [editFile, setEditFile] = useState(null);

  const [newRest, setNewRest] = useState(EMPTY_REST);
  const [createImage, setCreateImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (restaurant) setEditData(restaurant);
  }, [restaurant]);

  const notify = (text, type = 'success') => {
    if (showMsg) showMsg(text, type);
    else Alert.alert(type === 'error' ? 'Error' : 'Success', text);
  };

  const pickImage = async (setter) => {
    const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.4 });
    if (!result.canceled) setter(result.assets[0]);
  };

  const extractNewId = async (res, token) => {
    const loc = res.headers.get('Location') || res.headers.get('location');
    let newId = loc ? loc.split('/').pop() : null;
    if (!newId) {
      try {
        const data = await res.json();
        newId = data.id || data._id;
      } catch (e) { /* empty body */ }
    }
    if (!newId) {
      const listRes = await fetch(`${API_URL}/restaurants`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const all = await listRes.json();
      const match = all.find(r => r.name === newRest.name && r.category === newRest.category);
      newId = match ? (match.id || match._id) : null;
    }
    return newId;
  };

  const handleCreate = async () => {
    if (!newRest.name.trim()) { notify('Restaurant name is required.', 'error'); return; }
    if (!newRest.category) { notify('Please select a category.', 'error'); return; }

    setIsSubmitting(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const formData = new FormData();
      Object.keys(newRest).forEach(key => {
        if (newRest[key]) formData.append(key, newRest[key]);
      });
      if (createImage) {
        formData.append('imageFile', { uri: createImage.uri, name: 'banner.jpg', type: 'image/jpeg' });
      }

      const res = await fetch(`${API_URL}/restaurants`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'x-user-id': user?.id || '' },
        body: formData,
      });

      if (res.status === 201 || res.ok) {
        const newId = await extractNewId(res, token);
        if (newId) {
          await cacheOwnedId(user?.username, newId);
          setNewRest(EMPTY_REST);
          setCreateImage(null);
          notify('Restaurant created successfully!');
          if (onCreated) onCreated(newId);
        } else {
          notify('Created, but could not retrieve ID.', 'error');
        }
      } else if (res.status === 401) {
        notify('Session expired.', 'error');
      } else {
        let body = null;
        try { body = await res.json(); } catch (e) { /* no body */ }
        if (body?.alreadyOwns && body.id) {
          await cacheOwnedId(user?.username, body.id);
          notify('You already own a restaurant. Opening it for editing.', 'error');
          if (onCreated) onCreated(body.id);
        } else {
          notify(body?.error || 'Failed to create restaurant.', 'error');
        }
      }
    } catch (err) {
      notify('Network interface failure.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSave = async () => {
    const token = await AsyncStorage.getItem('token');
    const formData = new FormData();
    formData.append('name', editData.name);
    formData.append('description', editData.description);
    formData.append('category', editData.category);
    formData.append('latitude', editData.latitude || '');
    formData.append('longitude', editData.longitude || '');
    if (editFile) {
      formData.append('imageFile', { uri: editFile.uri, name: 'banner.jpg', type: 'image/jpeg' });
    }

    try {
      const res = await fetch(`${API_URL}/restaurants/${restaurant._id || restaurant.id}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, 'x-user-id': user?.id || '' },
        body: formData,
      });
      if (res.ok) {
        setIsEditing(false);
        setEditFile(null);
        notify('Restaurant updated!');
        if (onCreated) onCreated(restaurant._id || restaurant.id);
      } else if (res.status === 403) {
        notify('You can only edit your own restaurant.', 'error');
      } else {
        notify('Update failed.', 'error');
      }
    } catch (err) {
      notify('Could not connect to server.', 'error');
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Delete restaurant? All products will be removed.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            const token = await AsyncStorage.getItem('token');
            const res = await fetch(`${API_URL}/restaurants/${restaurant._id || restaurant.id}`, {
              method: 'DELETE',
              headers: { Authorization: `Bearer ${token}`, 'x-user-id': user?.id || '' },
            });
            if (res.ok) {
              await clearOwnedId(user?.username);
              notify('Deleted.');
              if (onDeleted) onDeleted();
            } else {
              notify('Failed to delete restaurant.', 'error');
            }
          } catch (err) {
            notify('Could not connect to server.', 'error');
          }
        },
      },
    ]);
  };

  // --- Create mode (no restaurant yet) ---
  if (!restaurant) {
    return (
      <View style={styles.formCard}>
        <Text style={styles.headerTitle}>Add New Restaurant</Text>
        <Text style={styles.formSubtitle}>Set up your restaurant profile to start adding menu items.</Text>

        <RestaurantForm
          values={newRest}
          onChange={(field, value) => setNewRest({ ...newRest, [field]: value })}
          imageSelected={!!createImage}
          onPickImage={() => pickImage(setCreateImage)}
          imageSelectedLabel="✓ Banner selected"
          imageDefaultLabel="+ Pick banner image"
        />

        <TouchableOpacity
          style={[styles.primaryButton, isSubmitting && { opacity: 0.7 }]}
          onPress={handleCreate}
          disabled={isSubmitting}
        >
          {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Restaurant</Text>}
        </TouchableOpacity>
      </View>
    );
  }

  // --- View / Edit mode ---
  return (
    <View style={restaurantStyles.profileCard}>
      {isEditing ? (
        <ScrollView style={restaurantStyles.cardPadding}>
          <Text style={styles.formTitle}>Edit Restaurant</Text>

          <RestaurantForm
            values={editData}
            onChange={(field, value) => setEditData({ ...editData, [field]: value })}
            imageSelected={!!editFile}
            onPickImage={() => pickImage(setEditFile)}
            imageSelectedLabel="✓ New banner selected"
            imageDefaultLabel="+ Change banner image"
          />

          <View style={styles.rowActions}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => { setIsEditing(false); setEditFile(null); setEditData(restaurant); }}
            >
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButtonHalf} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <RestaurantView
          restaurant={restaurant}
          onEdit={() => setIsEditing(true)}
          onManageMenu={() => onSwitchTab?.('products')}
          onDelete={handleDelete}
        />
      )}
    </View>
  );
}
