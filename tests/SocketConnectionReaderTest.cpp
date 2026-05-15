#include <gtest/gtest.h>
#include <sys/socket.h>
#include <unistd.h>
#include "../src/server/SocketConnectionReader.h"

class SocketConnectionReaderTest : public ::testing::Test {
protected:
    int sv[2]; // Socket pair: sv[0] is server-side, sv[1] is client-side

    void SetUp() override {
        // Create a local connected socket pair
        if (socketpair(AF_UNIX, SOCK_STREAM, 0, sv) < 0) {
            FAIL() << "Failed to create socket pair";
        }
    }

    void TearDown() override {
        close(sv[0]);
        close(sv[1]);
    }
};

// Test User Story 1.3: Successful line reading
TEST_F(SocketConnectionReaderTest, ReadsFullLine) {
    SocketConnectionReader reader(sv[0]);
    
    // Simulate a client sending a command
    const char* msg = "add item1 10\n";
    send(sv[1], msg, strlen(msg), 0);
    
    std::string result = reader.readLine();
    EXPECT_EQ(result, "add item1 10");
}

// Test User Story 1.2: Graceful handling of disconnection
TEST_F(SocketConnectionReaderTest, HandlesDisconnection) {
    SocketConnectionReader reader(sv[0]);
    
    // Close the "client" side immediately
    close(sv[1]);
    
    // readLine should detect the closed connection and throw an error or return empty
    // Depending on your choice ofUS 1.2 implementation:
    EXPECT_THROW({
        reader.readLine();
    }, std::runtime_error);
}