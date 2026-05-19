#include <gtest/gtest.h>
#include <vector>
#include <string>
#include <fstream>
#include <filesystem>

#include "../src/commands/PostCommand.h"
#include "../src/commands/GetCommand.h"
#include "../src/dataManager/DataManager.h"

using namespace std;
namespace fs = std::filesystem;

/**
 * =========================
 * GetCommand Unit Tests
 * =========================
 *
 * These tests validate the behavior of GetCommand, which is responsible
 * for generating product recommendations based on user history.
 *
 * Each test:
 * - Creates a temporary database file
 * - Initializes DataManager and required commands
 * - Seeds data using POST commands
 * - Executes GET requests
 * - Verifies expected recommendation output
 * - Cleans up test artifacts
 */

//
// =========================
// Sanity Tests
// =========================
//

/**
 * Test: Basic recommendation retrieval.
 *
 * Scenario:
 * - Two users are inserted into the system
 * - A GET request is executed for user 1
 *
 * Expected:
 * - Response contains HTTP success header "200 Ok"
 */
TEST(GetCommandTest, ReturnsRecommendationsSuccessfully) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    GetCommand getCmd(dm);

    postCmd.execute({"POST", "1", "100", "101"});
    postCmd.execute({"POST", "2", "101", "102", "103"});

    string result =
        getCmd.execute({"GET", "1", "101"});

    EXPECT_NE(result.find("200 Ok\n\n"), string::npos);

    fs::remove(file);
}

/**
 * Test: Ensures recommendation output is not empty.
 *
 * Scenario:
 * - Two users share product overlap
 *
 * Expected:
 * - Response contains recommendation data
 */
TEST(GetCommandTest, ReturnsRecommendationContent) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    GetCommand getCmd(dm);

    postCmd.execute({"POST", "1", "100"});
    postCmd.execute({"POST", "2", "100", "200"});

    string result =
        getCmd.execute({"GET", "1", "100"});

    EXPECT_FALSE(result.empty());

    fs::remove(file);
}

/**
 * Test: Full dataset recommendation validation.
 *
 * Scenario:
 * - Large dataset of multiple users and products is created
 * - A GET request is executed on user 1
 *
 * Expected:
 * - Exact recommendation output matches expected result
 */
TEST(GetCommandTest, ReturnsExpectedRecommendationsForFullDataset) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    GetCommand getCmd(dm);


    postCmd.execute({"POST", "1", "100", "101", "102", "103"});
    postCmd.execute({"POST", "2", "101", "102", "104", "105", "106"});
    postCmd.execute({"POST", "3", "100", "104", "105", "107", "108"});
    postCmd.execute({"POST", "4", "101", "105", "106", "107", "109", "110"});
    postCmd.execute({"POST", "5", "100", "102", "103", "105", "108", "111"});
    postCmd.execute({"POST", "6", "100", "103", "104", "110", "111", "112", "113"});
    postCmd.execute({"POST", "7", "102", "105", "106", "107", "108", "109", "110"});
    postCmd.execute({"POST", "8", "101", "104", "105", "106", "109", "111", "114"});
    postCmd.execute({"POST", "9", "100", "103", "105", "107", "112", "113", "115"});
    postCmd.execute({"POST", "10", "100", "102", "105", "106", "107", "109", "110", "116"});


    string result =
        getCmd.execute({"GET", "1", "104"});

    // Expected output based on recommendation engine logic
    string expected =
        "200 Ok\n\n105 106 111 110 112 113 107 108 109 114\n";

    EXPECT_EQ(result, expected);

    fs::remove(file);
}

//
// =========================
// Negative Tests
// =========================
//

/**
 * Test: Request for a non-existing user.
 *
 * Expected:
 * - Returns "404 Not Found"
 */
TEST(GetCommandTest, ReturnsNotFoundForMissingUser) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    GetCommand getCmd(dm);

    string result =
        getCmd.execute({"GET", "3", "100"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

/**
 * Test: Missing required arguments.
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
TEST(GetCommandTest, ReturnsBadRequestOnInvalidInput) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    GetCommand getCmd(dm);

    string result =
        getCmd.execute({"GET"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

/**
 * Test: Missing product ID in request.
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
TEST(GetCommandTest, ReturnsBadRequestWhenMissingProduct) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    GetCommand getCmd(dm);

    string result =
        getCmd.execute({"GET", "1"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

//
// =========================
// Edge Case Tests
// =========================
//

/**
 * Test: User with minimal or no recommendation potential.
 *
 * Expected:
 * - Still returns valid response header "200 Ok"
 */
TEST(GetCommandTest, HandlesUserWithNoRecommendations) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    GetCommand getCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    string result =
        getCmd.execute({"GET", "1", "100"});

    EXPECT_NE(result.find("200 Ok\n\n"), string::npos);

    fs::remove(file);
}

/**
 * Test: Request with unknown product ID.
 *
 * Expected:
 * - System should still return a valid response (not crash or fail)
 */
TEST(GetCommandTest, HandlesUnknownProductGracefully) {
    string file = "test_get.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    GetCommand getCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    string result =
        getCmd.execute({"GET", "1", "999"});

    EXPECT_NE(result.find("200 Ok\n\n"), string::npos);

    fs::remove(file);
}