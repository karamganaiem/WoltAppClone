#include <iostream>
#include <map>
#include <memory>
#include "App.h"
#include "AddCommand.h"
#include "HelpCommand.h"
#include "DataManager.h"
#include "RecommendCommand.h"

using namespace std;

/**
 * Register all supported commands.
 */
void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager) {

    // add command
    commands["add"] =
        make_unique<AddCommand>(dataManager);

    commands["recommend"] =
        make_unique<RecommendCommand>(dataManager);

}

int main() {

    // Create command map
    map<string, unique_ptr<ICommand>> commands;

    // Data manager
    DataManager dataManager("data/DataBase.txt");
    // Register all commands
    registerCommands(commands, dataManager);

    // Start application
    App app(cin,cout,
        commands,
        dataManager);

    app.run();

    return 0;
}