#include "PatchCommand.h"
#include <stdexcept>  

using namespace std;


string PatchCommand::execute(const vector<string>& result) {

    // PATCH userid productid...
    if (result.size() < 3) {
        return "400 Bad Request\n";
    }

    try {

        string userID = result[1];

        // Validate userID numeric
        stoi(userID);

        // Negative userID invalid
        if (userID[0] == '-') {
            return "400 Bad Request\n";
        }

        // User must exist
        const auto& users = dataManager.getAllUsersData();

        if (users.find(userID) == users.end()) {
            return "404 Not Found\n";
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

        // Add products to existing user
        dataManager.saveUserProducts(userID, productsId);

        return "204 No Content\n";
    }
    catch (const invalid_argument&) {
        return "400 Bad Request\n";
    }
    catch (const out_of_range&) {
        return "400 Bad Request\n";
    }
}