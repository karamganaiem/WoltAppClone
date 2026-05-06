#ifndef HELPCOMMAND_H
#define HELPCOMMAND_H

#include "ICommand.h"
#include <iostream>

class HelpCommand : public ICommand {
public:
    void execute(const std::vector<std::string>& args) override;
};

#endif