#include "PostCommand.h"
#include <stdexcept>  

using namespace std;

/**
 * Executes the POST command.
 *
 * Expected format:
 * POST <userid> <productid1> <productid2> ...
 *
 * Validates the input, checks whether the user already exists,
 * stores the products for the user, and returns an HTTP-style response.
 *
 * @param result Vector containing command arguments.
 * @return Response message indicating success or failure.
 */
string PostCommand::execute(const vector<string>& result) {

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

        // User already exists in the system
        if (!dataManager.getUserProducts(userID).empty()) {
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

        // Store the user and associated products
        dataManager.saveUserProducts(userID, productsId);

        // Successfully created
        return "201 Created\n";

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