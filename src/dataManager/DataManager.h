#ifndef DATAMANAGER_H
#define DATAMANAGER_H

#include "IDataStorage.h"
#include "FileStorage.h"
#include "UserCache.h"
#include <string>
#include <vector>
#include <map>

/**
 * @class DataManager
 * @brief Manages user data by coordinating between persistent file storage and the fast in-memory cache.
 */
class DataManager : public IDataStorage {
private:
    FileStorage fileStorage; // Handles persistent file storage operations
    UserCache userCache;     // In-memory cache for fast data retrieval

public:
    /**
     * @brief Initializes the data manager with the target file path.
     * 
     * @param path The file path used for the underlying file storage.
     */
    explicit DataManager(const std::string& path);
    
    /**
     * @brief Saves a list of product IDs for a specific user.
     * 
     * @param userId The unique string ID of the user.
     * @param productIds A list of string IDs representing the products to save.
     */
    void saveUserProducts(const std::string& userId, const std::vector<std::string>& productIds) override;
   
    /**
     * @brief Loads all user data from persistent storage into the memory cache.
     */
    void loadAllData() override;
   
    /**
     * @brief Retrieves the list of product IDs associated with a specific user.
     * 
     * @param userId The unique string ID of the user to look up.
     * @return std::vector<std::string> A list of product IDs viewed by the user.
     */
    std::vector<std::string> getUserProducts(const std::string& userId) const override;
   
    /**
     * @brief Returns a read-only map of all cached users and their associated products.
     * 
     * @return const std::map<std::string, std::vector<std::string>>& A reference to the map containing all user data.
     */
    const std::map<std::string, std::vector<std::string>>& getAllUsersData() const override;
};

#endif