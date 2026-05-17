#include <gtest/gtest.h>
#include "../src/dataManager/FileStorage.h"

#include <vector>
#include <string>
#include <cstdio>

using namespace std;

TEST(FileStorageTest, SavesAndLoadsLinesCorrectly) {
    string path = "data/file_storage_test.txt";

    remove(path.c_str());

    FileStorage storage(path);

    storage.appendLine("1", {"101", "102"});
    storage.appendLine("2", {"201"});

    vector<string> lines = storage.readAllLines();

    ASSERT_EQ(lines.size(), 2);

    EXPECT_EQ(lines[0], "1 101 102");
    EXPECT_EQ(lines[1], "2 201");

    remove(path.c_str());
}
TEST(FileStorageTest, ReturnsEmptyVectorWhenFileDoesNotExist) {
    string path = "data/non_existing_file.txt";

    remove(path.c_str());

    FileStorage storage(path);

    vector<string> lines = storage.readAllLines();

    EXPECT_TRUE(lines.empty());
}
TEST(FileStorageTest, AppendLineDoesNotOverwriteExistingData) {
    string path = "data/append_behavior_test.txt";

    remove(path.c_str());

    {
        FileStorage storage(path);

        storage.appendLine("1", {"101"});
        storage.appendLine("2", {"201"});
    }

    {
        FileStorage storage(path);

        vector<string> lines = storage.readAllLines();

        ASSERT_EQ(lines.size(), 2);

        EXPECT_EQ(lines[0], "1 101");
        EXPECT_EQ(lines[1], "2 201");
    }

    remove(path.c_str());
}