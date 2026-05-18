#include "HelpCommand.h"

/**
 * Executes the help command.
 * Returns a single string containing all usage instructions.
 */
std::string HelpCommand::execute(const std::vector<std::string>& args) {
    std::string helpMenu = "";

    helpMenu += "DELETE, arguments:[userid] [productid1] [productid2] ...\n";
    helpMenu += "GET, arguments:[userid] [productid]\n";
    helpMenu += "PATCH, arguments:[userid] [productid1] [productid2] ...\n";
    helpMenu += "POST, arguments:[userid] [productid1] [productid2] ...\n";
    helpMenu += "help\n";
    return helpMenu;
}