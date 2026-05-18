#include "ParseCommand.h"

using namespace std;

vector<string> ParseCommand::splitCommand(
    const string& commandToSplit) const {

    vector<string> splittedCommand;

    // Reject empty input
    if (commandToSplit.empty()) {
        return {};
    }

    // Reject tabs
    if (commandToSplit.find('\t') != string::npos) {
        return {};
    }

    size_t startCommand = 0;
    size_t endCommand = commandToSplit.find(' ');

    // Split by spaces
    while (endCommand != string::npos) {

        string splitted =
            commandToSplit.substr(startCommand,
                                  endCommand - startCommand);

        // Ignore empty tokens
        if (!splitted.empty()) {
            splittedCommand.push_back(splitted);
        }

        startCommand = endCommand + 1;
        endCommand = commandToSplit.find(' ', startCommand);
    }

    // Last token
    string lastWord = commandToSplit.substr(startCommand);

    if (!lastWord.empty()) {
        splittedCommand.push_back(lastWord);
    }

    return splittedCommand;
}