#include "DataManager.h"
#include <fstream>
#include <sstream>

DataManager::DataManager(const std::string& path) : filePath(path) {
    loadAllData();
}

void DataManager::saveUserProducts(int userId, const std::vector<int>& productIds) {
    auto& existingProducts = userWatchHistory[userId];
    for (int productId : productIds) {
        bool exists = false;
        for (int existingId : existingProducts) {
            if (existingId == productId) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            existingProducts.push_back(productId);
        }
    }
    writeToFile(userId, productIds);
}

void DataManager::loadAllData() {
    std::ifstream inputFile(filePath);
    if (!inputFile.is_open()) return;

    userWatchHistory.clear();
    std::string line;
    while (std::getline(inputFile, line)) {
        std::stringstream lineParser(line);
        int userId, productId;
        
        if (!(lineParser >> userId)) continue;

        auto& existingProducts = userWatchHistory[userId];
        while (lineParser >> productId) {
             bool exists = false;
             for (int existingId : existingProducts) {
                 if (existingId == productId) {
                     exists = true;
                     break;
                 }
             }
             if (!exists) {
                 existingProducts.push_back(productId);
             }
        }
    }
    inputFile.close();
}

std::vector<int> DataManager::getUserProducts(int userId) const {
    auto searchResult = userWatchHistory.find(userId);
    
    if (searchResult != userWatchHistory.end()) {
        return searchResult->second;
    }
    return {}; 
}

void DataManager::writeToFile(int userId, const std::vector<int>& productIds) {
    std::ofstream outputFile(filePath, std::ios::app);
    
    if (!outputFile.is_open()) {
        return;
    }

    outputFile << userId;
    for (int productId : productIds) {
        outputFile << " " << productId;
    }
    outputFile << "\n";

    outputFile.close(); 
}

const std::map<int, std::vector<int>>& DataManager::getAllUsersData() const {
    return userWatchHistory;
}