#include <gtest/gtest.h>
#include "DataManager.h"
#include "IDataStorage.h"
#include <vector>

// TEST 1: Checks if the "Quick Memory" (the map) works immediately.
TEST(DataManagerTest, AddAndRetrieveData) {
    // FIX: Added "../" so it finds the 'data' folder from inside the 'build' directory.
    IDataStorage* dm = new DataManager("../data/test_db.txt");

    std::vector<int> products = {101, 102};
    
    // Save to both Map and File
    dm->saveUserProducts(1, products);

    // Get back from Map
    std::vector<int> retrieved = dm->getUserProducts(1);
    
    EXPECT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], 101);

    delete dm; 
}

// TEST 2: Checks if the "Permanent Journal" (the file) works after a restart.
// This proves your loadAllData() function is working correctly.
TEST(DataManagerTest, PersistenceAndLoading) {
    std::string path = "../data/persistence_test.txt";

    // 1. Simulate the app running once and saving data
    {
        DataManager dm1(path);
        dm1.saveUserProducts(99, {501, 502});
    } // dm1 is destroyed here (simulating app close)

    // 2. Simulate the app starting up again
    // The constructor will automatically call loadAllData()
    DataManager dm2(path);
    
    std::vector<int> retrieved = dm2.getUserProducts(99);
    
    // If this passes, the app successfully "remembered" the data from the file!
    EXPECT_EQ(retrieved.size(), 2);
    EXPECT_EQ(retrieved[0], 501);
}