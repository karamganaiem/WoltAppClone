#include "RecommendCommand.h"
#include <unordered_map>
#include <unordered_set>
#include <stdexcept>  
#include <string>     

using namespace std;

RecommendCommand::RecommendCommand(DataManager& dm) : dataManager(dm) {}

string RecommendCommand::execute(const vector<string>& result) {
    // Validation: ensure we have [recommend] [user] [product]
    if (result.size() < 3) {
        return "ERR: Usage: recommend [userid] [productid]";
    }

    try {
        // Convert input arguments
        int userId = stoi(result[1]);
        int productId = stoi(result[2]);

        // Load and convert data
        auto allData = dataManager.getAllUsersData();
        unordered_map<int, unordered_set<int>> converted;

        for (const auto& pair : allData) {
            int uid = stoi(pair.first);
            for (const string& p : pair.second) {
                converted[uid].insert(stoi(p));
            }
        }

        // Generate recommendations
        vector<int> recommendations = RecommendationEngine::recommendProducts(
            userId, productId, converted
        );

        // 2. Build the result string instead of printing
        if (recommendations.empty()) {
            return "OK: No recommendations found.";
        }

        string response = "";
        for (size_t i = 0; i < recommendations.size(); ++i) {
            response += to_string(recommendations[i]);
            if (i + 1 < recommendations.size()) {
                response += " ";
            }
        }

        return response;

    } catch (const std::invalid_argument& e) {
        return "ERR: UserID and ProductID must be numbers.";
    } catch (const std::exception& e) {
        return "ERR: An unexpected error occurred during recommendation.";
    }
}