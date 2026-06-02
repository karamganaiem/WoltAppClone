const net = require('net');

// Configuration for the C++ server
const HOST = process.env.CPP_SERVER_HOST || '127.0.0.1';
const PORT = process.env.CPP_SERVER_PORT || 12345;

const client = new net.Socket();

const connectToServer = () => {
    client.connect(PORT, HOST, () => {
        console.log(`Connected to Server at ${HOST}:${PORT}`);
    });
};

// Handle incoming data from C++
client.on('data', (data) => {
    console.log('Received from server:', data.toString());
});

// Handle errors and disconnections
client.on('close', () => {
    console.log('TCP connection closed');
});

client.on('error', (err) => {
    console.error('TCP Error:', err.message);
});

// Function to send data to the C++ side
const sendData = (data) => {
    if (client.writable) {
        client.write(data);
    } else {
        console.error('Cannot send data: Socket not writable');
    }
};

module.exports = {
    connectToServer,
    sendData
};