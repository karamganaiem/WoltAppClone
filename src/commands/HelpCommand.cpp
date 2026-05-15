#include "HelpCommand.h"

/**
 * Executes the help command.
 * Returns a single string containing all usage instructions.
 */
std::string HelpCommand::execute(const std::vector<std::string>& args) {
    std::string helpMenu = "";

    helpMenu += "add [userid] [productid1] [productid2] ...\n";
    helpMenu += "recommend [userid] [productid]\n";
    helpMenu += "help\n";
    helpMenu += "exit";

    return helpMenu;
}