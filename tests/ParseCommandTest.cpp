#include <gtest/gtest.h>
#include "../src/ParseCommand.h"

using namespace std;

// ---------------- SANITY ----------------
TEST(ParseCommand, BasicAdd) {
    ParseCommand parser;
    auto result = parser.splitCommand("add 1 101");

    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "add");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "101");
}

TEST(ParseCommand, BasicRecommend) {
    ParseCommand parser;
    auto result = parser.splitCommand("recommend 1 101");

    ASSERT_EQ(result.size(), 3);
}

// ---------------- EDGE ----------------
TEST(ParseCommand, LargeNumbers) {
    ParseCommand parser;
    auto result = parser.splitCommand("add 9999999999 8888888888");

    ASSERT_EQ(result.size(), 3);
}

TEST(ParseCommand, ManyProducts) {
    ParseCommand parser;
    auto result = parser.splitCommand("add 1 1 2 3 4 5 6 7 8 9");

    EXPECT_EQ(result.size(), 11);
}

// ---------------- NEGATIVE ----------------
TEST(ParseCommand, EmptyInput) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("").empty());
}

TEST(ParseCommand, OnlySpaces) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("     ").empty());
}

TEST(ParseCommand, TabsInvalid) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("add\t1\t2").empty());
}

TEST(ParseCommand, UnknownCommand) {
    ParseCommand parser;
    EXPECT_TRUE(parser.splitCommand("delete 1 2").empty());
}

// ---------------- BOUNDARY ----------------
TEST(ParseCommand, SingleValidHelp) {
    ParseCommand parser;
    auto result = parser.splitCommand("help");

    ASSERT_EQ(result.size(), 1);
    EXPECT_EQ(result[0], "help");
}

TEST(ParseCommand, LeadingTrailingSpaces) {
    ParseCommand parser;
    auto result = parser.splitCommand("   add 2 10   ");

    ASSERT_EQ(result.size(), 3);
}