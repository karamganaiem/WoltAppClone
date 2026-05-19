#include <gtest/gtest.h>
#include "../src/commands/ParseCommand.h"

using namespace std;

/**
 * ==========================
 * ParseCommand Unit Tests
 * ==========================
 *
 * These tests validate the behavior of the command parser,
 * ensuring correct tokenization and input validation.
 */

//
// ==========================
// SANITY TESTS
// ==========================
//

/**
 * Test: Basic POST command parsing.
 *
 * Scenario:
 * - Standard valid input with 3 tokens
 *
 * Expected:
 * - Correct splitting into command + arguments
 */
TEST(ParseCommand, BasicAdd) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "POST");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "101");
}

/**
 * Test: Basic GET command parsing.
 *
 * Scenario:
 * - Standard recommendation query
 *
 * Expected:
 * - Correct number of tokens
 */
TEST(ParseCommand, BasicRecommend) {
    ParseCommand parser;
    auto result = parser.splitCommand("GET 1 101");

    ASSERT_EQ(result.size(), 3);
}

//
// ==========================
// EDGE TESTS
// ==========================
//

/**
 * Test: Large numeric values.
 *
 * Scenario:
 * - Very large numbers as input
 *
 * Expected:
 * - Parser should still split correctly
 */
TEST(ParseCommand, LargeNumbers) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 9999999999 8888888888");

    ASSERT_EQ(result.size(), 3);
}

/**
 * Test: Many product IDs in a single command.
 *
 * Scenario:
 * - POST with multiple product arguments
 *
 * Expected:
 * - All tokens are correctly parsed
 */
TEST(ParseCommand, ManyProducts) {
    ParseCommand parser;
    auto result = parser.splitCommand("POST 1 1 2 3 4 5 6 7 8 9");

    EXPECT_EQ(result.size(), 11);
}

//
// ==========================
// NEGATIVE TESTS
// ==========================
//

/**
 * Test: Empty input string.
 *
 * Expected:
 * - Returns empty result
 */
TEST(ParseCommand, EmptyInput) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("").empty());
}

/**
 * Test: Input with only spaces.
 *
 * Expected:
 * - Returns empty result
 */
TEST(ParseCommand, OnlySpaces) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("     ").empty());
}

//
// ==========================
// BOUNDARY TESTS
// ==========================
//

/**
 * Test: Leading and trailing spaces.
 *
 * Scenario:
 * - Input contains extra whitespace
 *
 * Expected:
 * - Parser trims correctly and returns valid tokens
 */
TEST(ParseCommand, LeadingTrailingSpaces) {
    ParseCommand parser;
    auto result = parser.splitCommand("   POST 2 10   ");

    ASSERT_EQ(result.size(), 3);
}

//
// ==========================
// CASE INSENSITIVITY TESTS
// ==========================
//

/**
 * Test: Lowercase command name should be normalized.
 *
 * Scenario:
 * - Command is written in lowercase
 *
 * Expected:
 * - First token is converted to uppercase "POST"
 */
TEST(ParseCommand, LowerCaseCommand) {
    ParseCommand parser;
    auto result = parser.splitCommand("post 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "POST");
}

/**
 * Test: Mixed-case command name should be normalized.
 *
 * Scenario:
 * - Command has random casing
 *
 * Expected:
 * - First token is normalized to uppercase "POST"
 */
TEST(ParseCommand, MixedCaseCommand) {
    ParseCommand parser;
    auto result = parser.splitCommand("pOsT 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "POST");
}