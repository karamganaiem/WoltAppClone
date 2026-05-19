#ifndef PATCHCOMMAND_H
#define PATCHCOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

using namespace std;

/**
 * Command responsible for handling PATCH requests.
 *
 * This command updates an existing user's
 * product recommendations in the system.
 */
class PatchCommand : public ICommand {

private:

    /**
     * Reference to the application's data manager.
     *
     * Used for accessing and updating stored user data.
     */
    DataManager &dataManager;

public:

    /**
     * Constructor.
     *
     * Initializes the command with a reference
     * to the shared DataManager instance.
     *
     * @param dm Reference to DataManager object.
     */
    explicit PatchCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * Executes the PATCH command.
     *
     * Receives command arguments from the client,
     * updates the relevant user data,
     * and returns a response string.
     *
     * @param args Vector containing command arguments.
     * @return Result message after execution.
     */
    string execute(const vector<string> &args) override;
};

#endif