#ifndef PATCHCOMMAND_H
#define PATCHCOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

using namespace std;


class PatchCommand : public ICommand {
private:
    DataManager &dataManager;

public:
    explicit PatchCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * returns std::string to match the new ICommand interface.
     */
    string execute(const vector<string> &args) override;
};

#endif