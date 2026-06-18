import React, { useState, useEffect } from 'react';
import PersonalInfo from '../components/PersonalInfo';
import OrderHistory from '../components/OrderHistory';
import './ProfilePage.css';

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfileAndOrders = async () => {
      const token = localStorage.getItem('token');
      const sessionData = localStorage.getItem('user_session');

      if (!token || !sessionData) {
        setError('Please sign in to view your profile settings.');
        setLoading(false);
        return;
      }

      const parsedSession = JSON.parse(sessionData);

      try {
        // 1. Fetch live profile details from the server API using the username
        const profileResponse = await fetch(`http://localhost:3000/api/users/${parsedSession.username}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (profileResponse.status === 200) {
          const profileData = await profileResponse.json();
          setUser(profileData);
        } else {
          // Fallback to local session parameters if API request fails
          setUser(parsedSession);
        }

        // 2. Fetch past order history from the server API
        const ordersResponse = await fetch('http://localhost:3000/api/orders', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (ordersResponse.status === 200) {
          const ordersData = await ordersResponse.json();
          setOrders(ordersData);
        }

      } catch (err) {
        console.error('Error fetching data from server:', err);
        setUser(parsedSession);
      } finally {
        // Fixed: Changed from "chunks" to "finally" to clean up loading states correctly
        setLoading(false);
      }
    };

    fetchProfileAndOrders();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="container py-5 text-center">
        <p className="text-secondary">{error || 'Failed to load user profile.'}</p>
      </div>
    );
  }

  const getInitials = (username) => {
    if (!username) return 'U';
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div className="profile-container container py-5">
      <h1 className="profile-main-title fw-bold text-start mb-4">Profile</h1>

      {/* Navigation Tabs */}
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

      {/* Render selected sub-component views */}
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