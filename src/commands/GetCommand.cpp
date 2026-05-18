#include "GetCommand.h"
#include <unordered_map>
#include <unordered_set>
#include <stdexcept>
#include <string>
#include <cctype>

using namespace std;

string GetCommand::execute(const vector<string>& result) {

    // Must be: GET userId productId
    if (result.size() < 3) {
        return "400 Bad Request\n";
    }

    const string& userStr = result[1];
    const string& productStr = result[2];

    // Reject negative numbers early
    if (userStr[0] == '-' || productStr[0] == '-') {
        return "400 Bad Request\n";
    }

    // Ensure both inputs are numeric (prevents stoi crashes)
    for (char c : userStr) {
        if (!isdigit(c)) return "400 Bad Request\n";
    }
    for (char c : productStr) {
        if (!isdigit(c)) return "400 Bad Request\n";
    }

    int userId, productId;

    try {
        userId = stoi(userStr);
        productId = stoi(productStr);
    } catch (...) {
        return "400 Bad Request\n";
    }

    // Load data
    const auto& allData = dataManager.getAllUsersData();

    // User must exist
    if (allData.find(userStr) == allData.end()) {
        return "404 Not Found\n";
    }

    // Convert dataset for recommendation engine
    unordered_map<int, unordered_set<int>> converted;

    try {
        for (const auto& pair : allData) {

            if (pair.first.empty() || pair.first[0] == '-') {
                continue;
            }

            int uid = stoi(pair.first);

            for (const string& p : pair.second) {
                if (p.empty() || p[0] == '-') continue;

                converted[uid].insert(stoi(p));
            }
        }
    } catch (...) {
        return "400 Bad Request\n";
    }

    // Generate recommendations
    vector<int> recommendations =
        RecommendationEngine::recommendProducts(userId, productId, converted);

    // IMPORTANT FIX: never return empty string
    string response = "200 Ok\n\n";

    for (size_t i = 0; i < recommendations.size(); ++i) {
        response += to_string(recommendations[i]);
        if (i + 1 < recommendations.size()) {
            response += " ";
        }
    }

    response += "\n";  // keep output format consistent

    return response;
}