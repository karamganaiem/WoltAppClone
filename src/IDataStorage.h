#ifndef IDATASTORAGE_H
#define IDATASTORAGE_H

#include <vector>
#include <string>
#include <map>

/**
 * @interface IDataStorage
 * @brief Abstract interface for defining how user watch history data is stored and retrieved.
 */
class IDataStorage {
public:
    virtual ~IDataStorage() = default;
    
    /**
     * @brief Saves a list of watched products for a specific user.
     * @param userId The ID of the user.
     * @param productIds A vector containing the IDs of the products watched.
     */
    virtual void saveUserProducts(const std::string& userId, const std::vector<std::string>& productIds) = 0;
    
    /**
     * @brief Loads all persisted user data into memory. 
     * Usually called upon system startup.
     */
    virtual void loadAllData() = 0;
    
    /**
     * @brief Retrieves the list of products watched by a specific user.
     * @param userId The ID of the user to search for.
     * @return A vector of product IDs watched by the user, or an empty vector if none exist.
     */
    virtual std::vector<std::string> getUserProducts(const std::string& userId) const = 0;

    /**
     * @brief Retrieves the entire database of users and their watched products.
     * Returned by const reference to prevent expensive memory copying.
     * @return A constant reference to a map of user IDs and their corresponding product vectors.
     */
    virtual const std::map<std::string, std::vector<std::string>>& getAllUsersData() const = 0;
};

#endif