#ifndef GETCOMMAND_H
#define GETCOMMAND_H

#include <vector>
#include <string>
#include "ICommand.h"
#include "recommendationEngine/RecommendationEngine.h"
#include "dataManager/DataManager.h"

/**
 * Command responsible for handling GET requests.
 *
 * This command retrieves recommendation results
 * for a specific user and product using the
 * recommendation engine and stored user data.
 */
class GetCommand : public ICommand {

private:

    /**
     * Reference to the application's DataManager.
     *
     * Used to access stored user-product data
     * required for generating recommendations.
     */
    DataManager& dataManager;

public:

    /**
     * Constructor.
     *
     * Initializes the command with a reference
     * to the shared DataManager instance.
     *
     */
    explicit GetCommand(DataManager& dm) : dataManager(dm) {}

    /**
     * Executes the GET command.
     *
     * Processes the input arguments and returns
     * a recommendation result as a string.
     *
     * @param args Vector containing command arguments.
     * @return Recommendation result formatted as a string.
     */
    std::string execute(const std::vector<std::string>& args) override;
};

#endif