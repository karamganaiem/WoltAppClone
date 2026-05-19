#include <iostream>
#include <map>
#include <memory>
#include <string>

#include "server/TcpServer.h"
#include "App.h"

#include "commands/PostCommand.h"
#include "commands/GetCommand.h"
#include "commands/PatchCommand.h"
#include "commands/DeleteCommand.h"
#include "commands/HelpCommand.h"

#include "dataManager/DataManager.h"

using namespace std;

/**
 * Registers all available commands into the command map.
 *
 * Each command is mapped to its corresponding string key
 * so it can be dynamically executed by the application.
 *
 * @param commands Map that stores command name → ICommand instance.
 * @param dataManager Shared DataManager instance used by commands.
 */
void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager) {

    // Register POST command (create new user data)
    commands["POST"] = make_unique<PostCommand>(dataManager);

    // Register GET command (retrieve recommendations)
    commands["GET"] = make_unique<GetCommand>(dataManager);

    // Register PATCH command (update existing user data)
    commands["PATCH"] = make_unique<PatchCommand>(dataManager);

    // Register DELETE command (remove user data)
    commands["DELETE"] = make_unique<DeleteCommand>(dataManager);

    // Register HELP command (show usage instructions)
    commands["help"] = make_unique<HelpCommand>();
}

/**
 * Entry point of the server application.
 *
 * Responsibilities:
 * - Validates command-line arguments (port number)
 * - Initializes DataManager and command registry
 * - Starts TCP server
 * - Accepts client connections in a loop
 * - Delegates request handling to App class
 */
int main(int argc, char* argv[]) {

    // Ensure port is provided
    if (argc != 2) {
        cerr << "Usage: ./WoltApp <port>" << endl;
        return 1;
    }

    int port;

    try {
        // Convert port argument to integer
        port = stoi(argv[1]);
    } catch (...) {
        cerr << "Invalid port" << endl;
        return 1;
    }

    // Command registry (maps command string to handler)
    map<string, unique_ptr<ICommand>> commands;

    // Initialize data manager with persistent storage file
    DataManager dataManager("data/DataBase.txt");

    // Register all supported commands
    registerCommands(commands, dataManager);

    // Start TCP server on specified port
    TcpServer server(port);
    server.start();

    cout << "Server started on port " << port << endl;

    // Main server loop
    while (true) {

        // Accept incoming client connection
        server.acceptClient();

        int clientSocket = server.getClientSocket();

        // Create application handler for this client
        App app(clientSocket, commands, dataManager);

        // Process client request
        app.run();
    }

    return 0;
}