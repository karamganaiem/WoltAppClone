#include <gtest/gtest.h>
#include <fstream>
#include <filesystem>

#include "../src/RecommendCommand.h"
#include "../src/DataManager.h"

namespace fs = std::filesystem;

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