#include <gtest/gtest.h>
#include <fstream>
#include <filesystem>

#include "recommendationEngine/RecommendationEngine.h"
#include "../src/dataManager/DataManager.h"
#include "../src/commands/RecommendCommand.h"

namespace fs = std::filesystem;

/**
 * ==========================
 * SANITY TESTS
 * ==========================
 */

// Verifies that RecommendCommand runs correctly with valid input
// and does not throw exceptions
TEST(RecommendCommand, RunsValidInput) {
    std::string file = "test_rec.txt";

    std::ofstream f(file);
    f << "1 100 101\n";
    f << "2 101 102\n";
    f.close();

    DataManager dm(file);
    RecommendCommand cmd(dm);

    EXPECT_NO_THROW(cmd.execute({"recommend", "1", "100"}));

    fs::remove(file);
}

/**
 * ==========================
 * NEGATIVE TESTS
 * ==========================
 */

// Ensures that requesting recommendations for a non-existing user
// does not crash the system
TEST(RecommendCommand, UnknownUserDoesNotCrash) {
    std::string file = "test_rec.txt";

    std::ofstream f(file);
    f << "1 100 101\n";
    f.close();

    DataManager dm(file);
    RecommendCommand cmd(dm);

    EXPECT_NO_THROW(cmd.execute({"recommend", "999", "100"}));

    fs::remove(file);
}

/**
 * ==========================
 * BOUNDARY TESTS
 * ==========================
 */

// Ensures the system safely handles very large numeric values
TEST(RecommendCommand, LargeNumbersSafe) {
    std::string file = "test_rec.txt";

    std::ofstream f(file);
    f << "999999 888888 777777\n";
    f.close();

    DataManager dm(file);
    RecommendCommand cmd(dm);

    EXPECT_NO_THROW(cmd.execute({"recommend", "999999", "888888"}));

    fs::remove(file);
}