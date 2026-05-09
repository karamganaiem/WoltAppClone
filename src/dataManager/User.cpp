#include "User.h"

using namespace std;

// Initialize using a member initializer list for better performance
User::User(const string& id) : userId(id) {}

string User::getId() const { 
    return userId; 
}

void User::addProduct(const string& productId) {
    // unordered_set automatically handles duplicates, so we can just insert
    viewedProducts.insert(productId);
}

vector<string> User::getProducts() const {
    // Convert the unordered_set directly into a vector for the return value
    return vector<string>(viewedProducts.begin(), viewedProducts.end());
}

bool User::hasWatched(const string& productId) const {
    // Use the set's built-in find() for fast O(1) lookups
    return viewedProducts.find(productId) != viewedProducts.end();
}