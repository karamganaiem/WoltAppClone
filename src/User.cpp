#include "User.h"

using namespace std;

User::User(const string& id) : userId(id) {}

string User::getId() const { 
    return userId; 
}

void User::addProduct(const string& productId) {
    viewedProducts.insert(productId);
}

vector<string> User::getProducts() const {
    return vector<string>(viewedProducts.begin(), viewedProducts.end());
}

bool User::hasWatched(const string& productId) const {
    return viewedProducts.find(productId) != viewedProducts.end();
}