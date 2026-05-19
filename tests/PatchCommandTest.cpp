#include <gtest/gtest.h>
#include <vector>
#include <string>
#include <fstream>
#include <filesystem>

#include "../src/commands/PostCommand.h"
#include "../src/commands/PatchCommand.h"
#include "../src/dataManager/DataManager.h"

using namespace std;
namespace fs = std::filesystem;

//
// =========================
// SANITY TESTS
// =========================
//

/**
 * Test: Updating an existing user with multiple new products.
 *
 * Scenario:
 * - User is created using POST
 * - PATCH is used to add multiple products
 *
 * Expected:
 * - Response is "204 No Content"
 */
TEST(PatchCommandTest, UpdatesExistingUserSuccessfully) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    PatchCommand patchCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    string result =
        patchCmd.execute({"PATCH", "1", "101", "102"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

/**
 * Test: Adding a single product using PATCH.
 *
 * Scenario:
 * - User exists in system
 * - One product is added via PATCH
 *
 * Expected:
 * - Response is "204 No Content"
 */
TEST(PatchCommandTest, AddsSingleProductSuccessfully) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    PatchCommand patchCmd(dm);

    postCmd.execute({"POST", "2", "100"});

    string result =
        patchCmd.execute({"PATCH", "2", "200"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

//
// =========================
// NEGATIVE TESTS
// =========================
//

/**
 * Test: PATCH request for a non-existing user.
 *
 * Expected:
 * - Returns "404 Not Found"
 */
TEST(PatchCommandTest, ReturnsNotFoundForMissingUser) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PatchCommand patchCmd(dm);

    string result =
        patchCmd.execute({"PATCH", "10", "100"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

/**
 * Test: Invalid PATCH input (missing arguments).
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
TEST(PatchCommandTest, ReturnsBadRequestForInvalidInput) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PatchCommand patchCmd(dm);

    string result =
        patchCmd.execute({"PATCH"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

/**
 * Test: Missing product list in PATCH request.
 *
 * Expected:
 * - Returns "400 Bad Request"
 */
TEST(PatchCommandTest, ReturnsBadRequestWhenMissingProducts) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PatchCommand patchCmd(dm);

    string result =
        patchCmd.execute({"PATCH", "1"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

//
// =========================
// EDGE CASE TESTS
// =========================
//

/**
 * Test: Large PATCH request with many products.
 *
 * Scenario:
 * - User is updated with a large number of products
 *
 * Expected:
 * - Operation succeeds with "204 No Content"
 */
TEST(PatchCommandTest, HandlesLargeUpdateRequest) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    PatchCommand patchCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    vector<string> args = {
        "PATCH", "1",
        "1","2","3","4","5",
        "6","7","8","9","10"
    };

    string result = patchCmd.execute(args);

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

/**
 * Test: Duplicate products in PATCH request.
 *
 * Scenario:
 * - Same product is provided multiple times
 *
 * Expected:
 * - System handles duplicates gracefully
 * - Returns success response
 */
TEST(PatchCommandTest, AllowsDuplicateProductsGracefully) {
    string file = "test_patch.txt";
    ofstream(file).close();

    DataManager dm(file);

    PostCommand postCmd(dm);
    PatchCommand patchCmd(dm);

    postCmd.execute({"POST", "3", "200"});

    string result =
        patchCmd.execute({"PATCH", "3", "100", "100"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}