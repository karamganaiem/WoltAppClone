import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, FlatList } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { workspaceStyles as styles } from '../styles/workspace.styles';

const BACKEND_URL = `http://${process.env.EXPO_PUBLIC_BACKEND_IP}:3000`;

// These MUST match the product categories accepted by the API (controllers/products.js)
const PRODUCT_CATEGORIES = [
    "Starters", "Mains", "Sides", "Salads",
    "Soups", "Desserts", "Beverages", "Bakery",
    "Kids Menu", "Vegan Options", "Specials", "Extras"
];

const EMPTY_PRODUCT = { name: '', description: '', price: '', category: '' };

const resolveImageUrl = (imageUrl) => {
    if (!imageUrl) return 'https://placehold.co/200x200';
    if (imageUrl.startsWith('http')) return imageUrl;
    const normalized = imageUrl.replace(/\\/g, '/').replace(/^\/+/, '');
    return `${BACKEND_URL}/${normalized}`;
};

export default function ProductManagementSection({ prodApi, products, refreshCatalog, showMsg }) {
    const [form, setForm] = useState(EMPTY_PRODUCT);
    const [imageFile, setImageFile] = useState(null);
    const [editingId, setEditingId] = useState(null); // null = creating, otherwise editing this product id
    const [isSubmitting, setIsSubmitting] = useState(false);

    const getAuthHeader = async () => {
        const token = await AsyncStorage.getItem('token');
        return { 'Authorization': `Bearer ${token}` };
    };

    const notify = (text, type = 'success') => {
        if (showMsg) showMsg(text, type);
        else Alert.alert(type === 'error' ? 'Error' : 'Success', text);
    };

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
            formData.append('imageFile', { 
                uri: imageFile.uri, 
                name: 'product.jpg', 
                type: 'image/jpeg' 
            });
        }

        const headers = await getAuthHeader();
        // Remove 'Content-Type': 'multipart/form-data' header. 
        // fetch will automatically set the correct boundary when sending FormData.
        
        const url = editingId ? `${prodApi}/${editingId}` : prodApi;
        const method = editingId ? 'PATCH' : 'POST';

        const res = await fetch(url, { method, headers, body: formData });

        // FIX: Check for success status codes (200-299)
        if (res.ok) {
            notify(editingId ? 'Product updated!' : 'Product added!');
            resetForm();
            if (refreshCatalog) refreshCatalog();
        } else {
            // FIX: Handle errors without forcing a .json() parse if the response is empty
            let msg = editingId ? 'Failed to update product.' : 'Failed to add product.';
            
            // Check if the response actually has body content before parsing
            const contentType = res.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                const data = await res.json();
                if (data?.error) msg = data.error;
            }
            
            notify(msg, 'error');
        }
    } catch (err) {
        console.error("Submit Error:", err);
        notify('Could not connect to server.', 'error');
    } finally {
        setIsSubmitting(false);
    }
};

    const handleDelete = (id) => {
        Alert.alert("Delete", "Remove this product?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete", style: "destructive", onPress: async () => {
                    try {
                        const headers = await getAuthHeader();
                        const res = await fetch(`${prodApi}/${id}`, { method: 'DELETE', headers });
                        if (res.ok) {
                            notify('Product removed.');
                            if (editingId === id) resetForm();
                            if (refreshCatalog) refreshCatalog();
                        } else {
                            notify('Failed to remove product.', 'error');
                        }
                    } catch (err) {
                        notify('Could not connect to server.', 'error');
                    }
                }
            }
        ]);
    };

    const renderProduct = ({ item }) => {
        const id = item._id || item.id;
        return (
            <View style={styles.productItemCard}>
                <Image source={{ uri: resolveImageUrl(item.imageUrl) }} style={styles.productSquareThumbnail} />
                <View style={styles.productDetailsBox}>
                    <Text style={styles.productTitleText} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.productPriceText}>₪{item.price}</Text>
                    {!!item.category && <Text style={styles.categoryText}>{item.category}</Text>}
                    <View style={styles.rowActions}>
                        <TouchableOpacity style={styles.secondaryButton} onPress={() => startEdit(item)}>
                            <Text style={styles.secondaryButtonText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.editButton, { marginTop: 0, borderColor: 'red', flex: 1 }]} onPress={() => handleDelete(id)}>
                            <Text style={{ color: 'red', fontWeight: '700' }}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.scrollBody}>
            <View style={styles.formCard}>
                <Text style={styles.formTitle}>{editingId ? 'Edit Product' : 'Add New Product'}</Text>

                <TextInput
                    placeholder="Name"
                    style={styles.input}
                    value={form.name}
                    onChangeText={t => setForm({ ...form, name: t })}
                />
                <TextInput
                    placeholder="Description"
                    style={styles.input}
                    value={form.description}
                    onChangeText={t => setForm({ ...form, description: t })}
                    multiline
                />
                <TextInput
                    placeholder="Price"
                    keyboardType="numeric"
                    style={styles.input}
                    value={form.price}
                    onChangeText={t => setForm({ ...form, price: t })}
                />

                <Text style={styles.fieldLabel}>Category:</Text>
                <View style={styles.categoryContainer}>
                    {PRODUCT_CATEGORIES.map(cat => {
                        const selected = form.category === cat;
                        return (
                            <TouchableOpacity
                                key={cat}
                                style={[styles.categoryBadge, selected ? styles.categoryBadgeSelected : styles.categoryBadgeUnselected]}
                                onPress={() => setForm({ ...form, category: cat })}
                            >
                                <Text style={[styles.categoryText, selected ? styles.categoryTextSelected : styles.categoryTextUnselected]}>{cat}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <TouchableOpacity style={[styles.secondaryButton, { marginRight: 0, marginBottom: 12 }]} onPress={pickImage}>
                    <Text style={styles.secondaryButtonText}>{imageFile ? '✓ Image Selected' : 'Pick Image'}</Text>
                </TouchableOpacity>

                <View style={styles.rowActions}>
                    {editingId && (
                        <TouchableOpacity style={styles.secondaryButton} onPress={resetForm} disabled={isSubmitting}>
                            <Text style={styles.secondaryButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity
                        style={[editingId ? styles.primaryButtonHalf : styles.primaryButton, isSubmitting && { opacity: 0.7 }]}
                        onPress={handleSubmit}
                        disabled={isSubmitting}
                    >
                        <Text style={styles.buttonText}>{editingId ? 'Save Changes' : 'Add Product'}</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <Text style={styles.sectionHeaderTitle}>Menu ({products?.length || 0})</Text>
            <FlatList
                data={products}
                keyExtractor={item => (item._id || item.id)?.toString()}
                renderItem={renderProduct}
                numColumns={2}
                columnWrapperStyle={styles.gridContainer}
                scrollEnabled={false}
                ListEmptyComponent={<Text style={styles.restaurantDesc}>No products yet. Add your first one above.</Text>}
            />
        </View>
    );
}
