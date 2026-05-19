#include "ParseCommand.h"

using namespace std;

/**
 * Splits a command string into separate arguments.
 *
 * The function separates the input string by spaces
 * and returns the extracted tokens in a vector.
 *
 * Invalid input cases:
 * - Empty string
 * - Input containing tab characters
 *
 * Example:
 * Input:  "POST 1 101 102"
 * Output: ["POST", "1", "101", "102"]
 *
 * @param commandToSplit Command line entered by the user.
 * @return Vector containing separated command arguments.
 */
vector<string> ParseCommand::splitCommand(
    const string& commandToSplit) const {

    // Vector that stores the parsed command arguments
    vector<string> splittedCommand;

    // Reject empty or whitespace-only input
    if (commandToSplit.find_first_not_of(" \n\r\t") == string::npos) {
        return {};
    }

    // Reject any tab explicitly
    if (commandToSplit.find('\t') != string::npos) {
        return {};
    }

    // Start position of the current token
    size_t startCommand = 0;

    // Position of the next space character
    size_t endCommand = commandToSplit.find(' ');

    // Split the command by spaces
    while (endCommand != string::npos) {

        // Extract current token
        string splitted =
            commandToSplit.substr(startCommand, endCommand - startCommand);

        // Ignore empty tokens caused by multiple spaces
        if (!splitted.empty()) {
            splittedCommand.push_back(splitted);
        }

        // Move to the next token
        startCommand = endCommand + 1;
        endCommand = commandToSplit.find(' ', startCommand);
    }

    // Extract the last token after the final space
    string lastWord = commandToSplit.substr(startCommand);

    // Add the last token if it is not empty
    if (!lastWord.empty()) {
        splittedCommand.push_back(lastWord);
    }

    // Normalize command name (first token only) to uppercase
    if (!splittedCommand.empty()) {
        string &cmd = splittedCommand[0];

        transform(cmd.begin(), cmd.end(), cmd.begin(), [](unsigned char c) { return std::toupper(c); });
    }

    // Return parsed command arguments
    return splittedCommand;
}