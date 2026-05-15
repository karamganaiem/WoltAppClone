#ifndef HELPCOMMAND_H
#define HELPCOMMAND_H

#include <vector>
#include <string>
#include "ICommand.h"

/**
 * Command responsible for returning
 * the supported application commands.
 */
class HelpCommand : public ICommand {
public:
    /**
     * Constructor no longer needs IOutput!
     */
    HelpCommand() = default;

    /**
     * returns a string containing the menu.
     */
    std::string execute(const std::vector<std::string>& args) override;
};

#endif