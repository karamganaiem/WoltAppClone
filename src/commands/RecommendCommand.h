#ifndef RECOMMENDCOMMAND_H
#define RECOMMENDCOMMAND_H

#include <vector>
#include <string>
#include "ICommand.h"
#include "recommendationEngine/RecommendationEngine.h"
#include "dataManager/DataManager.h"

class RecommendCommand : public ICommand {
private:
    DataManager& dataManager;

public:
    RecommendCommand(DataManager& dm);

    /**
     * returns the recommendation result as a string.
     */
    std::string execute(const std::vector<std::string>& args) override;
};

#endif