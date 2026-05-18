#ifndef APP_H
#define APP_H

#include <string>
#include <vector>
#include <map>
#include <memory>

#include "dataManager/DataManager.h"
#include "commands/ICommand.h"
#include "commands/ParseCommand.h"

using namespace std;

/**
 * Main TCP application session class.
 *
 * Responsible for:
 * - Receiving commands from connected TCP client
 * - Parsing incoming requests
 * - Executing matching commands
 * - Sending responses back through socket
 * - Maintaining persistent client connection
 */
class App {

public:

    /**
     * Constructor
     *
     * clientSocket - connected TCP client socket
     * commands     - registered command implementations
     * dataManager  - shared persistence layer
     */
    App(int clientSocket,
        map<string, unique_ptr<ICommand>>& commands,
        DataManager& dataManager);

    /**
     * Starts the main TCP communication loop.
     *
     * Continuously:
     * - receives client requests
     * - parses commands
     * - executes matching commands
     * - sends responses back to client
     */
    void run();

private:

    // Connected client socket descriptor used for TCP communication.
    int clientSocket;

    // Handles application data operations and persistence.
    DataManager& dataManager;

    // Maps command names to concrete command implementations.
    map<string, unique_ptr<ICommand>>& commands;

    // Responsible for parsing incoming command strings.
    ParseCommand parser;
};

#endif