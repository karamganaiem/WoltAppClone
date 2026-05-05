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



/**
 * Splits a command string into individual tokens separated by spaces.
 */
std::vector<std::string> ParseCommand::splitCommand(const std::string &commandToSplit) const {

    vector<string> splittedcommand;

    // Step 1: Validate that the input string is well-formed
    if (!isValidInput(commandToSplit)) {
        return {};  // Return empty vector for invalid input
    }

    // Initialize pointers for substring extraction
    size_t startCommand = 0;                          // Start index of current token
    size_t endCommand = commandToSplit.find(' ');     // End index (position of next space)

    // Step 2: Iterate through the string, extracting tokens delimited by spaces
    while (endCommand != string::npos) {
        // Extract substring from startCommand to endCommand
        string splitted = commandToSplit.substr(startCommand, endCommand - startCommand);

        // Only add non-empty tokens (handles consecutive spaces)
        if (!splitted.empty()) {
            splittedcommand.push_back(splitted);
        }

        // Move start pointer past the space
        startCommand = endCommand + 1;
        // Find the next space
        endCommand = commandToSplit.find(' ', startCommand);
    }

    // Step 3: Handle the last token (after the final space, or the entire string if no spaces)
    string lastWord = commandToSplit.substr(startCommand);
    if (!lastWord.empty()) {
        splittedcommand.push_back(lastWord);
    }

    // Step 4: Validate that the first token is a recognized command type
    if (!isValidCommand(splittedcommand)) {
        return {};  // Return empty vector for unrecognized commands
    }

    return splittedcommand;
}
