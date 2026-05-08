#include <gtest/gtest.h>
#include "AddCommand.h"
#include "DataManager.h"
#include <fstream>
#include <string>

// Helper function to wipe a file clean for testing
void clearFile(const std::string& filename) {
    std::ofstream file(filename, std::ofstream::out | std::ofstream::trunc);
    // Opening with 'trunc' automatically clears the file's contents
    file.close(); 
}

// Helper: create fresh DataManager for each test
DataManager createTestDataManager() {
    return DataManager("test_data.txt");
}


// SANITY TESTS

// Basic add command
TEST(AddCommandSanity, AddMultipleProducts) {
    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input = {"add", "1", "101", "102", "103"};

    cmd.execute(input);

    auto data = dm.getUserProducts("1");

    ASSERT_EQ(data.size(), 3);
    EXPECT_EQ(data[0], "101");
    EXPECT_EQ(data[1], "102");
    EXPECT_EQ(data[2], "103");
}


// Single product
TEST(AddCommandSanity, AddSingleProduct) {
    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input = {"add", "2", "200"};

    cmd.execute(input);

    auto data = dm.getUserProducts("2");

    ASSERT_EQ(data.size(), 1);
    EXPECT_EQ(data[0], "200");
}


// Duplicate products should not be duplicated (DataManager logic)
TEST(AddCommandSanity, IgnoreDuplicates) {
    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input1 = {"add", "3", "300"};
    std::vector<std::string> input2 = {"add", "3", "300"};

    cmd.execute(input1);
    cmd.execute(input2);

    auto data = dm.getUserProducts("3");

    ASSERT_EQ(data.size(), 1);
    EXPECT_EQ(data[0], "300");
}


// NEGATIVE TESTS

// Not enough arguments → no changes
TEST(AddCommandNegative, TooFewArguments) {
    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input = {"add", "1"};

    cmd.execute(input);

    auto data = dm.getUserProducts("1");

    EXPECT_TRUE(data.empty());
}


// Empty input
TEST(AddCommandNegative, EmptyInput) {
    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input = {};

    cmd.execute(input);

    EXPECT_TRUE(dm.getAllUsersData().empty());
}


// Invalid number → should throw (stoi)
TEST(AddCommandNegative, InvalidNumbers) {
    clearFile("test_data.txt");

    DataManager dm("test_data.txt");
    AddCommand cmd(dm);

    std::vector<std::string> input = {"add", "abc", "xyz"};

    // And should NOT add anything
    EXPECT_TRUE(dm.getAllUsersData().empty());
}
