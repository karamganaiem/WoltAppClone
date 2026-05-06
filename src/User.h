#ifndef USER_H
#define USER_H

#include <string>
#include <vector>
#include <unordered_set>

class User {
private:
    std::string userId;
    std::unordered_set<std::string> viewedProducts; 

public:
    explicit User(const std::string& id);

    std::string getId() const;

    std::vector<std::string> getProducts() const;

    void addProduct(const std::string& productId);

    bool hasWatched(const std::string& productId) const;
};

#endif