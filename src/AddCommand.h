#ifndef ADDCOMMAND_H
#define ADDCOMMAND_H

#include "ICommand.h"
#include "DataManager.h"

class AddCommand : public ICommand {
private:
    DataManager &dataManager;

public:
    explicit AddCommand(DataManager &dm) : dataManager(dm) {}

    void execute(const std::vector<std::string> &args) override;
};

#endif