#include "ParseCommand.h"

#include <cctype>
#include <stdexcept>

using namespace std;

/**
 * Checks whether the given command string is valid.
 * Only spaces are allowed as separators.
 * Tabs are forbidden according to the assignment.
 */
bool ParseCommand::isValidInput(
    const string& command) const {

    // Reject empty command
    if (command.empty()) {
        return false;
    }

    // Reject tabs
    for (char c : command) {

        if (c == '\t') {
            return false;
        }
    }

    return true;
}

/**
 * Checks whether a string contains digits only.
 */
bool ParseCommand::isValidNumber(
    const string& str) const {

    try {

        // Empty string is invalid
        if (str.empty()) {
            return false;
        }

        size_t pos = 0;

        stoul(str, &pos);

        // Entire string must be numeric
        return pos == str.size();

    } catch (const invalid_argument& e) {

        return false;

    } catch (const out_of_range& e) {

        return false;
    }
}

/**
 * Validates the full command structure and arguments.
 */
bool ParseCommand::isValidCommand(
    const vector<string>& tokens) const {

    // Empty command is invalid
    if (tokens.empty()) {
        return false;
    }

    string commandType = tokens[0];

    // ---------------- HELP ----------------
    if (commandType == "help") {

        // help must not contain extra arguments
        return tokens.size() == 1;
    }

    // ---------------- ADD ----------------
    if (commandType == "add") {

        // add userid product1 ...
        if (tokens.size() < 3) {
            return false;
        }

        // Validate user ID
        if (!isValidNumber(tokens[1])) {
            return false;
        }

        // Validate all product IDs
        for (size_t i = 2; i < tokens.size(); ++i) {

            if (!isValidNumber(tokens[i])) {
                return false;
            }
        }

        return true;
    }

    // ------------- RECOMMEND -------------
    if (commandType == "recommend") {

        // recommend userid productid
        if (tokens.size() != 3) {
            return false;
        }

        return isValidNumber(tokens[1]) &&
               isValidNumber(tokens[2]);
    }

    // Unknown command
    return false;
}

/**
 * Splits a command string into tokens separated by spaces.
 * Multiple spaces are ignored.
 */
vector<string> ParseCommand::splitCommand(const string& commandToSplit) const {

    vector<string> splittedCommand;

    // Validate input
    if (!isValidInput(commandToSplit)) {
        return {};
    }

    size_t startCommand = 0;

    size_t endCommand = commandToSplit.find(' ');

    // Extract tokens
    while (endCommand != string::npos) {

        string splitted = commandToSplit.substr(startCommand, endCommand - startCommand);

        // Ignore empty tokens
        if (!splitted.empty()) {

            splittedCommand.push_back(splitted);
        }

        startCommand = endCommand + 1;

        endCommand = commandToSplit.find(' ',startCommand);
    }

    // Last token
    string lastWord = commandToSplit.substr(startCommand);

    if (!lastWord.empty()) {

        splittedCommand.push_back(lastWord);
    }

    // Validate command structure
    if (!isValidCommand(splittedCommand)) {
        return {};
    }

    return splittedCommand;
}