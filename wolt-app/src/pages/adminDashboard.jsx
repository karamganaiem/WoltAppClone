import React, { useState, useEffect, useCallback, useRef } from 'react';
import RestaurantDetailsCard from '../components/RestaurantDetailsCard';
import ProductManagementSection from '../components/ProductManagementSection';
import './adminDashboard.css';

const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];
const API_BASE = 'http://localhost:3000/api';

function AdminDashboard() {
    // 1. STATE INITIALIZATION & SESSION EVALUATION
    const [user] = useState(() => JSON.parse(localStorage.getItem('user_session')) || {});
    
    // Role-based access control (RBAC) verification for managing owner privileges
    const isOwner = user.role === 'restaurantOwner' || user.role === 'restaurantadmin' || !!user.ownedRestaurantId;
    
    const [activeTab, setActiveTab] = useState('restaurant');
    const [restaurant, setRestaurant] = useState(null);
    const [products, setProducts] = useState([]);
    const [isEditingRest, setIsEditingRest] = useState(false);
    const [message, setMessage] = useState(null);

    // 2. DOM REFERENCES VIA useRef
    // Holds a persistent direct pointer to the message layout element to control viewport shifting
    const messageRef = useRef(null);

    // Dynamic cache keys maintain state stability across multiple user logouts/logins
    const [ownedId, setOwnedId] = useState(() => {
        if (!user.username) return localStorage.getItem('owned_restaurant_id');
        return localStorage.getItem(`owned_restaurant_id_${user.username}`) || localStorage.getItem('owned_restaurant_id');
    });

    // Fallback ID config matches generic profiles for testing non-admin component views
    const targetId = isOwner ? ownedId : "5cc95f67-5e15-4168-9e57-e5b3e0c55010";
    const prodApi = targetId ? `${API_BASE}/restaurants/${targetId}/products` : null;

    // 3. REUSABLE UTILITIES & ALERTS
    const showMsg = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 3500);
    };

    // Tracks toast updates to immediately pull the feedback box smoothly into visible viewport range
    useEffect(() => {
        if (message && messageRef.current) {
            messageRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, [message]);

    const handleAuthFailure = useCallback(() => {
        showMsg('Session expired. Please log in again.', 'error');
        localStorage.removeItem('user_token');
        localStorage.removeItem('user_session');
    }, []);

    // 4. BACKEND API CLIENT DISPATCHERS
    const fetchRestaurant = useCallback(async () => {
        if (!isOwner || !ownedId) return setRestaurant(null);
        try {
            const token = localStorage.getItem('user_token');
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (res.ok) {
                const data = await res.json();
                setRestaurant(data);
                return;
            }
            if (res.status === 401) {
                handleAuthFailure();
                return;
            }
            
            // Wipe outdated ID targets if resource keys get desynced from current databases
            if (user.username) localStorage.removeItem(`owned_restaurant_id_${user.username}`);
            localStorage.removeItem('owned_restaurant_id');
            setOwnedId(null);
        } catch (err) {
            console.error('Error fetching restaurant profiles:', err);
        }
    }, [ownedId, isOwner, user.username, handleAuthFailure]);

    const fetchCatalog = useCallback(async () => {
        if (!prodApi || (isOwner && activeTab !== 'products')) return;
        try {
            const token = localStorage.getItem('user_token');
            const res = await fetch(prodApi, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) setProducts(await res.json());
            if (res.status === 401) handleAuthFailure();
        } catch (err) {
            console.error('Error fetching product inventory catalog:', err);
        }
    }, [prodApi, isOwner, activeTab, handleAuthFailure]);

    // Triggers remote resource extraction pipelines upon initial paint lifecycle runs
    useEffect(() => { fetchRestaurant(); }, [fetchRestaurant]);
    useEffect(() => { fetchCatalog(); }, [fetchCatalog]);

    // 5. TRANSACTION HANDLERS
    const handleCreateRestaurant = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        try {
            const token = localStorage.getItem('user_token');
            const res = await fetch(`${API_BASE}/restaurants`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });

            if (res.status === 201) {
                const loc = res.headers.get('Location') || res.headers.get('location');
                let newId = loc ? loc.split('/').pop() : null;

                // Secondary matching fallback safely handles proxy headers stripped in flight
                if (!newId) { 
                    const all = await (await fetch(`${API_BASE}/restaurants`)).json();
                    const name = formData.get('name');
                    const category = formData.get('category');
                    newId = all.find(r => r.name === name && r.category === category)?.id;
                }

                if (newId) {
                    if (user.username) localStorage.setItem(`owned_restaurant_id_${user.username}`, newId);
                    localStorage.setItem('owned_restaurant_id', newId);
                    setOwnedId(newId);
                }
                showMsg('Restaurant created successfully!');
                fetchRestaurant();
            } else if (res.status === 401) {
                handleAuthFailure();
            } else {
                showMsg('Failed to create restaurant.', 'error');
            }
        } catch (err) { 
            showMsg('Network interface failure.', 'error'); 
        }
    };

    const handleUpdateRestaurant = async (editFormData) => {
        try {
            const token = localStorage.getItem('user_token');
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, {
                method: 'PATCH',
                headers: { 'Authorization': `Bearer ${token}` },
                body: editFormData
            });
            if (res.status === 204 || res.ok) {
                setIsEditingRest(false);
                showMsg('Restaurant updated!');
                fetchRestaurant();
            } else if (res.status === 401) {
                handleAuthFailure();
            } else {
                showMsg('Update transaction failed.', 'error');
            }
        } catch (err) { 
            showMsg('Update connection error.', 'error'); 
        }
    };

    const handleDeleteRestaurant = async () => {
        if (!window.confirm('Delete restaurant? All products will be removed permanently.')) return;
        try {
            const token = localStorage.getItem('user_token');
            const res = await fetch(`${API_BASE}/restaurants/${ownedId}`, { 
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.status === 204) {
                if (user.username) localStorage.removeItem(`owned_restaurant_id_${user.username}`);
                localStorage.removeItem('owned_restaurant_id');
                setOwnedId(null); 
                setRestaurant(null); 
                setProducts([]);
                setActiveTab('restaurant');
                showMsg('Restaurant removed.');
            } else if (res.status === 401) {
                handleAuthFailure();
            }
        } catch (err) { 
            showMsg('Deletion request failed.', 'error'); 
        }
    };

    return (
        <div className="dashboard-container">
            {/* CORE APP LAYOUT BANNER BRANDING */}
            <header className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <p>{isOwner ? `Welcome, ${user.username || 'Owner'}` : `Restaurant ID: ${targetId}`}</p>
            </header>

            {/* STATUS NOTIFICATION TOAST (Attached ref here for view scrolling hooks) */}
            {message && (
                <div ref={messageRef} className={`mgmt-message ${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* CONDITIONAL RENDER FOR SEGMENTED MANAGEMENT TAB BARS */}
            {isOwner && restaurant && (
                <div className="mgmt-tabs">
                    <button className={`mgmt-tab ${activeTab === 'restaurant' ? 'active' : ''}`} onClick={() => setActiveTab('restaurant')}>My Restaurant</button>
                    <button className={`mgmt-tab ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>Products</button>
                </div>
            )}

            {/* WORKSPACE VIEW RENDERING DECISION FORK */}
            {isOwner && !restaurant ? (
                /* SCENARIO A: Authenticated Owner with no active profile entry registered */
                <main className="dashboard-main">
                    <form className="product-form" onSubmit={handleCreateRestaurant} encType="multipart/form-data">
                        <h3>Add New Restaurant</h3>
                        <input name="name" required placeholder="Restaurant Name" />
                        <input name="description" required placeholder="Description" />
                        <select name="category" required>
                            <option value="">Select Category...</option>
                            {ALLOWED_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <input name="latitude" type="number" step="any" placeholder="Latitude (Optional)" />
                        <input name="longitude" type="number" step="any" placeholder="Longitude (Optional)" />
                        
                        <div style={{ textAlign: 'left', width: '100%', margin: '10px 0' }}>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#555' }}>Restaurant Banner Image:</label>
                            <input name="imageFile" type="file" accept="image/*" required />
                        </div>

                        <button type="submit" className="btn-primary">Create Restaurant</button>
                    </form>
                </main>
            ) : activeTab === 'restaurant' && isOwner ? (
                /* SCENARIO B: Render Core Profile Card Info View Components */
                <RestaurantDetailsCard 
                    restaurant={restaurant} isEditing={isEditingRest} setIsEditing={setIsEditingRest}
                    onUpdate={handleUpdateRestaurant} onDelete={handleDeleteRestaurant} categories={ALLOWED_CATEGORIES}
                />
            ) : (
                /* SCENARIO C: Delegate View Interface Rendering to Sub-Products Sections */
                <ProductManagementSection prodApi={prodApi} products={products} refreshCatalog={fetchCatalog} showMsg={showMsg} />
            )}
        </div>
    );
}

export default AdminDashboard;