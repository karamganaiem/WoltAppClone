#include <gtest/gtest.h>
#include <vector>
#include <string>
#include <fstream>
#include <filesystem>

#include "../src/commands/PostCommand.h"
#include "../src/commands/PatchCommand.h"
#include "../src/commands/DeleteCommand.h"
#include "../src/dataManager/DataManager.h"

using namespace std;
namespace fs = std::filesystem;

/**
 * These tests verify the behavior of the DeleteCommand implementation.
 *
 * Each test follows this structure:
 * - Create a temporary test database file
 * - Initialize DataManager and required commands
 * - Execute operations (POST/PATCH/DELETE)
 * - Validate expected responses
 * - Clean up test file
 */

//
// =========================
// Sanity Tests
// =========================
//

/**
 * Test: Basic successful deletion of a product.
 *
 * Scenario:
 * - User is created with POST
 * - One product is deleted
 *
 * Expected:
 * - Command returns "204 No Content"
 */
TEST(DeleteCommandTest, DeletesProductsSuccessfully) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101"});

    string result = deleteCmd.execute({"DELETE", "1", "100"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

/**
 * Test: Deleting multiple products at once.
 *
 * Scenario:
 * - User is created with POST
 * - Additional products are added via PATCH
 * - Multiple products are deleted in one request
 *
 * Expected:
 * - Command returns "204 No Content"
 */
TEST(DeleteCommandTest, DeletesMultipleProductsSuccessfully) {
    string file = "test_delete_multi.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    PatchCommand patchCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101", "102"});
    patchCmd.execute({"PATCH", "1", "103"});

    string result = deleteCmd.execute({"DELETE", "1", "100", "101", "103"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

//
// =========================
// Negative Tests
// =========================
//

/**
 * Test: Deleting from a non-existent user.
 *
 * Expected:
 * - Command returns "404 Not Found"
 */
TEST(DeleteCommandTest, ReturnsNotFoundForUnknownUser) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    DeleteCommand deleteCmd(dm);

    string result = deleteCmd.execute({"DELETE", "3", "100"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

/**
 * Test: Missing arguments in DELETE request.
 *
 * Expected:
 * - Command returns "400 Bad Request"
 */
TEST(DeleteCommandTest, ReturnsBadRequestOnMissingArguments) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    DeleteCommand deleteCmd(dm);

    string result = deleteCmd.execute({"DELETE"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

/**
 * Test: Missing product list in DELETE request.
 *
 * Expected:
 * - Command returns "400 Bad Request"
 */
TEST(DeleteCommandTest, ReturnsBadRequestWhenMissingProducts) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    DeleteCommand deleteCmd(dm);

    string result = deleteCmd.execute({"DELETE", "1"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

//
// =========================
// Edge Case Tests
// =========================
//

/**
 * Test: Attempting to delete a product that does not exist.
 *
 * Expected:
 * - Command returns "404 Not Found"
 */
TEST(DeleteCommandTest, DeletesNonExistingProductGracefully) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    string result = deleteCmd.execute({"DELETE", "1", "999"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

/**
 * Test: Repeated deletion of the same product.
 *
 * Scenario:
 * - Product is deleted once successfully
 * - Second deletion is attempted on already deleted product
 *
 * Expected:
 * - Second call returns "404 Not Found"
 */
TEST(DeleteCommandTest, ReturnsNotFoundWhenDuplicateProductInSameRequest) {
    string file = "test_delete_dup_same_request.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101", "102", "103"});

    string result = deleteCmd.execute({"DELETE", "1", "101", "101"});

    EXPECT_EQ(result, "404 Not Found\n");
    EXPECT_EQ(dm.getUserProducts("1"),
              (vector<string>{"100", "102", "103"}));

    fs::remove(file);
}

TEST(DeleteCommandTest, AppliesDeletionsBeforeNotFoundInSameRequest) {
    string file = "test_delete_partial_same_request.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "3", "100", "101", "102"});

    EXPECT_EQ(deleteCmd.execute({"DELETE", "3", "100", "100"}),
              "404 Not Found\n");
    EXPECT_EQ(dm.getUserProducts("3"), (vector<string>{"101", "102"}));

    EXPECT_EQ(deleteCmd.execute({"DELETE", "3", "100"}), "404 Not Found\n");

    fs::remove(file);
}

TEST(DeleteCommandTest, HandlesDuplicateDeleteRequests) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    deleteCmd.execute({"DELETE", "1", "100"});

    string result = deleteCmd.execute({"DELETE", "1", "100"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

/**
 * Test: Mixed existing and non-existing products in DELETE request.
 *
 * Scenario:
 * - User is created with multiple products
 * - DELETE request contains:
 *   - some products that exist
 *   - some products that do not exist
 *
 * Expected:
 * - "404 Not Found" for the missing product
 * - Products deleted before the failure remain removed
 */
TEST(DeleteCommandTest, MixedExistingAndNonExistingProducts) {
    string file = "test_delete_mixed.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101", "102"});

    string result =
        deleteCmd.execute({"DELETE", "1", "100", "999"});

    EXPECT_EQ(result, "404 Not Found\n");
    EXPECT_EQ(dm.getUserProducts("1"), (vector<string>{"101", "102"}));

    fs::remove(file);
}