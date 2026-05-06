#include "AddCommand.h"
#include <stdexcept>

void AddCommand::execute(const std::vector<std::string> &result) {

    // check if the command has enough arguments
    if (result.size() < 3)
        return;

// trying to convert the userID and movieID from string to unsigned long int
    try {
        // userID cannot be negative
        if (result[1][0] == '-') {
            return;  // Invalid userId, ignore the command
        }
        // parsing the user ID from the second argument
        unsigned long int userID = std::stoul(result[1]);


        vector<unsigned long int> productsId;
        // parse and add all the product IDs to the user's data
        for (size_t i = 2; i < result.size(); ++i) {
            if (result[i][0] == '-') {
            return;  // Invalid productId, ignore the command
        }
            productsId.push_back(stoul(result[i]));
        }
        dataManager.saveUserProducts(userID, productsId);

    } catch (const std::invalid_argument &e) {
        //if the converting faield ignore
        return;
    } catch (const std::out_of_range &e) {
        // if the number is out of range ignore
        return;
    }

}