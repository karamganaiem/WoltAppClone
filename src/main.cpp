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

using namespace std;

/**
 * Registers commands for the system.
 * (Note: IOutput must be a valid implementation)
 */
void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager,
    IOutput& output) {

    commands["add"] = make_unique<AddCommand>(dataManager);
    commands["recommend"] = make_unique<RecommendCommand>(dataManager);
    commands["help"] = make_unique<HelpCommand>(output);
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
        // Wait for single client [cite: 5]
        server.acceptClient();

        cout << "Server established connection on port " << port << endl;

        /* * --- FUTURE PUSHES (US 1.3 & 1.4) ---
         * The following is commented out because SocketOutput 
         * and the new App constructor are not yet implemented.
         *
         * map<string, unique_ptr<ICommand>> commands;
         * DataManager dataManager("data/DataBase.txt");
         * * // SocketOutput socketOut(server.getClientSocket()); 
         * // registerCommands(commands, dataManager, socketOut);
         * // App app(server, socketOut, commands, dataManager); 
         * // app.run();
         */

    } catch (const exception& e) {
        cerr << "Server Error: " << e.what() << endl;
        return 1;
    }

    return 0;
}