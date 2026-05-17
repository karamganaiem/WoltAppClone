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
// Positive Tests
// =========================
//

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
// Negative Tests
// =========================
//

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
// Edge Case Tests
// =========================
//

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