import { createContext, useContext, useState } from 'react';

// Global cart context
const CartContext = createContext();

export function CartProvider({ children }) {
    // Cart items state
    const [cartItems, setCartItems] = useState([]);

    // Add product to cart
    const addToCart = (product) => {
    setCartItems(prev => {
        const existingItem = prev.find(
            item => item.id === product.id
        );

        if (existingItem) {
            return prev.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        }

        return [
            ...prev,
            {
                ...product,
                quantity: 1
            }
        ];
    });
};

    // Remove a single quantity from cart
    const removeFromCart = (productId) => {
        setCartItems(prev =>
            prev.flatMap(item => {
                if (item.id !== productId) {
                    return item;
                }

                if (item.quantity > 1) {
                    return {
                        ...item,
                        quantity: item.quantity - 1
                    };
                }

                return [];
            })
        );
    };

    // Empty the entire cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Number of items currently in cart
    const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                clearCart,
                totalItems
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// Custom hook for accessing cart context
export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart must be used inside CartProvider');
    }

    return context;
}