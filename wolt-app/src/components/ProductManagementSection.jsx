import React, { useState } from 'react';

// Make sure these match the ALLOWED_CATEGORIES exactly as defined in your controller
const PRODUCT_CATEGORIES = [
    "Starters", "Mains", "Sides", "Salads", 
    "Soups", "Desserts", "Beverages", "Bakery", 
    "Kids Menu", "Vegan Options", "Specials", "Extras"
];

function ProductManagementSection({ prodApi, products, refreshCatalog, showMsg }) {
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});

    const handleCreate = async (e) => {
        e.preventDefault();
        const payload = Object.fromEntries(new FormData(e.target));
        payload.price = parseFloat(payload.price);

        try {
            const res = await fetch(prodApi, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) { 
                showMsg('Product added successfully!'); 
                e.target.reset(); 
                refreshCatalog(); 
            } else {
                const errorData = await res.json().catch(() => ({}));
                showMsg(errorData.error || 'Failed to add product onto server.', 'error');
            }
        } catch (err) { console.error(err); }
    };

    const handleUpdate = async (id) => {
        try {
            const res = await fetch(`${prodApi}/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...editData, price: parseFloat(editData.price) })
            });
            if (res.ok) {
                setEditingId(null); 
                showMsg('Product updated!'); 
                refreshCatalog();
            } else {
                const errorData = await res.json().catch(() => ({}));
                showMsg(errorData.error || 'Update failed', 'error');
            }
        } catch (err) { console.error(err); }
    };

    const handleDelete = async (id) => {
        try {
            await fetch(`${prodApi}/${id}`, { method: 'DELETE' });
            showMsg('Product removed.'); refreshCatalog();
        } catch (err) { console.error(err); }
    };

    return (
        <main className="dashboard-main">
            <section className="form-section">
                <h3>Add New Product</h3>
                <form className="product-form" onSubmit={handleCreate}>
                    <input name="name" required placeholder="Product Name" />
                    <input name="description" required placeholder="Description" />
                    
                    {/* ADDED CATEGORY SELECT DROP-DOWN ELEMENT */}
                    <select name="category" required>
                        <option value="">Select Category...</option>
                        {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>

                    <input name="price" type="number" step="any" required placeholder="Price (ILS)" />
                    <input name="imageUrl" required placeholder="Image URL" />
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
                                    
                                    {/* ADDED CATEGORY DROP-DOWN FOR THE EDIT MODE WINDOW */}
                                    <select value={editData.category} onChange={e => setEditData({...editData, category: e.target.value})}>
                                        {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>

                                    <input type="number" step="any" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} />
                                    <button onClick={() => handleUpdate(p.id)} className="btn-primary">Save</button>
                                    <button onClick={() => setEditingId(null)} className="btn-secondary">Cancel</button>
                                </div>
                            ) : (
                                <>
                                    <img src={p.imageUrl} className="product-image" alt={p.name} onError={e => e.target.src='https://placehold.co/150'} />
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
                    ))}
                </div>
            </section>
        </main>
    );
}

export default ProductManagementSection;