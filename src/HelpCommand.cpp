#include "HelpCommand.h"

HelpCommand::HelpCommand(IOutput& output)
    : out(output) {}

void HelpCommand::execute(const std::vector<std::string>& args) {
    out.write("add [userid] [productid1] [productid2] ...\n");
    out.write("recommend [userid] [productid]\n");
    out.write("help\n");
}