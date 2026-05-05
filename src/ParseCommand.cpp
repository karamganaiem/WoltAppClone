#include "ParseCommand.h"
using namespace std;


/**
 * Checks whether the given command string is valid for parsing.
 * 
 */
bool ParseCommand::isValidInput(const std::string &command) const {
    // Reject empty commands
    if (command.empty()) {
        return false;
    }

    // Reject commands containing tab characters (only spaces are allowed as delimiters)
    for (char c : command) {
        if (c == '\t') {
            return false;
        }
    }

    return true;
}

