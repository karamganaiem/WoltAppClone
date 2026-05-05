#ifndef PARSECOMMAND_H
#define PARSECOMMAND_H

#include <string>

class ParseCommand {


private:
    // Helper: validate input (no tabs, not empty)
    bool isValidInput(const std::string &command) const;

    // Helper: validate command type
    bool isValidCommand(const std::vector<std::string> &tokens) const;
};

#endif // PARSECOMMAND_H