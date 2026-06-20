import React from 'react';

// Displays the user's previous orders inside the Profile page
function OrderHistory({ orders }) {
    return (
        <div className="text-start">
            {/* Empty state when the user has no orders */}
            {(!orders || orders.length === 0) ? (
                <div className="text-center py-5 border rounded-3 bg-light empty-orders-box">
                    <i className="bi bi-box-seam empty-orders-icon"></i>
                    <p className="text-secondary m-0">
                        No past orders discovered on this profile.
                    </p>
                </div>
            ) : (
                <div className="d-flex flex-column gap-4 max-width-orders">
                    {orders.map((order) => {
                        // Calculate the total price of the current order
                        const totalPrice = Array.isArray(order.items)
                            ? order.items.reduce(
                                  (sum, item) =>
                                      sum +
                                      item.price * (item.quantity || 1),
                                  0
                              )
                            : 0;

                        return (
                            <div
                                key={order.id}
                                className="wolt-order-row pb-4 border-bottom"
                            >
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        {/* Short order identifier */}
                                        <h4 className="fw-bold text-light fs-5 mb-1">
                                            Order #{order.id.slice(0, 8)}
                                        </h4>

                                        {/* Full order identifier */}
                                        <p className="text-secondary small mb-2">
                                            Order ID: {order.id}
                                        </p>

                                        {/* Ordered items and quantities */}
                                        <p className="text-light small mb-0">
                                            {order.items.map((item) =>
                                                `${item.quantity || 1}x ${item.name}`
                                            ).join(', ')}
                                        </p>
                                    </div>

                                    <div className="text-end">
                                        {/* Total order price */}
                                        <span className="profile-order-price fw-bold d-block fs-5">
                                            {totalPrice.toFixed(2)} ILS
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default OrderHistory;