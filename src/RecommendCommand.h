#ifndef RECOMMENDCOMMAND_H
#define RECOMMENDCOMMAND_H

#include "ICommand.h"
#include "RecommendationEngine.h"
#include "DataManager.h"


class RecommendCommand : public ICommand {
private:
    DataManager& dataManager;

public:
    RecommendCommand(DataManager& dm);
    void execute(const std::vector<std::string>& args) override;
};

#endif