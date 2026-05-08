#include "DataManager.h"
#include <sstream>

using namespace std;

DataManager::DataManager(const string& path) : fileStorage(path) {
    loadAllData();
}

void DataManager::saveUserProducts(const string& userId, const vector<string>& productIds) {
    vector<string> newProducts = userCache.addProducts(userId, productIds);
    
    if (!newProducts.empty()) {
        fileStorage.appendLine(userId, newProducts);
    }
}

void DataManager::loadAllData() {
    userCache.clear();
    vector<string> lines = fileStorage.readAllLines();

    for (const string& line : lines) {
        stringstream lineParser(line);
        string userId, productId;
        
        if (!(lineParser >> userId)) continue;

        vector<string> productsToLoad;
        while (lineParser >> productId) {
            productsToLoad.push_back(productId);
        }
        userCache.addProducts(userId, productsToLoad);
    }
}

vector<string> DataManager::getUserProducts(const string& userId) const {
    return userCache.getProducts(userId);
}

const map<string, vector<string>>& DataManager::getAllUsersData() const {
    return userCache.getAll();
}