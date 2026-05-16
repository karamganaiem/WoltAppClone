#ifndef SOCKET_CONNECTION_READER_H
#define SOCKET_CONNECTION_READER_H

#include "standardOutput/IConnectionReader.h"
#include <string>
#include <vector>

/**
 * Concrete implementation of IConnectionReader for TCP Sockets.
 * Reads data byte-by-byte to handle the streaming nature of TCP.
 */
class SocketConnectionReader : public IConnectionReader {
private:
    int clientSocket;
    
public:
    /**
     * Constructor
     * @param socket The file descriptor for the active client connection.
     */
    explicit SocketConnectionReader(int socket);

    /**
     * Reads from the socket until a newline character (\n) is encountered.
     * @return The complete line as a string (excluding the newline).
     * @throws std::runtime_error if the connection is lost or an error occurs.
     */
    std::string readLine() override;
};

#endif