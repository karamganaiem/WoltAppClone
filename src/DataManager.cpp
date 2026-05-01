#include "DataManager.h"
#include <fstream>
#include <sstream>
#include <iostream>  // FIX: This allows us to use std::cerr for errors

DataManager::DataManager(const std::string& path) : filePath(path) {
    loadAllData(); // Automatically load existing data on startup
}

void DataManager::saveUserProducts(int userId, const std::vector<int>& productIds) {
    userWatchHistory[userId] = productIds; // Update memory
    writeToFile(userId, productIds);      // Update disk
}

void DataManager::loadAllData() {
    std::ifstream inFile(filePath);
    if (!inFile.is_open()) return;

    userWatchHistory.clear(); // Prevent duplicates if re-loading
    std::string line;
    while (std::getline(inFile, line)) {
        std::stringstream ss(line);
        int userId, pid;
        if (!(ss >> userId)) continue;

        std::vector<int> products;
        while (ss >> pid) {
            products.push_back(pid);
        }
        userWatchHistory[userId] = products;
    }
    inFile.close();
}

std::vector<int> DataManager::getUserProducts(int userId) const {
    auto it = userWatchHistory.find(userId);
    if (it != userWatchHistory.end()) {
        return it->second;
    }
    return {}; // Return empty vector if user not found
}

void DataManager::writeToFile(int userId, const std::vector<int>& productIds) {
    std::ofstream outFile(filePath, std::ios::app);
    
    if (!outFile.is_open()) {
        // This will print to the console if the file fails to open
        std::cerr << "ERROR: Could not open file for writing: " << filePath << std::endl;
        return;
    }

    outFile << userId;
    for (int pid : productIds) {
        outFile << " " << pid;
    }
    outFile << "\n";
    
    // Explicitly close to ensure data is flushed to disk
    outFile.close(); 
}