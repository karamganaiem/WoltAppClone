#ifndef DELETECOMMAND_H
#define DELETECOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

using namespace std;

/**
 * Command responsible for handling DELETE requests.
 *
 * This command removes a user and/or their associated product data
 * from the system using the DataManager.
 */
class DeleteCommand : public ICommand {

private:

    /**
     * Reference to the application's DataManager.
     *
     * Used to access and modify stored user-product data.
     */
    DataManager &dataManager;

public:

    /**
     * Constructor.
     *
     * Initializes the command with a reference
     * to the shared DataManager instance.
     *
     */
    explicit DeleteCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * Executes the DELETE command.
     *
     * Processes input arguments, removes the requested data,
     * and returns an HTTP-style response string.
     *
     * @param args Vector containing command arguments.
     * @return Result message indicating success or failure.
     */
    string execute(const vector<string> &args) override;
};

#endif