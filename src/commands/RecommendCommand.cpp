#include "RecommendCommand.h"

#include <iostream>
#include <string>
#include <unordered_map>
#include <unordered_set>

using namespace std;

/**
 * Constructor
 *
 * Initializes the command with a reference
 * to the shared DataManager.
 */
RecommendCommand::RecommendCommand(DataManager& dm)
    : dataManager(dm) {}

/**
 * Executes the recommend command.
 *
 * Expected format:
 * recommend [userid] [productid]
 *
 * Generates recommendations for the given user
 * based on the recommendation engine.
 */
void RecommendCommand::execute(const vector<string>& result) {

    try {

        // Convert input arguments to integers
        int userId = stoi(result[1]);
        int productId = stoi(result[2]);

        // Load all users data from storage
        auto allData = dataManager.getAllUsersData();

        // Structure required by the recommendation engine:
        // userId -> set of productIds
        unordered_map<int, unordered_set<int>> converted;

        // Convert string-based data into integer-based data
        for (const auto& pair : allData) {

            const string& userStr = pair.first;
            const vector<string>& productsStr = pair.second;

            // Convert user ID to integer
            int uid = stoi(userStr);

            // Convert every product ID to integer
            for (const string& p : productsStr) {

                converted[uid].insert(stoi(p));
            }
        }

        // Generate recommendations
        vector<int> recommendations =
            RecommendationEngine::recommendProducts(
                userId,
                productId,
                converted
            );

        // Print recommendations separated by spaces
        for (size_t i = 0; i < recommendations.size(); ++i) {

            cout << recommendations[i];

            // Avoid trailing space
            if (i + 1 < recommendations.size()) {
                cout << " ";
            }
        }

        // End output line
        cout << endl;
    }

    // Ignore invalid input or conversion failures
    catch (...) {

        return;
    }
}