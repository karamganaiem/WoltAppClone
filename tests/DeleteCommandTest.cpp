#include <gtest/gtest.h>
#include <vector>
#include <string>
#include <fstream>
#include <filesystem>

#include "../src/commands/PostCommand.h"
#include "../src/commands/DeleteCommand.h"
#include "../src/dataManager/DataManager.h"

using namespace std;
namespace fs = std::filesystem;

//
// =========================
// Positive Tests
// =========================
//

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

TEST(DeleteCommandTest, DeletesMultipleProductsSuccessfully) {
    string file = "test_delete_multi.txt";
    ofstream(file).close();

    DataManager dm(file);
    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101", "102"});

    string result = deleteCmd.execute({"DELETE", "1", "100", "101"});

    EXPECT_EQ(result, "204 No Content\n");

    fs::remove(file);
}

//
// =========================
// Negative Tests
// =========================
//

TEST(DeleteCommandTest, ReturnsNotFoundForUnknownUser) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    DeleteCommand deleteCmd(dm);

    string result = deleteCmd.execute({"DELETE", "3", "100"});

    EXPECT_EQ(result, "404 Not Found\n");

    fs::remove(file);
}

TEST(DeleteCommandTest, ReturnsBadRequestOnMissingArguments) {
    string file = "test_delete.txt";
    ofstream(file).close();

    DataManager dm(file);
    DeleteCommand deleteCmd(dm);

    string result = deleteCmd.execute({"DELETE"});

    EXPECT_EQ(result, "400 Bad Request\n");

    fs::remove(file);
}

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