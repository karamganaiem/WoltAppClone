#include "UserCache.h"
#include <algorithm>

using namespace std;

void UserCache::clear() {
    // Wipe all cached data from the internal map
    memory.clear();
}

vector<string> UserCache::addProducts(const string& userId, const vector<string>& productIds) {
    // memory[userId] safely creates a new empty vector if the user doesn't exist yet
    auto& existingProducts = memory[userId];
    vector<string> addedProducts;

    for (const string& productId : productIds) {
        // Check for duplicates using std::find to ensure uniqueness within the vector
        if (find(existingProducts.begin(), existingProducts.end(), productId) == existingProducts.end()) {
            existingProducts.push_back(productId);
            addedProducts.push_back(productId); // Track only the actually new items
        }
    }
    return addedProducts;
}

vector<string> UserCache::getProducts(const string& userId) const {
    // Use map::find() for a safe, read-only lookup (prevents accidental empty insertions)
    auto searchResult = memory.find(userId);
    if (searchResult != memory.end()) {
        return searchResult->second;
    }
    return {}; // Return an empty list if the user has no history
}

const map<string, vector<string>>& UserCache::getAll() const {
    // Return a read-only reference directly to avoid expensive copying
    return memory;
}
void UserCache::updateUser(const string& userId, const vector<string>& products) {

    auto& ref = memory[userId];
    ref = products;
}