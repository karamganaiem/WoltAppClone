#include "DataManager.h"
#include <fstream>
#include <sstream>

using namespace std;

DataManager::DataManager(const string& path) : filePath(path) {
    // Automatically loads existing file data on startup, satisfying the assignment requirement
    loadAllData();
}

void DataManager::saveUserProducts(const string& userId, const vector<string>& productIds) {
    auto& existingProducts = userWatchHistory[userId];
    
    for (const string& productId : productIds) {
        bool exists = false;
        for (const string& existingId : existingProducts) {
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
    ifstream inputFile(filePath);
    if (!inputFile.is_open()) return;

    userWatchHistory.clear();
    string line;
    while (getline(inputFile, line)) {
        stringstream lineParser(line);
        
        string userId, productId;
        
        if (!(lineParser >> userId)) continue;

        auto& existingProducts = userWatchHistory[userId];
        while (lineParser >> productId) {
             bool exists = false;
             for (const string& existingId : existingProducts) {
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

vector<string> DataManager::getUserProducts(const string& userId) const {
    auto searchResult = userWatchHistory.find(userId);
    
    if (searchResult != userWatchHistory.end()) {
        return searchResult->second;
    }
    return {}; 
}

void DataManager::writeToFile(const string& userId, const vector<string>& productIds) {
    ofstream outputFile(filePath, ios::app);
    
    if (!outputFile.is_open()) {
        return;
    }

    outputFile << userId;
    for (const string& productId : productIds) {
        outputFile << " " << productId;
    }
    outputFile << "\n";

    outputFile.close(); 
}

const map<string, vector<string>>& DataManager::getAllUsersData() const {
    return userWatchHistory;
}