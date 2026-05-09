#ifndef PARSECOMMAND_H
#define PARSECOMMAND_H

#include <string>
#include <vector>

/**
 * Responsible for parsing and validating raw user input.
 *
 * Converts a command string into tokens and ensures it
 * matches expected command formats.
 */
class ParseCommand {

public:

    /**
     * Splits a raw command string into tokens and validates it.
     *
     * Returns:
     * - vector of tokens if valid
     * - empty vector if invalid
     */
    std::vector<std::string>
    splitCommand(const std::string &commandToSplit) const;

private:

    /**
     * Validates basic input rules.
     * (e.g., not empty, no forbidden characters like tabs)
     */
    bool isValidInput(const std::string &command) const;

    /**
     * Validates command structure based on tokens.
     * Ensures correct format per command type.
     */
    bool isValidCommand(const std::vector<std::string> &tokens) const;

    /**
     * Checks if a string represents a valid number.
     */
    bool isValidNumber(const std::string& str) const;
};

#endif // PARSECOMMAND_H