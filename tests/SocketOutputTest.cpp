#include <gtest/gtest.h>
#include <sys/socket.h>
#include <unistd.h>
#include "../src/server/SocketOutput.h"

class SocketOutputTest : public ::testing::Test {
protected:
    int sv[2];

    void SetUp() override {
        if (socketpair(AF_UNIX, SOCK_STREAM, 0, sv) < 0) {
            FAIL() << "Failed to create socket pair";
        }
    }

    void TearDown() override {
        close(sv[0]);
        close(sv[1]);
    }
};

TEST_F(SocketOutputTest, SendsMessageCorrectly) {
    SocketOutput output(sv[0]);
    std::string testMsg = "Success";
    
    output.write(testMsg);

    // Read from the other side of the pair to verify
    char buffer[1024] = {0};
    read(sv[1], buffer, sizeof(buffer));
    
    EXPECT_STREQ(buffer, "Success\n");
}