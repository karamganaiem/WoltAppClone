#ifndef GETCOMMAND_H
#define GETCOMMAND_H

#include <vector>
#include <string>
#include "ICommand.h"
#include "recommendationEngine/RecommendationEngine.h"
#include "dataManager/DataManager.h"

class GetCommand : public ICommand {
private:
    DataManager& dataManager;

public:
    explicit GetCommand(DataManager& dm) : dataManager(dm) {}

    /**
     * returns the recommendation result as a string.
     */
    std::string execute(const std::vector<std::string>& args) override;
};

#endif