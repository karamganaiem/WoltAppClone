#ifndef POSTCOMMAND_H
#define POSTCOMMAND_H

#include "ICommand.h"
#include "dataManager/DataManager.h"
#include <string>
#include <vector>

using namespace std;

/**
 * Command responsible for handling POST requests.
 *
 * This command receives user arguments,
 * validates them, and sends the relevant
 * data to the DataManager.
 */
class PostCommand : public ICommand {

private:
    /**
     * Reference to the application's data manager.
     *
     * Used for storing and managing recommendation data.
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
    explicit PostCommand(DataManager &dm) : dataManager(dm) {}

    /**
     * Executes the POST command.
     *
     * Receives command arguments from the client,
     * processes the request, and returns a response string.
     *
     * @param args Vector containing command arguments.
     * @return Result message after execution.
     */
    string execute(const vector<string> &args) override;
};

#endif