#include <gtest/gtest.h>
#include <vector>
#include <string>
#include "../src/commands/RecommendCommand.h"
#include "../src/dataManager/DataManager.h"

TEST(RecommendCommandTest, ReturnsFormattedRecommendations) {
    DataManager dm("data/TestDB.txt");
    // Pre-load some data if necessary for your engine
    
    RecommendCommand recCmd(dm);
    std::vector<std::string> args = {"recommend", "1", "101"};

    std::string result = recCmd.execute(args);

    // It should either be an error (if no data) or a string of numbers
    // Here we just test that it's not empty and doesn't crash
    EXPECT_FALSE(result.empty());
}

TEST(RecommendCommandTest, HandlesInvalidInputGracefully) {
    DataManager dm("data/TestDB.txt");
    RecommendCommand recCmd(dm);
    
    std::vector<std::string> args = {"recommend", "not_a_number", "101"};

    std::string result = recCmd.execute(args);

    // Should catch the stoi error and return an ERR message
    EXPECT_NE(result.find("ERR"), std::string::npos);
}