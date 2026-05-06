#include "UserCache.h"
#include <algorithm>

using namespace std;

void UserCache::clear() {
    memory.clear();
}

vector<string> UserCache::addProducts(const string& userId, const vector<string>& productIds) {
    auto& existingProducts = memory[userId];
    vector<string> addedProducts;

    for (const string& productId : productIds) {
        if (find(existingProducts.begin(), existingProducts.end(), productId) == existingProducts.end()) {
            existingProducts.push_back(productId);
            addedProducts.push_back(productId);
        }
    }
    return addedProducts;
}

vector<string> UserCache::getProducts(const string& userId) const {
    auto searchResult = memory.find(userId);
    if (searchResult != memory.end()) {
        return searchResult->second;
    }
    return {};
}

const map<string, vector<string>>& UserCache::getAll() const {
    return memory;
}