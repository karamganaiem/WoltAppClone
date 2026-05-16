#ifndef ADDCOMMAND_H
#define ADDCOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

class AddCommand : public ICommand {
private:
    DataManager &dataManager;

public:
    explicit AddCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * returns std::string to match the new ICommand interface.
     */
    std::string execute(const std::vector<std::string> &args) override;
};

#endif