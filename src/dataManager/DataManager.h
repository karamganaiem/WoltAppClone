#ifndef DATAMANAGER_H
#define DATAMANAGER_H

#include "IDataStorage.h"
#include "FileStorage.h"
#include "UserCache.h"
#include <string>
#include <vector>
#include <map>

class DataManager : public IDataStorage {
private:
    FileStorage fileStorage;
    UserCache userCache;

public:
    explicit DataManager(const std::string& path);
    
    void saveUserProducts(const std::string& userId, const std::vector<std::string>& productIds) override;
   
    void loadAllData() override;
   
    std::vector<std::string> getUserProducts(const std::string& userId) const override;
   
    const std::map<std::string, std::vector<std::string>>& getAllUsersData() const override;
};

#endif