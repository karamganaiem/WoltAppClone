#ifndef IDATASTORAGE_H
#define IDATASTORAGE_H

#include <vector>
#include <string>

class IDataStorage {
public:
    virtual ~IDataStorage() = default;
    
    // Requirement: Automated saving of user history
    virtual void saveUserProducts(int userId, const std::vector<int>& productIds) = 0;
    
    // Requirement: Loading data from file on system startup
    virtual void loadAllData() = 0;
    
    // Requirement: Providing data to the recommendation engine
    virtual std::vector<int> getUserProducts(int userId) const = 0;
};

#endif