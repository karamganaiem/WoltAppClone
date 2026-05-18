#include "GetCommand.h"
#include <unordered_map>
#include <unordered_set>
#include <stdexcept>  
#include <string>     

using namespace std;

GetCommand::GetCommand(DataManager& dm) : dataManager(dm) {}

string GetCommand::execute(const vector<string>& result) {
    // Validation: ensure we have [GET] [user] [product]
    if (result.size() < 3)
        return "400 Bad Request\n";
    
    if (result[1][0] == '-' || result[2][0] == '-') {
        return "400 Bad Request\n";
    }


    try {
        // Convert input arguments
        int userId = stoi(result[1]);
        int productId = stoi(result[2]);

        // Load and convert data
        auto allData = dataManager.getAllUsersData();

        if (allData.find(userId) == allData.end()) {
            return "404 Not Found\n";
        }

        unordered_map<int, unordered_set<int>> converted;

        for (const auto& pair : allData) {
            int uid = stoi(pair.first);
            for (const string& p : pair.second) {
                converted[uid].insert(stoi(p));
            }
        }

        // Generate recommendations
        vector<int> recommendations = RecommendationEngine::recommendProducts(userId, productId, converted);

        // 2. Build the result string instead of printing
        if (recommendations.empty()) {
            return "";
        }

        string response = "200 Ok\n\n";
        for (size_t i = 0; i < recommendations.size(); ++i) {
            response += to_string(recommendations[i]);
            if (i + 1 < recommendations.size()) {
                response += " ";
            }
        }

        return response;

    } catch (const std::invalid_argument& e) {
        return "400 Bad Request\n";
    } catch (const std::exception& e) {
        return "400 Bad Request\n";
    }
}