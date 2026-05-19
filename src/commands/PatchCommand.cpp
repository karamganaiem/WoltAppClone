#include "PatchCommand.h"
#include <stdexcept>  

using namespace std;

/**
 * Executes the PATCH command.
 *
 * Expected format:
 * PATCH <userid> <productid1> <productid2> ...
 *
 * Validates the input, checks whether the user exists,
 * updates the user's product list,
 * and returns an HTTP-style response.
 *
 * @param result Vector containing command arguments.
 * @return Response message indicating success or failure.
 */
string PatchCommand::execute(const vector<string>& result) {

    // Request must contain at least:
    // command name + userid + one product id
    if (result.size() < 3) {
        return "400 Bad Request\n";
    }

    try {

        // Extract user ID
        string userID = result[1];

        // Validate that userID is numeric
        stoi(userID);

        // Negative user IDs are not allowed
        if (userID[0] == '-') {
            return "400 Bad Request\n";
        }

        // User must already exist in the system
        const auto& users = dataManager.getAllUsersData();

        if (users.find(userID) == users.end()) {
            return "404 Not Found\n";
        }

        // Vector for storing validated product IDs
        vector<string> productsId;

        // Validate all product IDs
        for (size_t i = 2; i < result.size(); ++i) {

            // Ensure product ID is numeric
            stoi(result[i]);

            // Negative product IDs are not allowed
            if (result[i][0] == '-') {
                return "400 Bad Request\n";
            }

            // Save valid product ID
            productsId.push_back(result[i]);
        }

        // Update the existing user's products
        dataManager.saveUserProducts(userID, productsId);

        // Successfully updated
        return "204 No Content\n";
    }

    // Non-numeric value detected
    catch (const invalid_argument&) {
        return "400 Bad Request\n";
    }

    // Number too large/small for integer conversion
    catch (const out_of_range&) {
        return "400 Bad Request\n";
    }
}