#ifndef USERCACHE_H
#define USERCACHE_H

#include <string>
#include <vector>
#include <map>

/**
 * @class UserCache
 * @brief An in-memory cache that stores users and their associated product viewing history.
 */
class UserCache {
private:
    std::map<std::string, std::vector<std::string>> memory; // Maps User IDs to lists of Product IDs

public:
    /**
     * @brief Clears all data from the memory cache.
     */
    void clear();

    /**
     * @brief Adds a list of products to a specific user's history.
     * 
     * @param userId The unique string ID of the user.
     * @param productIds A list of string IDs representing the products to add.
     * @return std::vector<std::string> A list containing only the newly added products that were not already in the cache.
     */
    std::vector<std::string> addProducts(const std::string& userId, const std::vector<std::string>& productIds);

    /**
     * @brief Retrieves the list of products associated with a specific user.
     * 
     * @param userId The unique string ID of the user.
     * @return std::vector<std::string> A list of product IDs viewed by the user.
     */
    std::vector<std::string> getProducts(const std::string& userId) const;

    /**
     * @brief Retrieves a read-only reference to the entire cache dataset.
     * 
     * @return const std::map<std::string, std::vector<std::string>>& A map containing all users and their products.
     */
    const std::map<std::string, std::vector<std::string>>& getAll() const;

    
    void UserCache::updateUser(const std::string& userId, const std::vector<std::string>& products);
};

#endif