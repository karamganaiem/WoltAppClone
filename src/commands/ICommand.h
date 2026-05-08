#ifndef ICOMMAND_H
#define ICOMMAND_H

#include <vector>
#include <string>

using namespace std;

/**
 * Interface for all application commands.
 *
 * Every command in the system must implement
 * the execute function.
 */
class ICommand {

public:

    /**
     * Executes a command using the given arguments.
     *
     * result contains:
     * [0] = command name
     * [1..] = command arguments
     */
    virtual void execute(const vector<string> &result) = 0;

    /**
     * Virtual destructor for proper polymorphic cleanup.
     */
    virtual ~ICommand() = default;
};

#endif