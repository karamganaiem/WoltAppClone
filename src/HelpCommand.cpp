#include "HelpCommand.h"

void HelpCommand::execute(const std::vector<std::string>& args) {
    // printing the available commands
    std::cout << "Usage of commands:" << std::endl;
    std::cout << "  add [userid] [movieid1] [movieid2] ..." << std::endl;
    std::cout << "  recommend [userid] [movieid]" << std::endl;
    std::cout << "  help" << std::endl;
}