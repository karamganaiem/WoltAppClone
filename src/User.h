#ifndef USER_H
#define USER_H

#include <string>
#include <vector>
#include <unordered_set>

using namespace std;

class User {
private:
    string userId;
    unordered_set<string> viewedProducts; 

public:
    explicit User(const string& id);
    string getId() const;
    vector<string> getProducts() const;
    void addProduct(const string& productId);
    bool hasWatched(const string& productId) const;
};

#endif