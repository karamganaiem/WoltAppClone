#include <gtest/gtest.h>
#include "../src/server/TcpServer.h" 

// Test User Story 1.1: TCP Socket Creation and Binding
TEST(TcpServerTest, InitializationAndBinding) {
    // Choose a random high port for testing to avoid conflicts
    int testPort = 54321; 
    
    // Create the server instance
    TcpServer server(testPort);
    
    // The server should start without throwing any exceptions
    EXPECT_NO_THROW({
        server.start();
    });

    // Verify the socket was actually created (descriptor should be > 0)
    EXPECT_GT(server.getServerSocket(), 0);
}