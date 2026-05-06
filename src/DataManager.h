#ifndef DATAMANAGER_H
#define DATAMANAGER_H

#include "IDataStorage.h"
#include <map>
#include <vector>
#include <string>

using namespace std;

/**
 * @class DataManager
 * @brief Concrete implementation of IDataStorage using local text files for persistence.
 */
class DataManager : public IDataStorage {
private:
    std::string filePath;
    std::map<std::string, std::vector<std::string>> userWatchHistory;
    /**
     * @brief Appends user product data directly to the local file.
     * @param userId The ID of the user.
     * @param productIds A vector containing the IDs of the products watched.
     */
void writeToFile(const std::string& userId, const std::vector<std::string>& productIds);

public:
    /**
     * @brief Constructs the DataManager and automatically loads existing file data.
     * @param path The relative or absolute path to the data storage file. 
     *             (Remember: The assignment requires this to be inside the "data/" folder!)
     */
    explicit DataManager(const std::string& path);
    
    void saveUserProducts(const std::string& userId, const std::vector<std::string>& productIds) override;

    void loadAllData() override;

    std::vector<std::string> getUserProducts(const std::string& userId) const override;

    const std::map<std::string, std::vector<std::string>>& getAllUsersData() const override;
};

#endif