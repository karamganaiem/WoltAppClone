#include <gtest/gtest.h>
#include <fstream>
#include <filesystem>

#include "../src/commands/AddCommand.h"
#include "../src/dataManager/DataManager.h"

namespace fs = std::filesystem;

// ==========================
// SANITY TESTS
// ==========================

// Test that AddCommand correctly adds multiple products for a user
TEST(AddCommand, AddsMultipleProducts) {
    std::string file = "test_add.txt";
    std::ofstream(file).close(); // create empty test file

    DataManager dm(file);
    AddCommand cmd(dm);

    // Execute valid add command
    cmd.execute({"add", "1", "10", "20", "30"});

    // Verify all products were saved
    auto result = dm.getUserProducts("1");
    EXPECT_EQ(result.size(), 3);

    fs::remove(file); // cleanup
}

// ==========================
// EDGE TESTS
// ==========================

// Test adding a single product works correctly
TEST(AddCommand, SingleProduct) {
    std::string file = "test_add.txt";
    std::ofstream(file).close();

    DataManager dm(file);
    AddCommand cmd(dm);

    // Add only one product
    cmd.execute({"add", "2", "99"});

    auto result = dm.getUserProducts("2");

    // Should contain exactly one product
    EXPECT_EQ(result.size(), 1);

    fs::remove(file);
}

// ==========================
// NEGATIVE TESTS
// ==========================

// Test that invalid input (too few arguments) does nothing
TEST(AddCommand, TooFewArgumentsDoesNothing) {
    std::string file = "test_add.txt";
    std::ofstream(file).close();

    DataManager dm(file);
    AddCommand cmd(dm);

    // Invalid command: missing product IDs
    cmd.execute({"add", "1"});

    auto result = dm.getUserProducts("1");

    // Expect no data to be stored
    EXPECT_TRUE(result.empty());

    fs::remove(file);
}