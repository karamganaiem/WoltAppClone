import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Alert, FlatList } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { workspaceStyles as styles } from '../styles/workspace.styles';
import { productStyles } from '../styles/product.styles';
import { API_URL } from '../config/api';
import ProductForm from './product/ProductForm';
import ProductCard from './product/ProductCard';

const EMPTY_PRODUCT = { name: '', description: '', price: '', category: '' };

export default function ProductManagementSection({ restaurantId, showMsg }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const prodApi = restaurantId ? `${API_URL}/restaurants/${restaurantId}/products` : null;

  const notify = (text, type = 'success') => {
    if (showMsg) showMsg(text, type);
    else Alert.alert(type === 'error' ? 'Error' : 'Success', text);
  };

  const getAuthHeader = async () => {
    const token = await AsyncStorage.getItem('token');
    return { Authorization: `Bearer ${token}` };
  };

  const fetchProducts = useCallback(async () => {
    if (!prodApi) return;
    try {
      const headers = await getAuthHeader();
      const res = await fetch(prodApi, { headers });
      if (res.ok) setProducts(await res.json());
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  }, [prodApi]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const resetForm = () => {
    setForm(EMPTY_PRODUCT);
    setImageFile(null);
    setEditingId(null);
  };

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.4 });
    if (!res.canceled) setImageFile(res.assets[0]);
  };

  const startEdit = (item) => {
    setEditingId(item._id || item.id);
    setForm({
      name: item.name || '',
      description: item.description || '',
      price: item.price != null ? String(item.price) : '',
      category: item.category || '',
    });
    setImageFile(null);
  };

  const validate = () => {
    if (!form.name.trim()) { notify('Product name is required.', 'error'); return false; }
    const priceNum = parseFloat(form.price);
    if (isNaN(priceNum) || priceNum <= 0) { notify('Price must be a positive number.', 'error'); return false; }
    if (!form.category) { notify('Please select a category.', 'error'); return false; }
    return true;
  };

  const handleSubmit = async () => {
    if (!prodApi) { notify('Restaurant not ready yet.', 'error'); return; }
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('description', form.description);
      formData.append('price', form.price);
      formData.append('category', form.category);
      if (imageFile) {
        formData.append('imageFile', { uri: imageFile.uri, name: 'product.jpg', type: 'image/jpeg' });
      }

      const headers = await getAuthHeader();
      const url = editingId ? `${prodApi}/${editingId}` : prodApi;
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, { method, headers, body: formData });

      if (res.ok) {
        notify(editingId ? 'Product updated!' : 'Product added!');
        resetForm();
        fetchProducts();
      } else {
        let msg = editingId ? 'Failed to update product.' : 'Failed to add product.';
        const contentType = res.headers.get('content-type');
        if (contentType?.includes('application/json')) {
          const data = await res.json();
          if (data?.error) msg = data.error;
        }
        notify(msg, 'error');
      }
    } catch (err) {
      notify('Could not connect to server.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id) => {
    Alert.alert('Delete', 'Remove this product?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            const headers = await getAuthHeader();
            const res = await fetch(`${prodApi}/${id}`, { method: 'DELETE', headers });
            if (res.ok) {
              notify('Product removed.');
              if (editingId === id) resetForm();
              fetchProducts();
            } else {
              notify('Failed to remove product.', 'error');
            }
          } catch (err) {
            notify('Could not connect to server.', 'error');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.scrollBody}>
      <ProductForm
        form={form}
        onChange={(field, value) => setForm({ ...form, [field]: value })}
        editing={!!editingId}
        submitting={isSubmitting}
        imageSelected={!!imageFile}
        onPickImage={pickImage}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <Text style={productStyles.sectionHeaderTitle}>Menu ({products.length})</Text>
      <FlatList
        data={products}
        keyExtractor={item => (item._id || item.id)?.toString()}
        renderItem={({ item }) => (
          <ProductCard item={item} onEdit={startEdit} onDelete={handleDelete} />
        )}
        numColumns={2}
        columnWrapperStyle={productStyles.gridContainer}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={productStyles.emptyMenu}>No products yet. Add your first one above.</Text>
        }
      />
    </View>
  );
}
