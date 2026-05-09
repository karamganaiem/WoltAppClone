#include <gtest/gtest.h>
#include "dataManager/User.h"
#include <string>

using namespace std;

TEST(UserTest, Initialization) {
    User u("1");
    
    EXPECT_EQ(u.getId(), "1");
    EXPECT_TRUE(u.getProducts().empty());
}

TEST(UserTest, AddProduct) {
    User u("1");
    
    u.addProduct("104");
    u.addProduct("105");

    // FIXED: Using your built-in hasWatched method instead of vector.find()
    EXPECT_TRUE(u.hasWatched("104"));
    EXPECT_TRUE(u.hasWatched("105"));

    auto products = u.getProducts();
    EXPECT_EQ(products.size(), 2);
}

TEST(UserTest, PreventDuplicates) {
    User u("1");
    
    u.addProduct("104");
    u.addProduct("104"); 

    auto products = u.getProducts();
    
    EXPECT_EQ(products.size(), 1);
}