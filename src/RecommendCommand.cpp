#include "RecommendCommand.h"

void RecommendCommand::execute(const std::vector<std::string> &result) {
    // check if the command had 3 arguments (command userID productID)
    if (result.size() != 3) { // recommand 1 103
        return;
    }
    // trying to convert the userID and productID from string to unsigned long int
    try {
        // userID cannot be negative
        if (result[1][0] == '-') {
            return;  // Invalid userId, ignore the command
        }

        // movieID cannot be negative
        if (result[2][0] == '-') {
            return;  // Invalid productId, ignore the command
        }

        // parse the user ID and product ID from the command
        unsigned long int userId = std::stoul(result[1]);
        unsigned long int productId = std::stoul(result[2]);
        auto recommendations = RecommendationEngine::recommendProducts(userId, productId, dataManager.getUserProducts());
        // get product recommendations based on the user and product ID
        for (const auto &product: recommendations) {
            std::cout << std::to_string(product) << std::endl;
            std::cout << " " << std::endl;
        }
            std::cout << "\n" << std::endl;

    } catch (const std::invalid_argument &e) {
        //if the converting failed
        return;
    } catch (const std::out_of_range &e) {
        // if the number is out of range
        return;
    }
}