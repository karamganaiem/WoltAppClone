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
    string filePath;
    
    map<string, vector<string>> userWatchHistory;

    /**
     * @brief Appends user product data directly to the local file.
     * @param userId The ID of the user.
     * @param productIds A vector containing the IDs of the products watched.
     */
    void writeToFile(const string& userId, const vector<string>& productIds);

public:
    /**
     * @brief Constructs the DataManager and automatically loads existing file data.
     * @param path The relative or absolute path to the data storage file. 
     *             (Remember: The assignment requires this to be inside the "data/" folder!)
     */
    explicit DataManager(const string& path);
    
    void saveUserProducts(const string& userId, const vector<string>& productIds) override;

    void loadAllData() override;

    vector<string> getUserProducts(const string& userId) const override;

    const map<string, vector<string>>& getAllUsersData() const override;
};

#endif