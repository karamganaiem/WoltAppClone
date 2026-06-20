import React, { useState, useEffect } from 'react';

const BACKEND_URL = 'http://localhost:3000';

function RestaurantDetailsCard({ restaurant, isEditing, setIsEditing, onUpdate, onDelete, categories }) {
    const [editData, setEditData] = useState(restaurant || {});
    const [fileToUpload, setFileToUpload] = useState(null); 

    // Synchronize inner state whenever the parent restaurant object changes asynchronously
    useEffect(() => {
        if (restaurant) {
            setEditData(restaurant);
        }
    }, [restaurant]);

    // Build the multipart/form-data payload with the updated fields and optional file upload
    const handleSaveClick = () => {
        const formData = new FormData();
        
        // Use edited data if available; otherwise, fall back to current values
        formData.append('name', editData.name || restaurant?.name || '');
        formData.append('description', editData.description || restaurant?.description || '');
        formData.append('category', editData.category || restaurant?.category || '');
        
        // Append binary file if a new image asset was selected
        if (fileToUpload) {
            formData.append('imageFile', fileToUpload);
        }

        onUpdate(formData);
        setFileToUpload(null); 
    };

    // Revert form state changes and exit edit mode smoothly
    const handleCancelClick = () => {
        setIsEditing(false);
        setEditData(restaurant || {});
        setFileToUpload(null); 
    };

    // Resolve static banner asset path against backend or placeholder fallback
    const restBannerUrl = restaurant?.imageUrl
        ? (restaurant.imageUrl.startsWith('http') ? restaurant.imageUrl : `${BACKEND_URL}/${restaurant.imageUrl}`)
        : 'https://placehold.co/700x180';

    return (
        <div className="restaurant-info-card">
            {isEditing ? (
                /* EDIT MODE FORM INTERFACE */
                <div className="restaurant-edit-form">
                    <input 
                        value={editData.name || ''} 
                        onChange={e => setEditData({ ...editData, name: e.target.value })} 
                        placeholder="Restaurant Name"
                    />
                    <input 
                        value={editData.description || ''} 
                        onChange={e => setEditData({ ...editData, description: e.target.value })} 
                        placeholder="Description"
                    />
                    
                    <select 
                        value={editData.category || ''} 
                        onChange={e => setEditData({ ...editData, category: e.target.value })}
                    >
                        <option value="">Select Category...</option>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={e => setFileToUpload(e.target.files[0])} 
                    />
                    
                    <div className="restaurant-edit-actions">
                        <button onClick={handleCancelClick} className="btn-secondary">Cancel</button>
                        <button onClick={handleSaveClick} className="btn-primary">Save</button>
                    </div>
                </div>
            ) : (
                /* DISPLAY VIEW MODE CARD */
                <>
                    <img 
                        src={restBannerUrl} 
                        alt={restaurant?.name} 
                        className="restaurant-banner" 
                        onError={(e) => { e.target.src = 'https://placehold.co/700x180'; }} 
                    />
                    
                    <div className="restaurant-details">
                        <h3>{restaurant?.name}</h3>
                        <p>{restaurant?.description} — <strong>{restaurant?.category}</strong></p>
                    </div>
                    
                    <div className="restaurant-card-actions">
                        <button 
                            className="btn-secondary" 
                            onClick={() => { setEditData(restaurant || {}); setIsEditing(true); }}
                        >
                            Edit
                        </button>
                        <button className="btn-danger" onClick={onDelete}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default RestaurantDetailsCard;