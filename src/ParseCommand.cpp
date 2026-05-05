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

/*
 * Checks whether the first token is a recognized command type.
 * 
 */
bool ParseCommand::isValidCommand(const vector<string> &tokens) const {
    // Cannot validate an empty token list
    if (tokens.empty()) {
        return false;
    }

    // Extract the command type (first token)
    string commandType = tokens[0];

    // Check against the list of supported commands
    return (commandType == "add" ||
            commandType == "recommend" ||
            commandType == "help");
}
