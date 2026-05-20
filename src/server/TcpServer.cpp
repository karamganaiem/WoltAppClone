#include "TcpServer.h"
#include <sys/socket.h>
#include <netinet/in.h>
#include <unistd.h>
#include <stdexcept>
#include <cstring>
#include <iostream>

TcpServer::TcpServer(int port) : port(port), serverSocket(-1), clientSocket(-1) {}

TcpServer::~TcpServer() {
    // Gracefully close sockets if they are open
    if (clientSocket >= 0) {
        close(clientSocket);
    }
    if (serverSocket >= 0) {
        close(serverSocket);
    }
}

// Configures the underlying OS socket framework and puts the system in a passive listening state
void TcpServer::start() {
    // 1. Create the TCP socket
    serverSocket = socket(AF_INET, SOCK_STREAM, 0);
    if (serverSocket < 0) {
        throw std::runtime_error("Failed to create socket");
    }

    // Allow port reuse to prevent "Address already in use" errors during rapid testing
    int opt = 1;
    if (setsockopt(serverSocket, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt)) < 0) {
        throw std::runtime_error("Failed to set socket options");
    }

    // 2. Configure server address structure
    struct sockaddr_in serverAddr;
    std::memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = INADDR_ANY; // Bind to any local IP
    serverAddr.sin_port = htons(port);       // Convert port to network byte order

    // 3. Bind the socket to the port
    if (bind(serverSocket, (struct sockaddr*)&serverAddr, sizeof(serverAddr)) < 0) {
        throw std::runtime_error("Failed to bind to port " + std::to_string(port));
    }

    // 4. Start listening for incoming connections
    if (listen(serverSocket, 1) < 0) {
        throw std::runtime_error("Failed to listen on socket");
    }
}

// Halts execution path to await and establish a dedicated connection channel with a client
void TcpServer::acceptClient() {
    struct sockaddr_in clientAddr;
    socklen_t clientLen = sizeof(clientAddr);

    // Block and wait for a client to connect
    clientSocket = accept(serverSocket, (struct sockaddr*)&clientAddr, &clientLen);
    
    if (clientSocket < 0) {
        throw std::runtime_error("Failed to accept client connection");
    }
}

// Returns the parent server socket descriptor reference
int TcpServer::getServerSocket() const {
    return serverSocket;
}

// Returns the dedicated active client connection stream descriptor reference
int TcpServer::getClientSocket() const {
    return clientSocket;
}