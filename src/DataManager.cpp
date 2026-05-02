#include "DataManager.h"
#include <fstream>
#include <sstream>
#include <iostream>

DataManager::DataManager(const std::string& path) : filePath(path) {
    loadAllData();
}

void DataManager::saveUserProducts(int userId, const std::vector<int>& productIds) {
    userWatchHistory[userId] = productIds; 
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

        std::vector<int> products;
        while (lineParser >> productId) {
            products.push_back(productId);
        }
        userWatchHistory[userId] = products;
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
        std::cerr << "ERROR: Could not open file for writing: " << filePath << std::endl;
        return;
    }

    outputFile << userId;
    for (int productId : productIds) {
        outputFile << " " << productId;
    }
    outputFile << "\n";

    outputFile.close(); 
}