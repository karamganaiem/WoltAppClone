import './CartSidebar.css';
import { useCart } from '../context/CartContext';

function CartSidebar({ isOpen, onClose }) {
    const {
        cartItems,
        removeFromCart,
        clearCart
    } = useCart();

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (!isOpen) {
        return null;
    }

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
                    <h3>    
                        Total: ₪{totalPrice}
                    </h3>

                    <button
                        className="clear-cart-btn"
                        onClick={clearCart}
                    >
                        Clear Cart
                    </button>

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