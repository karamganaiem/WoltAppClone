#include <gtest/gtest.h>
#include <vector>
#include <string>

#include "../src/commands/PostCommand.h"
#include "../src/commands/DeleteCommand.h"
#include "../src/dataManager/DataManager.h"

//
// =========================
// Positive Tests
// =========================
//

TEST(DeleteCommandTest, DeletesProductsSuccessfully) {
    DataManager dm("data/TestDB.txt");

    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101"});

    std::string result =
        deleteCmd.execute({"DELETE", "1", "100"});

    EXPECT_EQ(result, "204 No Content\n");
}

TEST(DeleteCommandTest, DeletesMultipleProductsSuccessfully) {
    DataManager dm("data/TestDB.txt");

    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100", "101", "102"});

    std::string result =
        deleteCmd.execute({"DELETE", "1", "100", "101"});

    EXPECT_EQ(result, "204 No Content\n");
}

//
// =========================
// Negative Tests
// =========================
//

TEST(DeleteCommandTest, ReturnsNotFoundForUnknownUser) {
    DataManager dm("data/TestDB.txt");

    DeleteCommand deleteCmd(dm);

    std::string result =
        deleteCmd.execute({"DELETE", "3", "100"});

    EXPECT_EQ(result, "404 Not Found\n");
}

TEST(DeleteCommandTest, ReturnsBadRequestOnMissingArguments) {
    DataManager dm("data/TestDB.txt");

    DeleteCommand deleteCmd(dm);

    std::string result =
        deleteCmd.execute({"DELETE"});

    EXPECT_EQ(result, "400 Bad Request\n");
}

TEST(DeleteCommandTest, ReturnsBadRequestWhenMissingProducts) {
    DataManager dm("data/TestDB.txt");

    DeleteCommand deleteCmd(dm);

    std::string result =
        deleteCmd.execute({"DELETE", "1"});

    EXPECT_EQ(result, "400 Bad Request\n");
}

//
// =========================
// Edge Case Tests
// =========================
//

TEST(DeleteCommandTest, DeletesNonExistingProductGracefully) {
    DataManager dm("data/TestDB.txt");

    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    std::string result =
        deleteCmd.execute({"DELETE", "1", "999"});

    EXPECT_EQ(result, "400 Bad Request\n");
}

TEST(DeleteCommandTest, HandlesDuplicateDeleteRequests) {
    DataManager dm("data/TestDB.txt");

    PostCommand postCmd(dm);
    DeleteCommand deleteCmd(dm);

    postCmd.execute({"POST", "1", "100"});

    deleteCmd.execute({"DELETE", "1", "100"});

    std::string result =
        deleteCmd.execute({"DELETE", "1", "100"});

    EXPECT_EQ(result, "404 Not Found\n");
}