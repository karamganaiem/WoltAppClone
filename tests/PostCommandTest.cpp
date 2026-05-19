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
// PostCommand Unit Tests
// =========================
//
// These tests validate the behavior of PostCommand,
// which is responsible for creating new users and storing
// their associated product lists in the system.
//
// Each test:
// - Creates a temporary test file
// - Initializes DataManager and PostCommand
// - Executes POST requests with different inputs
// - Validates expected HTTP-style responses
// - Cleans up test files
//

//
// =========================
// POSITIVE TESTS
// =========================
//

/**
 * Test: Creating a new user with multiple products.
 *
 * Scenario:
 * - New user does not exist in the system
 * - POST request includes multiple product IDs
 *
 * Expected:
 * - Response is "201 Created"
 */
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

/**
 * Test: Creating a user with a single product.
 *
 * Scenario:
 * - POST request contains only one product ID
 *
 * Expected:
 * - Response is "201 Created"
 */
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
// NEGATIVE TESTS
// =========================
//

/**
 * Test: Missing required arguments.
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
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

/**
 * Test: Missing product list in request.
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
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

/**
 * Test: Attempting to create an already existing user.
 *
 * Scenario:
 * - Same POST request executed twice
 *
 * Expected:
 * - Second request returns "400 Bad Request"
 */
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

/**
 * Test: Invalid user ID format (non-numeric input).
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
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
// EDGE CASE TESTS
// =========================
//

/**
 * Test: Handling large number of product IDs.
 *
 * Scenario:
 * - User is created with many products in a single request
 *
 * Expected:
 * - Request succeeds with "201 Created"
 */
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

/**
 * Test: Valid numeric user ID.
 *
 * Scenario:
 * - User ID is numeric and valid
 *
 * Expected:
 * - User is created successfully
 */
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