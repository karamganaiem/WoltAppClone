import './CartSidebar.css';
import { useCart } from '../context/CartContext';

function CartSidebar({ isOpen, onClose }) {
    const {
        cartItems,
        removeFromCart,
        clearCart
    } = useCart();

    // Calculate the total price of all items currently in the cart
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Do not render the sidebar when it is closed
    if (!isOpen) {
        return null;
    }

    // Create a new order and clear the cart upon successful checkout
    const handleCheckout = async () => {
        try {
            const user = JSON.parse(
                localStorage.getItem('user_session')
            );

            const response = await fetch(
                'http://localhost:3000/api/orders',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'user-id': user.id
                    },
                    body: JSON.stringify({
                        items: cartItems
                    })
                }
            );

            if (!response.ok) {
                throw new Error('Failed to create order');
            }

            // Reset cart state after successful order creation
            clearCart();
            onClose();

            alert('Order placed successfully!');
        }
        catch (error) {
            console.error(error);
            alert('Checkout failed');
        }
    };

    return (
        <>
            {/* Overlay closes the sidebar when clicked */}
            <div
                className="cart-overlay"
                onClick={onClose}
            />

            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2>Your Order</h2>

                    <button
                        className="cart-close-btn"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>

                <div className="cart-items">
                    {/* Display empty cart message when no items exist */}
                    {cartItems.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        cartItems.map(item => (
                            <div
                                key={item.id}
                                className="cart-item"
                            >
                                <div>
                                    <strong>{item.name}</strong>
                                    <p>
                                        ₪{item.price} × {item.quantity}
                                    </p>
                                </div>

                                {/* Remove a specific item from the cart */}
                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    {/* Display current cart total */}
                    <h3>
                        Total: ₪{totalPrice}
                    </h3>

                    {/* Remove all items from the cart */}
                    <button
                        className="clear-cart-btn"
                        onClick={clearCart}
                    >
                        Clear Cart
                    </button>

                    {/* Submit the current cart as an order */}
                    <button
                        className="checkout-btn"
                        onClick={handleCheckout}
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </>
    );
}

export default CartSidebar;