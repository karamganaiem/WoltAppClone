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


};

#endif // PARSECOMMAND_H