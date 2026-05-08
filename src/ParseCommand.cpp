#include "ParseCommand.h"

#include <cctype>
#include <stdexcept>

using namespace std;

/**
 * Validates raw input before splitting it into tokens.
 *
 * Ensures:
 * - Input is not empty
 * - Input does not contain forbidden characters (tabs)
 */
bool ParseCommand::isValidInput(const string& command) const {

    if (command.empty()) {
        return false;
    }

    for (char c : command) {

        if (c == '\t') {
            return false;
        }
    }

    return true;
}

/**
 * Checks whether a string represents a valid unsigned integer.
 *
 * Used for validating:
 * - user IDs
 * - product IDs
 *
 * Returns true only if the entire string is numeric.
 */
bool ParseCommand::isValidNumber(const string& str) const {

    try {

        if (str.empty()) {
            return false;
        }

        size_t pos = 0;

        stoul(str, &pos);

        return pos == str.size();

    } catch (const invalid_argument&) {

        return false;

    } catch (const out_of_range&) {

        return false;
    }
}

/**
 * Validates parsed tokens according to supported command rules.
 *
 * Supported commands:
 * - help
 * - add [userid] [productid...]
 * - recommend [userid] [productid]
 *
 * Returns false if command structure is invalid.
 */
bool ParseCommand::isValidCommand(const vector<string>& tokens) const {

    if (tokens.empty()) {
        return false;
    }

    string commandType = tokens[0];

    // ---------------- HELP ----------------
    if (commandType == "help") {

        // help must not have additional arguments
        return tokens.size() == 1;
    }

    // ---------------- ADD ----------------
    if (commandType == "add") {

        // must contain at least: add + userId + 1 product
        if (tokens.size() < 3) {
            return false;
        }

        // validate user ID
        if (!isValidNumber(tokens[1])) {
            return false;
        }

        // validate all product IDs
        for (size_t i = 2; i < tokens.size(); ++i) {

            if (!isValidNumber(tokens[i])) {
                return false;
            }
        }

        return true;
    }

    // ------------- RECOMMEND -------------
    if (commandType == "recommend") {

        // must be exactly: recommend + userId + productId
        if (tokens.size() != 3) {
            return false;
        }

        return isValidNumber(tokens[1]) &&
               isValidNumber(tokens[2]);
    }

    // unknown command type
    return false;
}

/**
 * Splits a raw command string into tokens and validates it.
 *
 * Steps:
 * 1. Validate raw input
 * 2. Split by spaces
 * 3. Remove empty tokens
 * 4. Validate command structure
 *
 * Returns:
 * - vector of tokens if valid
 * - empty vector if invalid
 */
vector<string> ParseCommand::splitCommand(const string& commandToSplit) const {

    vector<string> splittedCommand;

    // Step 1: validate input
    if (!isValidInput(commandToSplit)) {
        return {};
    }

    size_t startCommand = 0;
    size_t endCommand = commandToSplit.find(' ');

    // Step 2: split by spaces
    while (endCommand != string::npos) {

        string splitted =
            commandToSplit.substr(startCommand, endCommand - startCommand);

        // Step 3: ignore empty tokens (multiple spaces)
        if (!splitted.empty()) {
            splittedCommand.push_back(splitted);
        }

        startCommand = endCommand + 1;
        endCommand = commandToSplit.find(' ', startCommand);
    }

    // last token
    string lastWord = commandToSplit.substr(startCommand);

    if (!lastWord.empty()) {
        splittedCommand.push_back(lastWord);
    }

    // Step 4: validate full command structure
    if (!isValidCommand(splittedCommand)) {
        return {};
    }

    return splittedCommand;
}