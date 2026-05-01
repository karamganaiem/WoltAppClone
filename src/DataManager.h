#ifndef DATAMANAGER_H
#define DATAMANAGER_H

#include "IDataStorage.h"
#include <map>

class DataManager : public IDataStorage {
private:
    std::string filePath;
    std::map<int, std::vector<int>> userWatchHistory; // Fast in-memory access

    // Internal helper for file writing
    void writeToFile(int userId, const std::vector<int>& productIds);

public:
    explicit DataManager(const std::string& path);
    
    void saveUserProducts(int userId, const std::vector<int>& productIds) override;
    void loadAllData() override;
    std::vector<int> getUserProducts(int userId) const override;
};

#endif