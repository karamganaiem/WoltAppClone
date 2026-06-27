import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { workspaceStyles as styles } from '../styles/workspace.styles';

export default function ProductManagementSection({ restaurantId, products, refresh, apiBase }) {
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDesc, setProdDesc] = useState('');

  const handleAddProduct = async () => {
    if (!prodName || !prodPrice) return;
    try {
      const token = localStorage.getItem('user_token');
      const res = await fetch(`${apiBase}/restaurants/${restaurantId}/products`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: prodName, price: parseFloat(prodPrice), description: prodDesc, category: 'Mains' })
      });

      if (res.ok) {
        setProdName('');
        setProdPrice('');
        setProdDesc('');
        refresh();
      }
    } catch (err) {
      Alert.alert('Error', 'Could not add product asset.');
    }
  };

  return (
    <View>
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Add New Menu Item</Text>
        <TextInput style={styles.input} placeholder="Product Name" value={prodName} onChangeText={setProdName} />
        <TextInput style={styles.input} placeholder="Price (₪)" keyboardType="numeric" value={prodPrice} onChangeText={setProdPrice} />
        <TextInput style={styles.input} placeholder="Description (Optional)" value={prodDesc} onChangeText={setProdDesc} />
        <TouchableOpacity style={styles.primaryButton} onPress={handleAddProduct}>
          <Text style={styles.buttonText}>Add to Menu</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionHeaderTitle}>Current Menu Catalog</Text>
      <View style={styles.gridContainer}>
        {products.map((item) => (
          <View key={item.id || item._id} style={styles.productItemCard}>
            <Image source={{ uri: item.imageUrl || 'https://placehold.co/150.png' }} style={styles.productSquareThumbnail} />
            <View style={styles.productDetailsBox}>
              <Text style={styles.productTitleText}>{item.name}</Text>
              {/* FIX: Included description string node layout to guarantee matching visibility */}
              {item.description ? <Text style={{ fontSize: 12, color: '#666', marginVertical: 2 }}>{item.description}</Text> : null}
              <Text style={styles.productPriceText}>₪{item.price}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}