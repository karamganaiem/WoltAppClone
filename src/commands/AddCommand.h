#ifndef ADDCOMMAND_H
#define ADDCOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"

/**
 * Command responsible for handling:
 * add [userid] [productid1] [productid2] ...
 *
 * Saves products for a specific user
 * using the DataManager.
 */
class AddCommand : public ICommand {

private:

    // Handles storage and retrieval of data
    DataManager &dataManager;

public:

    /**
     * Constructor
     *
     * Receives a reference to the shared DataManager.
     */
    explicit AddCommand(DataManager &dm)
        : dataManager(dm) {}

    /**
     * Executes the add command.
     *
     * args format:
     * [0] = "add"
     * [1] = user ID
     * [2...] = product IDs
     */
    void execute(const std::vector<std::string> &args) override;
};

#endif