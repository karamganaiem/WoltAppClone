#include <gtest/gtest.h>
#include "RecommendCommand.h"
#include "DataManager.h"
#include <fstream>
#include <vector>
#include <string>

using namespace std;


class RecommendCommandTest : public ::testing::Test {
protected:
    DataManager* dm;

    void SetUp() override {
        // clear file BEFORE creating DataManager
        ofstream file("test_data.txt", ios::trunc);
        file.close();

        dm = new DataManager("test_data.txt");
    }

    void TearDown() override {
        delete dm;
    }
};


// SANITY TESTS


// Valid recommend command with existing user
TEST_F(RecommendCommandTest, ValidUser) {
    // FIX: Changed ints to strings for both user ID and product IDs
    dm->saveUserProducts("1", {"101", "102"});

    RecommendCommand cmd(*dm);

    vector<string> input = {"recommend", "1"};

    EXPECT_NO_THROW(cmd.execute(input));
}


// User exists with history
TEST_F(RecommendCommandTest, UserWithHistory) {
    // FIX: Changed ints to strings for both user ID and product IDs
    dm->saveUserProducts("2", {"200", "201"});

    RecommendCommand cmd(*dm);

    vector<string> input = {"recommend", "2"};

    EXPECT_NO_THROW(cmd.execute(input));
}


// NEGATIVE TESTS

// Missing argument
TEST_F(RecommendCommandTest, MissingArgument) {
    RecommendCommand cmd(*dm);

    vector<string> input = {"recommend"};

    EXPECT_NO_THROW(cmd.execute(input));
}


// Invalid user ID (non-numeric)
TEST_F(RecommendCommandTest, InvalidUserId) {
    RecommendCommand cmd(*dm);

    vector<string> input = {"recommend", "abc"};

    EXPECT_NO_THROW(cmd.execute(input));
}


// Too many arguments
TEST_F(RecommendCommandTest, TooManyArguments) {
    RecommendCommand cmd(*dm);

    vector<string> input = {"recommend", "1", "extra"};

    EXPECT_NO_THROW(cmd.execute(input));
}


// Empty input
TEST_F(RecommendCommandTest, EmptyInput) {
    RecommendCommand cmd(*dm);

    vector<string> input = {};

    EXPECT_NO_THROW(cmd.execute(input));
}