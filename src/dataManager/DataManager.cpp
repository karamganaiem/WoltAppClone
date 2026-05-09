#include "DataManager.h"
#include <sstream>

using namespace std;

// Initialize file storage and preload existing data into cache
DataManager::DataManager(const string& path) : fileStorage(path) {
    loadAllData();
}

// Save products for a user, updating both cache and persistent storage
void DataManager::saveUserProducts(const string& userId, const vector<string>& productIds) {
    // Add to cache and return only the products that weren't already stored
    vector<string> newProducts = userCache.addProducts(userId, productIds);
    
    // Append to the file only if new, unique products were added
    if (!newProducts.empty()) {
        fileStorage.appendLine(userId, newProducts);
    }
}

// Read all data from the file and rebuild the in-memory cache
void DataManager::loadAllData() {
    userCache.clear(); // Ensure cache is empty before loading
    vector<string> lines = fileStorage.readAllLines();

    for (const string& line : lines) {
        stringstream lineParser(line);
        string userId, productId;
        
        // The first word on the line is the user ID; skip if empty
        if (!(lineParser >> userId)) continue;

        // The remaining words are the product IDs
        vector<string> productsToLoad;
        while (lineParser >> productId) {
            productsToLoad.push_back(productId);
        }
        
        // Insert the parsed user and their products into the cache
        userCache.addProducts(userId, productsToLoad);
    }
}

// Fetch a specific user's products directly from the fast memory cache
vector<string> DataManager::getUserProducts(const string& userId) const {
    return userCache.getProducts(userId);
}

// Retrieve the entire in-memory dataset
const map<string, vector<string>>& DataManager::getAllUsersData() const {
    return userCache.getAll();
}