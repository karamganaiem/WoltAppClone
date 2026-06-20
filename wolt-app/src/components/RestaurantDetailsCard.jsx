import React, { useState } from 'react';

function RestaurantDetailsCard({ restaurant, isEditing, setIsEditing, onUpdate, onDelete, categories }) {
    const [editData, setEditData] = useState(restaurant);
    const [fileToUpload, setFileToUpload] = useState(null); // Local state container tracking the raw laptop file payload

    const handleSaveClick = () => {
        // Passes back the text modifications bundle and the binary file to AdminDashboard's handleUpdateRestaurant
        onUpdate(editData, fileToUpload);
        setFileToUpload(null); // Reset the local file tracker state slot
    };

    const handleCancelClick = () => {
        setIsEditing(false);
        setFileToUpload(null); // Clear selected file state if editing is canceled
    };

    return (
        <div className="restaurant-info-card">
            {isEditing ? (
                <div className="restaurant-edit-form">
                    <input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} />
                    <input value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} />
                    
                    <select value={editData.category} onChange={e => setEditData({...editData, category: e.target.value})}>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    
                    {/* ENFORCED LAPTOP FILE PICKER FOR UPDATES */}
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
                <>
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="restaurant-banner" onError={(e) => e.target.src = 'https://placehold.co/700x180'} />
                    <div className="restaurant-details">
                        <h3>{restaurant.name}</h3>
                        <p>{restaurant.description} — <strong>{restaurant.category}</strong></p>
                    </div>
                    <div className="restaurant-card-actions">
                        <button className="btn-secondary" onClick={() => { setEditData(restaurant); setIsEditing(true); }}>Edit</button>
                        <button className="btn-danger" onClick={onDelete}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default RestaurantDetailsCard;