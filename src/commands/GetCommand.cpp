#include "GetCommand.h"
#include <unordered_map>
#include <unordered_set>
#include <stdexcept>
#include <string>
#include <cctype>

using namespace std;

/**
 * Executes the GET command.
 *
 * Expected format:
 * GET <userId> <productId>
 *
 * This function validates the input, ensures the user exists,
 * converts stored data into a format suitable for the recommendation engine,
 * and returns a list of recommended products.
 *
 * @param result Vector containing command arguments.
 * @return HTTP-style response string with recommendations or error message.
 */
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
        if (!isdigit(static_cast<unsigned char>(c)))
            return "400 Bad Request\n";
    }

    for (char c : productStr) {
        if (!isdigit(static_cast<unsigned char>(c)))
            return "400 Bad Request\n";
    }

    int userId, productId;

    try {
        // Convert validated strings to integers
        userId = stoi(userStr);
        productId = stoi(productStr);
    } catch (...) {
        return "400 Bad Request\n";
    }

    // Load all stored user-product data
    const auto& allData = dataManager.getAllUsersData();

    // User must exist in the system
    if (allData.find(userStr) == allData.end()) {
        return "404 Not Found\n";
    }

    // Convert dataset into structure required by recommendation engine
    unordered_map<int, unordered_set<int>> converted;

    try {
        for (const auto& pair : allData) {

            // Skip invalid user IDs
            if (pair.first.empty() || pair.first[0] == '-') {
                continue;
            }

            int uid = stoi(pair.first);

            for (const string& p : pair.second) {

                // Skip invalid product IDs
                if (p.empty() || p[0] == '-') {
                    continue;
                }

                converted[uid].insert(stoi(p));
            }
        }
    } catch (...) {
        return "400 Bad Request\n";
    }

    // Generate recommendations using the engine
    vector<int> recommendations =
        RecommendationEngine::recommendProducts(userId, productId, converted);

    // Build response (never return empty output)
    string response = "200 Ok\n\n";

    for (size_t i = 0; i < recommendations.size(); ++i) {
        response += to_string(recommendations[i]);

        // Add space between results
        if (i + 1 < recommendations.size()) {
            response += " ";
        }
    }

    response += "\n";  // keep output format consistent

    return response;
}