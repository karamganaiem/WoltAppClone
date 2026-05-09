#ifndef RECOMMENDCOMMAND_H
#define RECOMMENDCOMMAND_H

#include "ICommand.h"
#include "recommendationEngine/RecommendationEngine.h"
#include "dataManager/DataManager.h"

/**
 * Command responsible for handling:
 * recommend [userid] [productid]
 *
 * Uses the recommendation engine to generate
 * product recommendations for a user.
 */
class RecommendCommand : public ICommand {

private:

    // Handles loading user/product data
    DataManager& dataManager;

public:

    /**
     * Constructor
     *
     * Receives a reference to the shared DataManager.
     */
    RecommendCommand(DataManager& dm);

    /**
     * Executes the recommend command.
     *
     * args format:
     * [0] = "recommend"
     * [1] = user ID
     * [2] = product ID
     */
    void execute(const std::vector<std::string>& args) override;
};

#endif