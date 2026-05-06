#include <gtest/gtest.h>
#include "DataManager.h"
#include "IDataStorage.h"
#include <vector>
#include <string>
#include <cstdio> 

using namespace std;

TEST(DataManagerTest, AddAndRetrieveData) {
    IDataStorage* dm = new DataManager("../data/test_db.txt");

    vector<string> products = {"101", "102"};
    
    dm->saveUserProducts("1", products);

    vector<string> retrieved = dm->getUserProducts("1");
    
    EXPECT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], "101"); 

    delete dm; 
}

TEST(DataManagerTest, PersistenceAndLoading) {
    string path = "../data/persistence_test.txt";

    remove(path.c_str());

    {
        DataManager dm1(path);
        dm1.saveUserProducts("99", {"501", "502"});
    } 

    DataManager dm2(path);
    
    vector<string> retrieved = dm2.getUserProducts("99");
    
    EXPECT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], "501"); 
}