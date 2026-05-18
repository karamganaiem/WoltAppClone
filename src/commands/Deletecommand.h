#ifndef DELETECOMMAND_H
#define DELETECOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

using namespace std;


class DeleteCommand : public ICommand {
private:
    DataManager &dataManager;

public:
    explicit DeleteCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * returns std::string to match the new ICommand interface.
     */
    string execute(const vector<string> &args) override;
};

#endif