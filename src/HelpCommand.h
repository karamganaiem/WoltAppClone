#ifndef HELPCOMMAND_H
#define HELPCOMMAND_H

#include <vector>
#include <string>
#include "IOutput.h"
#include "ICommand.h"

class HelpCommand : public ICommand {
private:
    IOutput& out;

public:
    explicit HelpCommand(IOutput& output);
    void execute(const std::vector<std::string>& args) override;
};

#endif