const net = require('net');

// Read from Docker environment variables, but fall back to local testing defaults
const TCP_PORT = process.env.CPP_SERVER_PORT || 12345; 
const TCP_HOST = process.env.CPP_SERVER_HOST || '127.0.0.1';

const client = new net.Socket();

function connectToServer() {
    client.connect(TCP_PORT, TCP_HOST, () => {
        console.log(`[TCP BRIDGE] Connected to C++ Recommendation Server at ${TCP_HOST}:${TCP_PORT}`);
    });
}

client.on('error', (err) => {
    console.error('[TCP BRIDGE] Server Connection Error:', err.message);
});

// Create a Promise wrapper to send commands to the C++ server
function sendCommand(command) {
    return new Promise((resolve, reject) => {
        // Prepare a one time listener for the server's response
        const onData = (data) => {
            // Clean up listeners so they don't stack up on the persistent socket
            client.removeListener('data', onData);
            client.removeListener('error', onError);
            
            // Resolve the string response
            resolve(data.toString().trim());
        };

        const onError = (err) => {
            client.removeListener('data', onData);
            client.removeListener('error', onError);
            reject(err);
        };

        client.on('data', onData);
        client.on('error', onError);

        // Send the command
        client.write(command + '\n');
    });
}

module.exports = {
    connectToServer,
    sendCommand
};