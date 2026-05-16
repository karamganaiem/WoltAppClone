#include "server/SocketConnectionReader.h"
#include <sys/socket.h>
#include <unistd.h>
#include <stdexcept>

SocketConnectionReader::SocketConnectionReader(int socket) : clientSocket(socket) {}

std::string SocketConnectionReader::readLine() {
    std::string line;
    char buffer;
    ssize_t bytesRead;

    // Read one byte at a time until we find a newline
    while (true) {
        bytesRead = recv(clientSocket, &buffer, 1, 0);

        if (bytesRead == 0) {
            // User Story 1.2: Connection closed by client
            throw std::runtime_error("Client disconnected");
        }

        if (bytesRead < 0) {
            // Socket error
            throw std::runtime_error("Read error from socket");
        }

        // Stop if we hit a newline character
        if (buffer == '\n') {
            break;
        }

        // Windows compatibility: ignore Carriage Return (\r)
        if (buffer != '\r') {
            line += buffer;
        }
    }

    return line;
}