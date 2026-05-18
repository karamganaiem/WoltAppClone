#include <gtest/gtest.h>
#include "../src/commands/ParseCommand.h"

using namespace std;

/**
 * ==========================
 * SANITY TESTS
 * ==========================
 */

// Basic valid add command parsing
TEST(ParseCommand, BasicAdd) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "POST");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "101");
}

// Basic valid recommend command parsing
TEST(ParseCommand, BasicRecommend) {
    ParseCommand parser;
    auto result = parser.splitCommand("GET 1 101");

    ASSERT_EQ(result.size(), 3);
}

/**
 * ==========================
 * EDGE TESTS
 * ==========================
 */

// Large numeric values should still be parsed correctly
TEST(ParseCommand, LargeNumbers) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 9999999999 8888888888");

    ASSERT_EQ(result.size(), 3);
}

// Command with many product IDs
TEST(ParseCommand, ManyProducts) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 1 1 2 3 4 5 6 7 8 9");

    EXPECT_EQ(result.size(), 11);
}

/**
 * ==========================
 * NEGATIVE TESTS
 * ==========================
 */

// Empty input should return empty result
TEST(ParseCommand, EmptyInput) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("").empty());
}

// Only whitespace should be invalid
TEST(ParseCommand, OnlySpaces) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("     ").empty());
}


/**
 * ==========================
 * BOUNDARY TESTS
 * ==========================
 */


// Leading and trailing spaces should be ignored
TEST(ParseCommand, LeadingTrailingSpaces) {
    ParseCommand parser;
    auto result = parser.splitCommand("   POST 2 10   ");

    ASSERT_EQ(result.size(), 3);
}