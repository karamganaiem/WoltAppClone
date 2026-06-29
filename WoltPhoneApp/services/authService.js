const API_URL = 'http://10.0.2.2:3000/api';

export async function loginUser(username, password) {
    const response = await fetch(`${API_URL}/tokens`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username,
            password,
        }),
    });

    return response;
}