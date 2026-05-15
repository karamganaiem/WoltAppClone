#include <iostream>
#include <map>
#include <memory>
#include <string>
#include <stdexcept>

#include "App.h"
#include "commands/AddCommand.h"
#include "commands/HelpCommand.h"
#include "dataManager/DataManager.h"
#include "commands/RecommendCommand.h"
#include "server/TcpServer.h"
#include "server/SocketConnectionReader.h" 
#include "server/SocketOutput.h"           

using namespace std;

/**
 * Registers commands for the system.
 */
void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager) {

    commands["add"] = make_unique<AddCommand>(dataManager);
    commands["recommend"] = make_unique<RecommendCommand>(dataManager);
    commands["help"] = make_unique<HelpCommand>();
}

int main(int argc, char* argv[]) {
    // Validate Command Line Arguments
    if (argc != 2) {
        cerr << "Usage: " << argv[0] << " <port>" << endl;
        return 1;
    }

    int port = 0;
    try {
        // Parse and validate port number
        port = stoi(argv[1]);
    } catch (...) {
        cerr << "Invalid port number." << endl;
        return 1;
    }

    try {
        // Initialize TCP Server
        TcpServer server(port);
        
        // Create, Bind, Listen
        server.start();        
        cout << "Server is listening on port " << port << "..." << endl;
        
        // Wait for single client
        server.acceptClient();
        cout << "Client connected successfully!" << endl;

        // --- THE INTEGRATION ---
        
        // Create the Network Adapters using the connected socket
        SocketConnectionReader reader(server.getClientSocket());
        SocketOutput writer(server.getClientSocket());

        // Setup Data and Commands
        DataManager dataManager("data/DataBase.txt"); // Ensure this file exists!
        map<string, unique_ptr<ICommand>> commands;
        registerCommands(commands, dataManager);

        // Launch the App loop
        App app(reader, writer, commands, dataManager); 
        app.run();

        cout << "Server shutting down cleanly." << endl;

    } catch (const exception& e) {
        cerr << "Server Error: " << e.what() << endl;
        return 1;
    }

    return 0;
}