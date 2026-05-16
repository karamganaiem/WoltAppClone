#ifndef TCP_SERVER_H
#define TCP_SERVER_H

/**
 * Handles the core TCP server infrastructure.
 * Responsible for socket creation, binding, listening,
 * and managing a single persistent client connection.
 */
class TcpServer {
private:
    int port;
    int serverSocket;
    int clientSocket;

public:
    /**
     * Constructor
     * Initializes the server with the given port, but does not start it yet.
     * * @param port The port number to bind to.
     */
    explicit TcpServer(int port);

    /**
     * Destructor
     * Ensures both the server and client sockets are cleanly closed when 
     * the server shuts down.
     */
    ~TcpServer();

    /**
     * Creates the TCP socket, binds it to the configured port, 
     * and sets it to the listen state[cite: 3].
     * Throws a std::runtime_error if any socket operation fails.
     */
    void start();

    /**
     * Blocks and waits to accept a single incoming client connection[cite: 5].
     * Throws a std::runtime_error if the accept operation fails.
     */
    void acceptClient();

    // --- Getters for Testing and Dependency Injection ---

    /**
     * Returns the server socket file descriptor.
     * Primarily used for unit testing to verify successful creation.
     */
    int getServerSocket() const;

    /**
     * Returns the client socket file descriptor.
     * Used to pass the connection into the I/O reader/writer abstractions.
     */
    int getClientSocket() const;
};

#endif // TCP_SERVER_H