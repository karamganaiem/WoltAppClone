#include <gtest/gtest.h>
#include "dataManager/DataManager.h"
#include "dataManager/IDataStorage.h"
#include "dataManager/ILineStorage.h"
#include <vector>
#include <string>
#include <cstdio>


using namespace std;
// Test double used to simulate storage behavior without real file access
class FakeStorage : public ILineStorage {
public:
    vector<string> linesToReturn;
    vector<string> savedLines;

    void appendLine(const string& userId, const vector<string>& productIds) override {
        string line = userId;

        for (const string& productId : productIds) {
            line += " " + productId;
        }

        savedLines.push_back(line);
    }

    vector<string> readAllLines() const override {
        return linesToReturn;
    }

    void clear() override {
        savedLines.clear();
        linesToReturn.clear();
    }
};

TEST(DataManagerTest, AddAndRetrieveData) {
    // FIXED: Removed ../ so it looks inside WoltApp/data/
    IDataStorage* dm = new DataManager("data/test_db.txt");

    vector<string> products = {"101", "102"};
    
    dm->saveUserProducts("1", products);

    vector<string> retrieved = dm->getUserProducts("1");
    
    // FIXED: Using ASSERT prevents segmentation faults if the size is wrong!
    ASSERT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], "101"); 

    delete dm; 
}

TEST(DataManagerTest, PersistenceAndLoading) {
    // FIXED: Removed ../
    string path = "data/persistence_test.txt";

    remove(path.c_str());

    {
        DataManager dm1(path);
        dm1.saveUserProducts("99", {"501", "502"});
    } 

    DataManager dm2(path);
    
    vector<string> retrieved = dm2.getUserProducts("99");
    
    // FIXED: Using ASSERT here too
    ASSERT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], "501"); 
}
TEST(DataManagerTest, UsesInjectedStorageInsteadOfConcreteFileStorage) {
    FakeStorage fakeStorage;

    fakeStorage.linesToReturn = {
        "1 101 102"
    };

    DataManager dm(fakeStorage);

    vector<string> retrieved = dm.getUserProducts("1");

    ASSERT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], "101");
    EXPECT_EQ(retrieved[1], "102");
}

TEST(DataManagerTest, DataPersistsAcrossServerRestartLifecycle) {
    string path = "data/server_restart_persistence_test.txt";

    remove(path.c_str());

    {
        DataManager firstSession(path);
        firstSession.saveUserProducts("1", {"101", "102"});
        firstSession.saveUserProducts("2", {"101", "103"});
    }

    {
        DataManager restartedSession(path);

        vector<string> user1Products = restartedSession.getUserProducts("1");
        vector<string> user2Products = restartedSession.getUserProducts("2");

        ASSERT_EQ(user1Products.size(), 2);
        EXPECT_EQ(user1Products[0], "101");
        EXPECT_EQ(user1Products[1], "102");

        ASSERT_EQ(user2Products.size(), 2);
        EXPECT_EQ(user2Products[0], "101");
        EXPECT_EQ(user2Products[1], "103");
    }

    remove(path.c_str());
}