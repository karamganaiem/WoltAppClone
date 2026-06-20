import React, { useState, useEffect } from 'react';
import PersonalInfo from '../components/PersonalInfo';
import OrderHistory from '../components/OrderHistory';
import './ProfilePage.css';

function ProfilePage() {
  // Core state management trackers
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. DUAL EXTRACTION RESOURCE LIFECYCLE DISPATCHER
  useEffect(() => {
    const fetchProfileAndOrders = async () => {
      const token = localStorage.getItem('token');
      const sessionData = localStorage.getItem('user_session');

      // Client-side authentication gatekeeper check
      if (!token || !sessionData) {
        setError('Please sign in to view your profile settings.');
        setLoading(false);
        return;
      }

      const parsedSession = JSON.parse(sessionData);

      if (!parsedSession.id) {
        setError('Please sign in again to view your profile settings.');
        setLoading(false);
        return;
      }

      try {
        // Pipeline A: Retrieve clean user profile records
        const profileResponse = await fetch(`http://localhost:3000/api/users/${parsedSession.id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (profileResponse.status === 200) {
          const profileData = await profileResponse.json();
          // Exclude sensitive credentials safely before initializing internal UI view states
          const { password, ...safeProfile } = profileData;
          setUser(safeProfile);
        } else {
          // Fallback to active localStorage session parameters upon network rejection
          setUser(parsedSession);
        }

        // Pipeline B: Extract specific customer historical context records
        const ordersResponse = await fetch('http://localhost:3000/api/orders', {
          method: 'GET',
          headers: {
            'user-id': parsedSession.id,
            'Content-Type': 'application/json',
          },
        });

        if (ordersResponse.status === 200) {
          const ordersData = await ordersResponse.json();
          setOrders(ordersData);
        }
      } catch (err) {
        // Resiliently fallback to standard session data if server throws exceptions
        setUser(parsedSession);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndOrders();
  }, []);

  // 2. LIFECYCLE CONDITION LOADING STATE VIEW
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );
  }

  // 3. RETRIEVAL REJECTION OR AUTH FAILURE VIEW
  if (error || !user) {
    return (
      <div className="container py-5 text-center">
        <p className="text-secondary">{error || 'Failed to load user profile.'}</p>
      </div>
    );
  }

  // Utility to slice placeholder text variables into initials for letter avatar frames
  const getInitials = (username) => {
    if (!username) return 'U';
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div className="profile-container container py-5">
      <h1 className="profile-main-title fw-bold text-start mb-4">Profile</h1>

      {/* Segmented Sub-view Tab Toggles */}
      <div className="profile-tabs-nav d-flex border-bottom mb-5">
        <button 
          className={`tab-nav-btn ${activeTab === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveTab('personal')}
        >
          Personal info
        </button>
        <button 
          className={`tab-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Order history
        </button>
      </div>

      {/* Conditional Sub-View Render Workspace Routing */}
      {activeTab === 'personal' ? (
        <PersonalInfo 
          user={user} 
          getInitials={getInitials} 
        />
      ) : (
        <OrderHistory orders={orders} />
      )}
    </div>
  );
}

export default ProfilePage;