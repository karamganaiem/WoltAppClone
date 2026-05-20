#ifndef SOCKET_OUTPUT_H
#define SOCKET_OUTPUT_H

#include "standardOutput/IOutput.h"
#include <string>

/**
 * Implements the IOutput interface to handle network data transmission.
 * Responsible for sending formatted text data directly over a connected 
 * client socket descriptor instead of the standard console.
 */
class SocketOutput : public IOutput {
private:
    int clientSocket;

public:
    /**
     * Constructor
     * Initializes the output handler with a specific client socket descriptor.
     * @param socket The file descriptor of the active client network connection.
     */
    explicit SocketOutput(int socket);

    /**
     * Overrides the virtual write method from the IOutput interface.
     * Transmits the provided string text across the network connection.
     * @param text The string message data to be sent to the client.
     */
    void write(const std::string& text) override;
}; 

#endif // SOCKET_OUTPUT_H