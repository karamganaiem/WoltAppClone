#ifndef USERCACHE_H
#define USERCACHE_H

#include <string>
#include <vector>
#include <map>

class UserCache {
private:
    std::map<std::string, std::vector<std::string>> memory;

public:
    void clear();
    std::vector<std::string> addProducts(const std::string& userId, const std::vector<std::string>& productIds);
    std::vector<std::string> getProducts(const std::string& userId) const;
    const std::map<std::string, std::vector<std::string>>& getAll() const;
};

#endif