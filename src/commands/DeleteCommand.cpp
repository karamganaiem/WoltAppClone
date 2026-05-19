#include "DeleteCommand.h"
#include <stdexcept>  

using namespace std;

// Execute DELETE command: removes products from a user
string DeleteCommand::execute(const vector<string>& result) {

    // Basic validation: must have at least DELETE, userId, and 1 product
    if (result.size() < 3) {
        return "400 Bad Request\n";
    }

    // Reject negative userId immediately
    if (result[1][0] == '-') {
        return "400 Bad Request\n";
    }

    try {

        // Extract user ID
        string userID = result[1];

        // Ensure userId is numeric (throws exception if not)
        stoi(userID);

        // Get all users from cache
        const auto& users = dataManager.getAllUsersData();

        // Check if user exists in system
        if (users.find(userID) == users.end()) {
            return "404 Not Found\n";
        }

        // Store product IDs to delete
        vector<string> productsId;

        // Validate and collect product IDs
        for (size_t i = 2; i < result.size(); ++i) {

            // Ensure product ID is numeric
            stoi(result[i]);

            // Reject negative product IDs
            if (result[i][0] == '-') {
                return "400 Bad Request\n";
            }

            // Add valid product ID to deletion list
            productsId.push_back(result[i]);
        }

        // Delete products in order; stop with 404 when one is missing.
        // Earlier deletions in the same request are kept.
        for (const string& product : productsId) {
            vector<string> current = dataManager.getUserProducts(userID);
            bool found = false;

            for (const string& owned : current) {
                if (owned == product) {
                    found = true;
                    break;
                }
            }

            if (!found) {
                return "404 Not Found\n";
            }
            // Perform deletion in DataManager
            dataManager.deleteProducts(userID, {product});
        }
        // Successful deletion response

        return "204 No Content\n";

    } catch (const invalid_argument&) {

        // Non-numeric input detected
        return "400 Bad Request\n";

    } catch (const out_of_range&) {

        // Numeric value too large / invalid range
        return "400 Bad Request\n";
    }
}