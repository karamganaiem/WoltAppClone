#ifndef ICOMMAND_H
#define ICOMMAND_H

#include <vector>
#include <string>

class ICommand {
public:
    virtual ~ICommand() = default;

    /**
     * Executes the command logic.
     * @param args The tokenized command arguments.
     * @return A message string to be sent back to the user/client.
     */
    virtual std::string execute(const std::vector<std::string>& args) = 0;
};

#endif