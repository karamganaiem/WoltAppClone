#include "SocketOutput.h"
#include <sys/socket.h>  // FOR send()
#include <stdexcept>     // FOR std::runtime_error
#include <string>

SocketOutput::SocketOutput(int socket) : clientSocket(socket) {}

void SocketOutput::write(const std::string& text) {
    if (clientSocket < 0) {
        throw std::runtime_error("Invalid socket for output");
    }

    // Append newline to the message
    std::string fullMessage = text + "\n";

    // send() returns the number of bytes successfully sent
    ssize_t bytesSent = send(clientSocket, fullMessage.c_str(), fullMessage.length(), 0);

    if (bytesSent < 0) {
        throw std::runtime_error("Failed to send data to client");
    }
}