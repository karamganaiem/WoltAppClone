const crypto = require('crypto');

const SECRET = 'woltapp-dev-secret';

// Encodes an object using Base64URL format
const base64url = (input) => {
    return Buffer.from(JSON.stringify(input))
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
};

// Creates an HMAC-SHA256 signature
const sign = (data) => {
    return crypto
        .createHmac('sha256', SECRET)
        .update(data)
        .digest('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
};

// Generates a JWT token from the provided payload
const createToken = (payload) => {
    const header = {
        alg: 'HS256',
        typ: 'JWT'
    };

    const encodedHeader = base64url(header);
    const encodedPayload = base64url(payload);
    const signature = sign(`${encodedHeader}.${encodedPayload}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
};

// Extracts and decodes the JWT payload
const decodeToken = (token) => {
    const parts = token.split('.');

    if (parts.length !== 3) {
        return null;
    }

    const payload = parts[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

    return JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
};

module.exports = {
    createToken,
    decodeToken
};