#include <gtest/gtest.h>
#include "../src/ParseCommand.h"
using namespace std;



// Basic valid command
TEST(SplitCommandSanity, BasicAdd) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("add 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "add");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "101");
}

TEST(SplitCommandSanity, BasicRecommend) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("recommend 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "recommend");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "101");
}

// Help command
TEST(SplitCommandSanity, HelpCommand) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("help");

    ASSERT_EQ(result.size(), 1);
    EXPECT_EQ(result[0], "help");
}

// Multiple spaces should still work
TEST(SplitCommandSanity, MultipleSpaces) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("add   1   103");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[1], "1");
}

// Empty string
TEST(SplitCommandNegative, EmptyInput) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("");

    EXPECT_TRUE(result.empty());
}

// Unknown command
TEST(SplitCommandNegative, InvalidCommand) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("delete product");

    EXPECT_TRUE(result.empty());
}

// Tabs are not allowed
TEST(SplitCommandNegative, ContainsTabs) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("add\t3\t105");

    EXPECT_TRUE(result.empty());
}

// Only spaces
TEST(SplitCommandNegative, OnlySpaces) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("     ");

    EXPECT_TRUE(result.empty());
}


// Leading and trailing spaces
TEST(SplitCommandEdge, LeadingTrailingSpaces) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("   add 2 109   ");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "add");
}



// Single word invalid
TEST(SplitCommandEdge, SingleWordInvalid) {
    ParseCommand parser;
    vector<string> result = parser.splitCommand("unknown");

    EXPECT_TRUE(result.empty());
}

