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

void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager) {

    commands["POST"] = make_unique<PostCommand>(dataManager);
    commands["GET"] = make_unique<GetCommand>(dataManager);
    commands["PATCH"] = make_unique<PatchCommand>(dataManager);
    commands["DELETE"] = make_unique<DeleteCommand>(dataManager);
    commands["help"] = make_unique<HelpCommand>();
}

int main(int argc, char* argv[]) {

    if (argc != 2) {
        cerr << "Usage: ./WoltApp <port>" << endl;
        return 1;
    }

    int port;

    try {
        port = stoi(argv[1]);
    } catch (...) {
        cerr << "Invalid port" << endl;
        return 1;
    }

    map<string, unique_ptr<ICommand>> commands;

    DataManager dataManager("data/DataBase.txt");

    registerCommands(commands, dataManager);

    TcpServer server(port);
    server.start();

    cout << "Server started on port " << port << endl;

    while (true) {

        server.acceptClient();

        int clientSocket = server.getClientSocket();

        App app(clientSocket, commands, dataManager);

        app.run();
    }

    return 0;
}