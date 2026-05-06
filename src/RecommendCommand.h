#ifndef RECOMMENDCOMMAND_H
#define RECOMMENDCOMMAND_H

#include "ICommand.h"
#include "RecommendationEngine.h"

class RecommendCommand : public ICommand {
private:
    RecommendationEngine& recommender;

public:
    explicit RecommendCommand(Recommender& rec) : recommender(rec) {}
    void execute(const std::vector<std::string>& args) override;
};

#endif