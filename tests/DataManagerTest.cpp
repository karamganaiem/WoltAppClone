#include <gtest/gtest.h>
#include "dataManager/DataManager.h"
#include "dataManager/IDataStorage.h"
#include <vector>
#include <string>
#include <cstdio> 

using namespace std;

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