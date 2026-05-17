#include "DataManager.h"
#include <sstream>

using namespace std;

// Initialize file storage and preload existing data into cache
DataManager::DataManager(const string& path)
    : fileStorage(path), storage(fileStorage) {
    loadAllData();
}

/**
 * Dependency injection constructor used mainly for testing
 * and abstraction-based storage access.
 */
DataManager::DataManager(ILineStorage& storage)
    : fileStorage(""), storage(storage) {
    loadAllData();
}

// Save products for a user, updating both cache and persistent storage
void DataManager::saveUserProducts(const string& userId, const vector<string>& productIds) {
    // Add to cache and return only the products that weren't already stored
    vector<string> newProducts = userCache.addProducts(userId, productIds);

    // Append to the storage only if new, unique products were added
    if (!newProducts.empty()) {
        storage.appendLine(userId, newProducts);
    }
}

// Read all data from the storage and rebuild the in-memory cache
void DataManager::loadAllData() {
    userCache.clear();
    vector<string> lines = storage.readAllLines();

    for (const string& line : lines) {
        stringstream lineParser(line);
        string userId, productId;

        if (!(lineParser >> userId)) {
            continue;
        }

        vector<string> productsToLoad;
        while (lineParser >> productId) {
            productsToLoad.push_back(productId);
        }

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