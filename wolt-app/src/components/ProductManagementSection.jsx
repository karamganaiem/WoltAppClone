import React, { useState } from 'react';

const BACKEND_URL = 'http://localhost:3000'; // Base backend URL to prefix local product image paths

const PRODUCT_CATEGORIES = [
    "Starters", "Mains", "Sides", "Salads", 
    "Soups", "Desserts", "Beverages", "Bakery", 
    "Kids Menu", "Vegan Options", "Specials", "Extras"
];

function ProductManagementSection({ prodApi, products, refreshCatalog, showMsg }) {
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});
    const [editFile, setEditFile] = useState(null);

    const getAuthHeader = () => {
        const token = localStorage.getItem('user_token');
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    };

    // --- UPDATED FOR BINARY LAPTOP UPLOADS ON CREATION ---
    const handleCreate = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        try {
            const res = await fetch(prodApi, {
                method: 'POST',
                headers: { 
                    ...getAuthHeader() // Handled dynamically, browser manages Content-Type boundary parameters
                },
                body: formData 
            });
            if (res.ok) { 
                showMsg('Product added successfully!'); 
                e.target.reset(); 
                refreshCatalog(); 
            } else if (res.status === 401) {
                showMsg('Session expired or unauthorized. Please log in again.', 'error');
            } else {
                const errorData = await res.json().catch(() => ({}));
                showMsg(errorData.error || 'Failed to add product onto server.', 'error');
            }
        } catch (err) { console.error(err); }
    };

    // --- UPDATED FOR BINARY LAPTOP UPLOADS ON UPDATES ---
    const handleUpdate = async (id) => {
        try {
            const formData = new FormData();
            formData.append('name', editData.name);
            formData.append('description', editData.description);
            formData.append('category', editData.category);
            formData.append('price', parseFloat(editData.price));
            
            if (editFile) {
                formData.append('imageFile', editFile);
            }

            const res = await fetch(`${prodApi}/${id}`, {
                method: 'PATCH',
                headers: { 
                    ...getAuthHeader()
                },
                body: formData
            });
            if (res.ok) {
                setEditingId(null); 
                setEditFile(null);
                showMsg('Product updated!'); 
                refreshCatalog();
            } else if (res.status === 401) {
                showMsg('Session expired or unauthorized.', 'error');
            } else {
                const errorData = await res.json().catch(() => ({}));
                showMsg(errorData.error || 'Update failed', 'error');
            }
        } catch (err) { console.error(err); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to remove this product?')) return;
        try {
            const res = await fetch(`${prodApi}/${id}`, { 
                method: 'DELETE',
                headers: {
                    ...getAuthHeader()
                }
            });
            
            if (res.ok || res.status === 204) {
                showMsg('Product removed.'); 
                refreshCatalog();
            } else if (res.status === 401) {
                showMsg('Session expired or unauthorized.', 'error');
            } else {
                showMsg('Failed to remove product.', 'error');
            }
        } catch (err) { console.error(err); }
    };

    return (
        <main className="dashboard-main">
            <section className="form-section">
                <h3>Add New Product</h3>
                <form className="product-form" onSubmit={handleCreate} encType="multipart/form-data">
                    <input name="name" required placeholder="Product Name" />
                    <input name="description" required placeholder="Description" />
                    
                    <select name="category" required>
                        <option value="">Select Category...</option>
                        {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>

                    <input name="price" type="number" step="any" required placeholder="Price (ILS)" />
                    
                    {/* SWAPPED INPUT STRING FOR A LAPTOP IMAGE FILE PICKER */}
                    <div style={{ textAlign: 'left', width: '100%', margin: '10px 0' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', color: '#555' }}>Product Image File:</label>
                        <input name="imageFile" type="file" accept="image/*" required />
                    </div>

                    <button type="submit" className="btn-primary">Add Product</button>
                </form>
            </section>

            <section className="catalog-section">
                <h3>Current Catalog</h3>
                <div className="product-grid">
                    {products.map(p => {
                        // PRE-MAP IMAGE ASSETS EXACTLY LIKE PROFILE VIEW
                        const productImgUrl = p.imageUrl
                            ? (p.imageUrl.startsWith('http') ? p.imageUrl : `${BACKEND_URL}/${p.imageUrl}`)
                            : 'https://placehold.co/150';

                        return (
                            <div key={p.id} className="product-card">
                                {editingId === p.id ? (
                                    <div className="product-info product-form">
                                        <input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} />
                                        <input value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} />
                                        
                                        <select value={editData.category} onChange={e => setEditData({...editData, category: e.target.value})}>
                                            {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>

                                        <input type="number" step="any" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} />
                                        
                                        {/* OPTIONAL LAPTOP IMAGE UPDATE FOR EDIT MODE */}
                                        <input type="file" accept="image/*" onChange={e => setEditFile(e.target.files[0])} />

                                        <button onClick={() => handleUpdate(p.id)} className="btn-primary">Save</button>
                                        <button onClick={() => { setEditingId(null); setEditFile(null); }} className="btn-secondary">Cancel</button>
                                    </div>
                                ) : (
                                    <>
                                        <img src={productImgUrl} className="product-image" alt={p.name} onError={e => e.target.src='https://placehold.co/150'} />
                                        <div className="product-info">
                                            <h4>{p.name}</h4>
                                            <p style={{ fontSize: '0.85rem', color: '#666', margin: '2px 0' }}>{p.category}</p>
                                            <p>₪{p.price}</p>
                                        </div>
                                        <div className="card-actions">
                                            <button onClick={() => { setEditingId(p.id); setEditData(p); }} className="btn-secondary">Edit</button>
                                            <button onClick={() => handleDelete(p.id)} className="btn-danger">Remove</button>
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default ProductManagementSection;