#include "HelpCommand.h"

/**
 * Constructor
 *
 * Initializes the command with an output object
 * used for displaying messages to the user.
 */
HelpCommand::HelpCommand(IOutput& output)
    : out(output) {}

/**
 * Executes the help command.
 *
 * Prints all supported commands and their format.
 */
void HelpCommand::execute(const std::vector<std::string>& args) {

    // Print add command usage
    out.write("add [userid] [productid1] [productid2] ...\n");

    // Print recommend command usage
    out.write("recommend [userid] [productid]\n");

    // Print help command usage
    out.write("help\n");
}