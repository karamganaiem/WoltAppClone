#ifndef PARSECOMMAND_H
#define PARSECOMMAND_H

#include <string>
#include <vector>

class ParseCommand {
public:
    // Main function: splits and validates the command
    std::vector<std::string> splitCommand(const std::string &commandToSplit) const;

private:
    // Helper: validate input (no tabs, not empty)
    bool isValidInput(const std::string &command) const;

    // Helper: validate command type
    bool isValidCommand(const std::vector<std::string> &tokens) const;


    bool isValidNumber(const std::string& str) const;

};

#endif // PARSECOMMAND_H