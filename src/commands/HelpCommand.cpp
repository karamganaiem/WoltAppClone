#include "HelpCommand.h"

/**
 * Executes the help command.
 *
 * Builds and returns a formatted string that lists all supported commands
 * and their expected argument formats.
 *
 * This is used to guide the user on how to interact with the system.
 *
 * @param args Command arguments (not used in this implementation).
 * @return A formatted help menu string.
 */
std::string HelpCommand::execute(const std::vector<std::string>& args) {

    // Only the single word "help" (any letter casing) is valid
    if (args.size() != 1) {
        return "400 Bad Request\n";
    }

    // String that accumulates all help instructions
    std::string helpMenu = "";

    // Available commands and their required arguments
    helpMenu += "DELETE, arguments: [userid] [productid1] [productid2] ...\n";
    helpMenu += "GET, arguments: [userid] [productid]\n";
    helpMenu += "PATCH, arguments: [userid] [productid1] [productid2] ...\n";
    helpMenu += "POST, arguments: [userid] [productid1] [productid2] ...\n";
    helpMenu += "help\n";

    return helpMenu;
}