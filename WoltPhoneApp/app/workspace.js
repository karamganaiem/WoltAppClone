import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert, TextInput, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import RestaurantDetailsCard from '../components/RestaurantDetailsCard';
import ProductManagementSection from '../components/ProductManagementSection';
import { workspaceStyles as styles } from '../styles/workspace.styles';

const API_BASE = `http://${process.env.EXPO_PUBLIC_BACKEND_IP}:3000/api`;
const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];

export default function WorkspaceScreen() {
    // 1. STATE & AUTH
    const [user, setUser] = useState({});
    const [restaurant, setRestaurant] = useState(null);
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('restaurant');
    const [loading, setLoading] = useState(true);
    const [isEditingRest, setIsEditingRest] = useState(false);
    const [message, setMessage] = useState(null);
    const [ownedId, setOwnedId] = useState(null);
    const [newRest, setNewRest] = useState({ name: '', description: '', category: '', latitude: '', longitude: '' });
    const [imageFile, setImageFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 2. INITIALIZATION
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
                await fetchWorkspaceData(cachedId);
            } else {
                setLoading(false);
            }
        };
        init();
    }, []);

    const isOwner = user.role === 'restaurantOwner' || user.role === 'restaurantadmin' || user.isAdmin || !!user.ownedRestaurantId;
    const prodApi = ownedId ? `${API_BASE}/restaurants/${ownedId}/products` : null;

    // 3. UTILITIES
    const showMsg = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 3500);
    };

    const handleAuthFailure = useCallback(async () => {
        showMsg('Session expired.', 'error');
        await AsyncStorage.multiRemove(['token', 'user_session']);
    }, []);

const fetchWorkspaceData = async (id = ownedId) => {
    if (!id) { setLoading(false); return; }
    try {
        const token = await AsyncStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };

        // 1. Fetch Restaurant first
        const restRes = await fetch(`${API_BASE}/restaurants/${id}`, { headers });
        if (restRes.ok) {
            const restData = await restRes.json();
            setRestaurant(restData); // Update state immediately
        } else if (restRes.status === 401) {
            handleAuthFailure();
        } else {
            const session = await AsyncStorage.getItem('user_session');
            const parsedUser = session ? JSON.parse(session) : {};
            if (parsedUser.username) await AsyncStorage.removeItem(`owned_restaurant_id_${parsedUser.username}`);
            await AsyncStorage.removeItem('owned_restaurant_id');
            setOwnedId(null);
            setRestaurant(null);
            setLoading(false);
            return;
        }

        // 2. Fetch products independently
        const prodRes = await fetch(`${API_BASE}/restaurants/${id}/products`, { headers });
        if (prodRes.ok) setProducts(await prodRes.json());
    } catch (err) { console.error(err); }
    setLoading(false);
};

const handleCreateRestaurant = async () => {
    if (!newRest.name.trim()) { showMsg('Restaurant name is required.', 'error'); return; }
    if (!newRest.category) { showMsg('Please select a category.', 'error'); return; }
    setIsSubmitting(true);
    try {
        const token = await AsyncStorage.getItem('token');
        const formData = new FormData();
        
        Object.keys(newRest).forEach(key => {
            if (newRest[key]) formData.append(key, newRest[key]);
        });
        
        if (imageFile) {
            formData.append('imageFile', { 
                uri: imageFile.uri, 
                name: 'banner.jpg', 
                type: 'image/jpeg' 
            });
        }

        const res = await fetch(`${API_BASE}/restaurants`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-user-id': user.id || ''
            },
            body: formData
        });

        if (res.status === 201 || res.ok) {
            // 1. Try extracting ID from Location Header (Standard for 201 Created)
            const loc = res.headers.get('Location') || res.headers.get('location');
            let newId = loc ? loc.split('/').pop() : null;

            if (!newId) {
                try {
                    const data = await res.json();
                    newId = data.id || data._id;
                } catch (e) {}
            }

            if (!newId) {
                const listRes = await fetch(`${API_BASE}/restaurants`, { 
                    headers: { 'Authorization': `Bearer ${token}` } 
                });
                const all = await listRes.json();
                const match = all.find(r => r.name === newRest.name && r.category === newRest.category);
                newId = match ? (match.id || match._id) : null;
            }

            // Update State
            if (newId) {
                await AsyncStorage.setItem('owned_restaurant_id', newId);
                if (user.username) await AsyncStorage.setItem(`owned_restaurant_id_${user.username}`, newId);
                
                setOwnedId(newId);
                setActiveTab('restaurant');
                showMsg('Restaurant created successfully!');
                await fetchWorkspaceData(newId);
            } else {
                showMsg('Created, but could not retrieve ID.', 'error');
            }
        } else if (res.status === 401) {
            handleAuthFailure();
        } else {
            // Read the error body to detect the "already owns a restaurant" case
            let body = null;
            try { body = await res.json(); } catch (e) { /* no body */ }

            if (body && body.alreadyOwns && body.id) {
                await AsyncStorage.setItem('owned_restaurant_id', body.id);
                if (user.username) await AsyncStorage.setItem(`owned_restaurant_id_${user.username}`, body.id);
                setOwnedId(body.id);
                setActiveTab('restaurant');
                await fetchWorkspaceData(body.id);
                showMsg('You already own a restaurant. Opening it for editing.', 'error');
            } else {
                showMsg((body && body.error) || 'Failed to create restaurant.', 'error');
            }
        }
    } catch (err) {
        showMsg('Network interface failure.', 'error');
    } finally {
        setIsSubmitting(false);
    }
};
    const handleUpdateRestaurant = async (formData) => {
        const token = await AsyncStorage.getItem('token');
        const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });
        if (res.ok) {
            setIsEditingRest(false);
            showMsg('Updated!');
            fetchWorkspaceData();
        }
    };

    const handleDeleteRestaurant = async () => {
        Alert.alert("Delete", "Delete restaurant? All products will be removed.", [
            { text: "Cancel" },
            { text: "Delete", style: "destructive", onPress: async () => {
                const token = await AsyncStorage.getItem('token');
                const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}`, 'x-user-id': user.id || '' }
                });
                if (res.ok) {
                    await AsyncStorage.removeItem('owned_restaurant_id');
                    if (user.username) await AsyncStorage.removeItem(`owned_restaurant_id_${user.username}`);
                    setOwnedId(null); setRestaurant(null); setProducts([]);
                    setNewRest({ name: '', description: '', category: '', latitude: '', longitude: '' });
                    setImageFile(null);
                    showMsg('Deleted.');
                } else {
                    showMsg('Failed to delete restaurant.', 'error');
                }
            }}
        ]);
    };

    if (loading) return <View style={styles.centerContainer}><ActivityIndicator size="large" /></View>;

    return (
        <ScrollView style={styles.container}>
        {message && (
            <Text style={[
                styles.messageBox,
                { textAlign: 'center', padding: 12, marginHorizontal: 16, marginBottom: 12, borderRadius: 8, color: '#fff', fontWeight: '700', backgroundColor: message.type === 'error' ? '#e53935' : '#43a047' }
            ]}>
                {message.text}
            </Text>
        )}
        
        {/* SCENARIO 1: User is an owner and has NOT created a restaurant yet.
            Show the "Add New" form.
        */}
        {isOwner && !restaurant ? (
            <View style={styles.formCard}>
                <Text style={styles.headerTitle}>Add New Restaurant</Text>
                <TextInput placeholder="Name" style={styles.input} onChangeText={t => setNewRest({...newRest, name: t})} />
                <TextInput placeholder="Description" style={styles.input} onChangeText={t => setNewRest({...newRest, description: t})} />
                
                <TextInput placeholder="Latitude" keyboardType="numeric" style={styles.input} onChangeText={t => setNewRest({...newRest, latitude: t})} />
                <TextInput placeholder="Longitude" keyboardType="numeric" style={styles.input} onChangeText={t => setNewRest({...newRest, longitude: t})} />

                <Text style={styles.fieldLabel}>Select Category:</Text>
                <View style={styles.categoryContainer}>
                    {ALLOWED_CATEGORIES.map(cat => {
                        const selected = newRest.category === cat;
                        return (
                            <TouchableOpacity 
                                key={cat} 
                                style={[styles.categoryBadge, selected ? styles.categoryBadgeSelected : styles.categoryBadgeUnselected]} 
                                onPress={() => setNewRest({...newRest, category: cat})}
                            >
                                <Text style={[styles.categoryText, selected ? styles.categoryTextSelected : styles.categoryTextUnselected]}>{cat}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <TouchableOpacity style={styles.secondaryButton} onPress={async () => {
                    let res = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.4 });
                    if (!res.canceled) setImageFile(res.assets[0]);
                }}>
                    <Text>{imageFile ? '✓ Banner Selected' : 'Pick Banner'}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                    style={[styles.primaryButton, isSubmitting && { opacity: 0.7 }]} 
                    onPress={handleCreateRestaurant}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Create Restaurant</Text>
                    )}
                </TouchableOpacity>
            </View>
        ) : (
            /* SCENARIO 2: User owns a restaurant. 
                Show the Dashboard/Editing interface.
            */
            <View>
                {isOwner && restaurant && (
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
                
                {restaurant ? (
                    activeTab === 'restaurant' ? (
                        <RestaurantDetailsCard 
                            restaurant={restaurant} 
                            onRefresh={fetchWorkspaceData} 
                            onDelete={handleDeleteRestaurant} 
                            onSwitchTab={setActiveTab} 
                        />
                    ) : (
                        <ProductManagementSection 
                            prodApi={prodApi} 
                            products={products} 
                            refreshCatalog={fetchWorkspaceData} 
                            showMsg={showMsg} 
                        />
                    )
                ) : (
                    isOwner && <Text style={{textAlign: 'center', marginTop: 20}}>Loading your restaurant details...</Text>
                )}
            </View>
        )}
    </ScrollView>
);
}