#include <gtest/gtest.h>
#include <fstream>
#include <filesystem>

#include "../src/AddCommand.h"
#include "../src/DataManager.h"

namespace fs = std::filesystem;

// ---------------- SANITY ----------------
TEST(AddCommand, AddsMultipleProducts) {
    std::string file = "test_add.txt";
    std::ofstream(file).close();

    DataManager dm(file);
    AddCommand cmd(dm);

    cmd.execute({"add", "1", "10", "20", "30"});

    auto result = dm.getUserProducts("1");
    EXPECT_EQ(result.size(), 3);

    fs::remove(file);
}

// ---------------- EDGE ----------------
TEST(AddCommand, SingleProduct) {
    std::string file = "test_add.txt";
    std::ofstream(file).close();

    DataManager dm(file);
    AddCommand cmd(dm);

    cmd.execute({"add", "2", "99"});

    auto result = dm.getUserProducts("2");
    EXPECT_EQ(result.size(), 1);

    fs::remove(file);
}

// ---------------- NEGATIVE ----------------
TEST(AddCommand, TooFewArgumentsDoesNothing) {
    std::string file = "test_add.txt";
    std::ofstream(file).close();

    DataManager dm(file);
    AddCommand cmd(dm);

    cmd.execute({"add", "1"}); // invalid

    auto result = dm.getUserProducts("1");
    EXPECT_TRUE(result.empty());

    fs::remove(file);
}
