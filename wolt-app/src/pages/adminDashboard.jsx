import React, { useState, useEffect, useCallback } from 'react';
import './AdminDashboard.css';

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    
    // Creation State
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    // Update State
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ name: '', description: '', price: '', imageUrl: '' });

    const TARGET_RESTAURANT_ID = "5cc95f67-5e15-4168-9e57-e5b3e0c55010";
    const API_BASE = `http://localhost:3000/api/restaurants/${TARGET_RESTAURANT_ID}/products`;

    const fetchCatalog = useCallback(async () => {
        try {
            const res = await fetch(API_BASE);
            if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
            const data = await res.json();
            setProducts(data);
        } catch (error) {
            console.error("Catalog Fetch Error:", error);
        } finally {
            setIsLoading(false);
        }
    }, [API_BASE]);

    useEffect(() => { fetchCatalog(); }, [fetchCatalog]);

    const handleCreate = async (e) => {
        e.preventDefault();
        const payload = { name, description, price: parseFloat(price), imageUrl };
        
        try {
            const res = await fetch(API_BASE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                setName(''); setDescription(''); setPrice(''); setImageUrl('');
                fetchCatalog();
            }
        } catch (err) { console.error("Create failed", err); }
    };

    const handleDelete = async (pid) => {
        try {
            await fetch(`${API_BASE}/${pid}`, { method: 'DELETE' });
            fetchCatalog();
        } catch (err) { console.error("Delete failed", err); }
    };

    const handleUpdate = async (pid) => {
        const payload = { ...editData, price: parseFloat(editData.price) };
        try {
            await fetch(`${API_BASE}/${pid}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            setEditingId(null);
            fetchCatalog();
        } catch (err) { console.error("Update failed", err); }
    };

    if (isLoading) return <div className="dashboard-container">Loading...</div>;

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <p>Restaurant ID: {TARGET_RESTAURANT_ID}</p>
            </header>

            <main className="dashboard-main">
                <section className="form-section">
                    <h3>Add New Product</h3>
                    <form className="product-form" onSubmit={handleCreate}>
                        <div className="form-group">
                            <label>Product Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <input value={description} onChange={e => setDescription(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Price (ILS)</label>
                            <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Image URL</label>
                            <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn-primary">Add Product</button>
                    </form>
                </section>

                <section className="catalog-section">
                    <h3>Current Catalog</h3>
                    <div className="product-grid">
                        {products.map(p => (
                            <div key={p.id} className="product-card">
                                {editingId === p.id ? (
                                    <div className="product-info product-form">
                                        <input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} />
                                        <input value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} />
                                        <input type="number" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} />
                                        <div className="card-actions">
                                            <button onClick={() => setEditingId(null)} className="btn-secondary">Cancel</button>
                                            <button onClick={() => handleUpdate(p.id)} className="btn-primary">Save</button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <img src={p.imageUrl} className="product-image" onError={(e) => e.target.src='https://placehold.co/150x150?text=No+Image'} />
                                        <div className="product-info">
                                            <h4>{p.name}</h4>
                                            <p className="description">{p.description}</p>
                                            <p className="price">${p.price}</p>
                                        </div>
                                        <div className="card-actions">
                                            <button onClick={() => { setEditingId(p.id); setEditData(p); }} className="btn-secondary">Edit</button>
                                            <button onClick={() => handleDelete(p.id)} className="btn-danger">Remove</button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;