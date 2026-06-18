import React from 'react';

function OrderHistory({ orders }) {
  return (
    <div className="text-start">
      {(!orders || orders.length === 0) ? (
        <div className="text-center py-5 border rounded-3 bg-light empty-orders-box">
          <i className="bi bi-box-seam empty-orders-icon"></i>
          <p className="text-secondary m-0">No past orders discovered on this profile.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4 max-width-orders">
          {orders.map((order) => (
            <div key={order._id || order.id} className="wolt-order-row pb-4 border-bottom">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h4 className="fw-bold text-dark fs-5 mb-1">
                    {order.restaurantName || `Restaurant order`}
                  </h4>
                  <p className="text-secondary small mb-2">
                    {order.date || 'Recent Date'} • {order._id || order.id}
                  </p>
                  <p className="text-muted small mb-0">
                    {Array.isArray(order.items) 
                      ? order.items.map(item => `${item.quantity || 1}x ${item.name}`).join(', ') 
                      : order.items}
                  </p>
                </div>
                <div className="text-end">
                  <span className="profile-order-price fw-bold d-block fs-5">
                    {(order.totalPrice || order.price || 0).toFixed(2)} ILS
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;