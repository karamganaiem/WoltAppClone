#include "PostCommand.h"

using namespace std;

string PostCommand::execute(const vector<string>& result) {

    // Need at least POST userid productid
    if (result.size() < 3) {
        return "400 Bad Request\n";
    }

    try {

        string userID = result[1];

        // Validate userID numeric
        stoi(userID);

        // Negative userID not allowed
        if (userID[0] == '-') {
            return "400 Bad Request\n";
        }

        // Check existing user
        const auto& users = dataManager.getAllUsersData();

        if (users.find(userID) != users.end()) {
            return "400 Bad Request\n";
        }

        vector<string> productsId;

        // Validate products
        for (size_t i = 2; i < result.size(); ++i) {

            stoi(result[i]);

            if (result[i][0] == '-') {
                return "400 Bad Request\n";
            }

            productsId.push_back(result[i]);
        }

        // Save user
        dataManager.saveUserProducts(userID, productsId);

        return "201 Created\n";

    }
    catch (const invalid_argument&) {
        return "400 Bad Request\n";
    }
    catch (const out_of_range&) {
        return "400 Bad Request\n";
    }
}