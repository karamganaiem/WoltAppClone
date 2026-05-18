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

// Delete products from user
void DataManager::deleteProducts( const string& userId, const vector<string>& productIds) {

    // Get current products of the user from cache
    vector<string> currentProducts = userCache.getProducts(userId);

    vector<string> updatedProducts;

    // Keep only products that are NOT in the delete list
    for (const string& product : currentProducts) {

        bool shouldDelete = false;

        // Check if current product is in deletion list
        for (const string& toDelete : productIds) {

            if (product == toDelete) {
                shouldDelete = true;
                break;
            }
        }

        // If not marked for deletion, keep it
        if (!shouldDelete) {
            updatedProducts.push_back(product);
        }
    }

    // Remove user from cache completely
    userCache.removeUser(userId);

    // Re-add user only if there are remaining products
    if (!updatedProducts.empty()) {
        userCache.addProducts(userId, updatedProducts);
    }

    // Rewrite full storage file to reflect changes
    rewriteStorage();
}

// Rewrite the entire storage file based on current in-memory cache
void DataManager::rewriteStorage() {

    // Clear the existing file content
    storage.clear();

    // Get all users and their products from cache
    const auto& allUsers = userCache.getAll();

    // Write each user and their products back to storage
    for (const auto& pair : allUsers) {

        storage.appendLine(pair.first, pair.second);
    }
}