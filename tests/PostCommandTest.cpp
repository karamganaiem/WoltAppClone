#include <gtest/gtest.h>
#include <vector>
#include <string>
#include <fstream>
#include <filesystem>

#include "../src/commands/PostCommand.h"
#include "../src/dataManager/DataManager.h"

using namespace std;
namespace fs = std::filesystem;

//
// =========================
// Positive Tests
// =========================
//

TEST(PostCommandTest, CreatesNewUserSuccessfully) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "1", "100", "101"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "201 Created\n");

    fs::remove(file);
}

TEST(PostCommandTest, CreatesUserWithSingleProduct) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "2", "500"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "201 Created\n");

    fs::remove(file);
}

//
// =========================
// Negative Tests
// =========================
//

TEST(PostCommandTest, ReturnsBadRequestOnMissingArguments) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {"POST"};

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

TEST(PostCommandTest, ReturnsBadRequestWhenMissingProducts) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "1"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

TEST(PostCommandTest, ReturnsBadRequestIfUserAlreadyExists) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "1", "100"
    };

    postCmd.execute(args);
    string result = postCmd.execute(args);

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

TEST(PostCommandTest, ReturnsBadRequestIfUserIdIsInvalid) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "abc", "100"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

//
// =========================
// Edge Case Tests
// =========================
//

TEST(PostCommandTest, HandlesLargeNumberOfProducts) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "5",
        "100","200","300","400","500",
        "600","700","800","900","100"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "201 Created\n");

    fs::remove(file);
}

TEST(PostCommandTest, HandlesNumericUserId) {
    string file = "test_post.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);

    vector<string> args = {
        "POST", "10", "100"
    };

    string result = postCmd.execute(args);

    EXPECT_EQ(result, "201 Created\n");

    fs::remove(file);
}