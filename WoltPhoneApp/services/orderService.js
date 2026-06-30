const API_URL = 'http://10.0.2.2:3000/api';

export async function createOrder(items, token, userId) {
    const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            'user-id': userId,
        },
        body: JSON.stringify({
            items,
        }),
    });


    return response;
}

export async function getOrders(token, userId) {
    const response = await fetch(`${API_URL}/orders`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`,
            'user-id': userId,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch orders');
    }

    return await response.json();
}