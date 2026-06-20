import React, { useState, useEffect, useCallback } from 'react';
import RestaurantDetailsCard from '../components/RestaurantDetailsCard';
import ProductManagementSection from '../components/ProductManagementSection';
import './AdminDashboard.css';

const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];
const API_BASE = 'http://localhost:3000/api';

function AdminDashboard() {
    const [user] = useState(() => JSON.parse(localStorage.getItem('user_session')) || {});
    const isOwner = user.role === 'restaurantOwner';
    const [activeTab, setActiveTab] = useState('restaurant');
    const [restaurant, setRestaurant] = useState(null);
    const [products, setProducts] = useState([]);
    const [isEditingRest, setIsEditingRest] = useState(false);
    const [message, setMessage] = useState(null);

    const [ownedId, setOwnedId] = useState(() => {
        return user.username ? (localStorage.getItem(`owned_restaurant_id_${user.username}`) || localStorage.getItem('owned_restaurant_id')) : localStorage.getItem('owned_restaurant_id');
    });

    const targetId = isOwner ? ownedId : "5cc95f67-5e15-4168-9e57-e5b3e0c55010";
    const prodApi = targetId ? `${API_BASE}/restaurants/${targetId}/products` : null;

    const showMsg = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 3500);
    };

    const fetchRestaurant = useCallback(async () => {
        if (!isOwner || !ownedId) return setRestaurant(null);
        try {
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`);
            if (res.ok) return setRestaurant(await res.json());
            
            if (user.username) localStorage.removeItem(`owned_restaurant_id_${user.username}`);
            localStorage.removeItem('owned_restaurant_id');
            setOwnedId(null);
        } catch (err) { console.error(err); }
    }, [ownedId, isOwner, user.username]);

    const fetchCatalog = useCallback(async () => {
        if (!prodApi || (isOwner && activeTab !== 'products')) return;
        try {
            const res = await fetch(prodApi);
            if (res.ok) setProducts(await res.json());
        } catch (err) { console.error(err); }
    }, [prodApi, isOwner, activeTab]);

    useEffect(() => { fetchRestaurant(); }, [fetchRestaurant]);
    useEffect(() => { fetchCatalog(); }, [fetchCatalog]);

    const handleCreateRestaurant = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        const payload = { ...data, latitude: data.latitude ? parseFloat(data.latitude) : null, longitude: data.longitude ? parseFloat(data.longitude) : null };

        try {
            const res = await fetch(`${API_BASE}/restaurants`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.status === 201) {
                const loc = res.headers.get('Location') || res.headers.get('location');
                let newId = loc ? loc.split('/').pop() : null;

                if (!newId) { // CORS matching fallback logic
                    const all = await (await fetch(`${API_BASE}/restaurants`)).json();
                    newId = all.find(r => r.name === payload.name && r.category === payload.category)?.id;
                }

                if (newId) {
                    if (user.username) localStorage.setItem(`owned_restaurant_id_${user.username}`, newId);
                    localStorage.setItem('owned_restaurant_id', newId);
                    setOwnedId(newId);
                }
                showMsg('Restaurant created successfully!');
                e.target.reset();
            } else {
                showMsg('Failed to create restaurant.', 'error');
            }
        } catch (err) { showMsg('Network error.', 'error'); }
    };

    const handleUpdateRestaurant = async (editPayload) => {
        try {
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editPayload)
            });
            if (res.status === 204) {
                setIsEditingRest(false);
                showMsg('Restaurant updated!');
                fetchRestaurant();
            }
        } catch (err) { showMsg('Update error.', 'error'); }
    };

    const handleDeleteRestaurant = async () => {
        if (!window.confirm('Delete restaurant? All products will be removed.')) return;
        try {
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, { method: 'DELETE' });
            if (res.status === 204) {
                if (user.username) localStorage.removeItem(`owned_restaurant_id_${user.username}`);
                localStorage.removeItem('owned_restaurant_id');
                setOwnedId(null); setRestaurant(null); setProducts([]);
                setActiveTab('restaurant');
                showMsg('Restaurant deleted.');
            }
        } catch (err) { showMsg('Deletion failed.', 'error'); }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <p>{isOwner ? `Welcome, ${user.username || 'Owner'}` : `Restaurant ID: ${targetId}`}</p>
            </header>

            {message && <div className={`mgmt-message ${message.type}`}>{message.text}</div>}

            {isOwner && restaurant && (
                <div className="mgmt-tabs">
                    <button className={`mgmt-tab ${activeTab === 'restaurant' ? 'active' : ''}`} onClick={() => setActiveTab('restaurant')}>My Restaurant</button>
                    <button className={`mgmt-tab ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>Products</button>
                </div>
            )}

            {isOwner && !restaurant ? (
                <main className="dashboard-main">
                    <form className="product-form" onSubmit={handleCreateRestaurant}>
                        <h3>Add New Restaurant</h3>
                        <input name="name" required placeholder="Restaurant Name" />
                        <input name="description" required placeholder="Description" />
                        <select name="category" required>
                            <option value="">Select Category...</option>
                            {ALLOWED_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <input name="latitude" type="number" step="any" placeholder="Latitude (Optional)" />
                        <input name="longitude" type="number" step="any" placeholder="Longitude (Optional)" />
                        <input name="imageUrl" required placeholder="Image URL" />
                        <button type="submit" className="btn-primary">Create Restaurant</button>
                    </form>
                </main>
            ) : activeTab === 'restaurant' && isOwner ? (
                <RestaurantDetailsCard 
                    restaurant={restaurant} isEditing={isEditingRest} setIsEditing={setIsEditingRest}
                    onUpdate={handleUpdateRestaurant} onDelete={handleDeleteRestaurant} categories={ALLOWED_CATEGORIES}
                />
            ) : (
                <ProductManagementSection prodApi={prodApi} products={products} refreshCatalog={fetchCatalog} showMsg={showMsg} />
            )}
        </div>
    );
}

export default AdminDashboard;