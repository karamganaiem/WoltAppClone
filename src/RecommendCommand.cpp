#include "RecommendCommand.h"
#include <iostream>
#include <string>
#include <unordered_map>
#include <unordered_set>

using namespace std;


RecommendCommand::RecommendCommand(DataManager& dm)
    : dataManager(dm) {}

void RecommendCommand::execute(const vector<string>& result) {

    try {
        int userId = stoi(result[1]);
        int productId = stoi(result[2]);

        // STEP 1: get ALL data (not just one user)
        auto allData = dataManager.getAllUsersData();
        
        // STEP 2: convert string → int structure
        unordered_map<int, unordered_set<int>> converted;

        for (const auto& pair : allData) {
            const string& userStr = pair.first;
            const vector<string>& productsStr = pair.second;

            int uid = stoi(userStr);

            for (const string& p : productsStr) {
                converted[uid].insert(stoi(p));
            }
        }

        // STEP 3: call engine
        vector<int> recommendations =
            RecommendationEngine::recommendProducts(
                userId,
                productId,
                converted
            );

        // STEP 4: print
        for (size_t i = 0; i < recommendations.size(); ++i) {
            cout << recommendations[i];
            if (i + 1 < recommendations.size()) cout << " ";
        }

        cout << endl;
    }
    catch (...) {
        return; // invalid input
    }
}
