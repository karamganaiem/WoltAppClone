/**
 * A pure JavaScript base64 decoder requiring zero external npm installations.
 * Replaces the browser-native 'atob()' function inside mobile JS environments.
 */
function charsAtob(input) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    let str = input.replace(/=+$/, '');
    let output = '';

    if (str.length % 4 === 1) {
        throw new Error("'atob' failed: The string to be decoded is not correctly encoded.");
    }

    for (let bc = 0, bs = 0, rbc, idx = 0; rbc = str.charAt(idx++); ~rbc && (bs = bc % 4 ? bs * 64 + rbc : rbc, bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0) {
        rbc = chars.indexOf(rbc);
    }

    return output;
}

/**
 * Extracts and parses the profile payload metrics embedded within an active backend JWT token string.
 */
export function readProfileFromAuthToken(token) {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const decodedString = charsAtob(base64); 
        const payload = JSON.parse(decodedString);
        const role = payload.role || 'user';

        return {
            id: payload.id || payload._id, 
            username: payload.username,
            email: payload.email || null,
            phonenumber: payload.phonenumber || null,
            role,
            profileImage: payload.profileImage || null,
            isAdmin: role === 'admin' || role === 'restaurant admin' || role === 'restaurantOwner',
            latitude: payload.latitude ?? null,
            longitude: payload.longitude ?? null,
        };
    } catch (error) {
        console.error("Token decoding failure:", error);
        return null;
    }
}