#ifndef DATAMANAGER_H
#define DATAMANAGER_H

#include "IDataStorage.h"
#include <map>
#include <vector>
#include <string>

/**
 * @class DataManager
 * @brief Concrete implementation of IDataStorage using local text files for persistence.
 */
class DataManager : public IDataStorage {
private:
    std::string filePath;
    std::map<int, std::vector<int>> userWatchHistory;

    /**
     * @brief Appends user product data directly to the local file.
     * @param userId The ID of the user.
     * @param productIds A vector containing the IDs of the products watched.
     */
    void writeToFile(int userId, const std::vector<int>& productIds);

public:
    /**
     * @brief Constructs the DataManager and automatically loads existing file data.
     * @param path The relative or absolute path to the data storage file.
     */
    explicit DataManager(const std::string& path);
    
    void saveUserProducts(int userId, const std::vector<int>& productIds) override;

    void loadAllData() override;

    std::vector<int> getUserProducts(int userId) const override;

    const std::map<int, std::vector<int>>& getAllUsersData() const override;
};

#endif