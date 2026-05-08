#ifndef HELPCOMMAND_H
#define HELPCOMMAND_H

#include <vector>
#include <string>

#include "standardOutput/IOutput.h"
#include "ICommand.h"

/**
 * Command responsible for displaying
 * the supported application commands.
 */
class HelpCommand : public ICommand {

private:

    // Output abstraction used for printing messages
    IOutput& out;

public:

    /**
     * Constructor
     *
     * Receives an output object used
     * to display the help menu.
     */
    explicit HelpCommand(IOutput& output);

    /**
     * Executes the help command.
     *
     * Prints all supported commands.
     */
    void execute(const std::vector<std::string>& args) override;
};

#endif