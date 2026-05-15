#include <gtest/gtest.h>
#include <vector>
#include <string>
#include "../src/commands/AddCommand.h"
#include "../src/dataManager/DataManager.h"

TEST(AddCommandTest, ReturnsSuccessMessage) {
    DataManager dm("data/TestDB.txt");
    AddCommand addCmd(dm);
    
    std::vector<std::string> args = {"add", "user123", "prodA", "prodB"};
    
    std::string result = addCmd.execute(args);

    // Check if the return string looks right
    EXPECT_NE(result.find("OK"), std::string::npos);
    EXPECT_NE(result.find("user123"), std::string::npos);
}

TEST(AddCommandTest, ReturnsErrorOnMissingArgs) {
    DataManager dm("data/TestDB.txt");
    AddCommand addCmd(dm);
    
    std::vector<std::string> args = {"add"}; // Missing user and products
    
    std::string result = addCmd.execute(args);

    EXPECT_NE(result.find("ERR"), std::string::npos);
}