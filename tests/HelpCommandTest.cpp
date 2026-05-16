#include <gtest/gtest.h>
#include <vector>
#include <string>
#include "../src/commands/HelpCommand.h"

class HelpCommandTest : public ::testing::Test {
    // No setup needed anymore! HelpCommand is now "pure" logic.
};

TEST_F(HelpCommandTest, ReturnsHelpMenuCorrectly) {
    HelpCommand help;
    std::vector<std::string> args = {"help"};

    std::string result = help.execute(args);

    // Verify the menu contains the key command words
    EXPECT_NE(result.find("add"), std::string::npos);
    EXPECT_NE(result.find("recommend"), std::string::npos);
    EXPECT_NE(result.find("help"), std::string::npos);
    EXPECT_NE(result.find("exit"), std::string::npos);
}

TEST_F(HelpCommandTest, IgnoresExtraArguments) {
    HelpCommand help;

    std::vector<std::string> args = {"help", "something_else"};

    std::string result = help.execute(args);

    EXPECT_NE(result.find("add"), std::string::npos);
}