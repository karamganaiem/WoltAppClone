#include "AddCommand.h"

using namespace std;

std::string AddCommand::execute(const vector<string>& result) {
    // Basic Validation: Need at least "add" and a "userID"
    if (result.size() < 2) {
        return "ERR: Usage: add [userid] [productid1] [productid2] ...";
    }

    string userID = result[1];
    vector<string> productsId;

    // Extract product IDs
    for (size_t i = 2; i < result.size(); ++i) {
        productsId.push_back(result[i]);
    }

    // Perform the work
    dataManager.saveUserProducts(userID, productsId);

    // Return the message that the App will send to the client
    return "OK: Added " + to_string(productsId.size()) + " products for user " + userID;
}