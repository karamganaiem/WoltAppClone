import React from 'react';

function PersonalInfo({ user, getInitials }) {
  const BACKEND_URL = 'http://localhost:3000';

  // Format image path: Map local relative paths to absolute backend uploads safely
  const userImage = user?.profileImage 
    ? (user.profileImage.startsWith('http') ? user.profileImage : `${BACKEND_URL}/${user.profileImage}`)
    : null;

  return (
    <div className="row g-5 align-items-start text-start">
      
      {/* PROFILE IMAGE VIEW AREA */}
      <div className="col-12 col-sm-auto text-center">
        <div className="profile-avatar-wrapper position-relative mx-auto mb-2">
          
          {/* Main User Avatar Image */}
          {userImage && (
            <img 
              src={userImage} 
              alt={user.username} 
              className="profile-avatar-img" 
              onError={(e) => {
                // If static disk image fails to load, hide it and display the adjacent initials container
                e.target.style.display = 'none';
                const fallbackElement = e.target.nextSibling;
                if (fallbackElement) fallbackElement.style.display = 'flex';
              }}
            />
          )}

          {/* Fallback Initials Circle (Visible immediately if userImage is missing, or unhidden via onError) */}
          <div 
            className="profile-avatar-fallback" 
            style={userImage ? { display: 'none' } : undefined}
          >
            {getInitials(user?.username)}
          </div>

        </div>
      </div>

      {/* USER SCHEMA PROPERTY FIELDS MAPPING */}
      <div className="col-12 col-sm">
        <h2 className="fw-bold fs-4 mb-4 text-capitalize">
          {user?.username || 'Account Identity'}
        </h2>
        
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {/* Email Information Block */}
          <div>
            <label className="profile-info-label">Email Address</label>
            <div className="profile-info-value">{user?.email || 'Not Specified'}</div>
          </div>

          {/* Contact Information Block */}
          <div>
            <label className="profile-info-label">Phone Number</label>
            <div className="profile-info-value">{user?.phonenumber || 'Not Specified'}</div>
          </div>

          {/* Username Identity Block */}
          <div>
            <label className="profile-info-label">Registered Username</label>
            <div className="profile-info-value">{user?.username || 'Not Specified'}</div>
          </div>

          {/* RBAC Privilege Authorization Block */}
          <div>
            <label className="profile-info-label">Account Role Privilege</label>
            <div className="profile-info-value text-capitalize">{user?.role || 'Customer'}</div>
          </div>

          {/* Geolocation Coordinate Mappings */}
          <div>
            <label className="profile-info-label">Geolocation Latitude</label>
            <div className="profile-info-value">
              {user?.latitude !== undefined && user?.latitude !== null ? user.latitude : 'No Coordinates'}
            </div>
          </div>

          <div>
            <label className="profile-info-label">Geolocation Longitude</label>
            <div className="profile-info-value">
              {user?.longitude !== undefined && user?.longitude !== null ? user.longitude : 'No Coordinates'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default PersonalInfo;