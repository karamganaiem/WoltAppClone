// Automatically attaches the JWT token to authenticated requests
export async function authFetch(url, options = {}) {
    const token = localStorage.getItem('token');

    const headers = {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`
    };

    return fetch(url, {
        ...options,
        headers
    });
}