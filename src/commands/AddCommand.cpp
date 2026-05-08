#include "AddCommand.h"

using namespace std;

/**
 * Executes the add command.
 *
 * Expected format:
 * add [userid] [productid1] [productid2] ...
 *
 * Saves the given products for the specified user.
 */
void AddCommand::execute(const vector<string>& result) {

    // Extract the user ID
    string userID = result[1];

    // Store all product IDs
    vector<string> productsId;

    // Start from index 2 because:
    // result[0] = command name ("add")
    // result[1] = user ID
    for (size_t i = 2; i < result.size(); ++i) {

        // Add each product ID to the vector
        productsId.push_back(result[i]);
    }

    // Save the user and products in the data manager
    dataManager.saveUserProducts(userID, productsId);
}