#include <iostream>
#include <map>
#include "src/App.h"
#include "src/HelpCommand.h"
#include "src/RecommendCommand.h"
#include "src/AddCommand.h"
#include "src/DataManager.h"
#include "src/RecommendationEngine.h"

using namespace std;

// Function to register all available commands

void registerCommands(std::map<std::string, ICommand*>& commands, 
                      DataManager& dataManager, 
                      RecommendationEngine& recommender) {
// AddCommand handles adding products 
    commands["add"] = new AddCommand(dataManager);

    // RecommendCommand handles generating product recommendations
    commands["recommend"] = new RecommendCommand(recommender);

    // HelpCommand displays the commands
    commands["help"] = new HelpCommand();
}

int main() {
    // Create the command map
    map<std::string, ICommand*> commands;

    // Initialize the DataManager and Recommender
    DataManager dataManager;
    RecommendationEngine recommender;

    // Register all commands
    registerCommands(commands, dataManager, recommender);

    // Initialize the CLI 
    App App(cin, cout, commands, dataManager, recommender);
    App.run();

    // Clean up dynamically allocated command objects
    for (auto& command : commands) {
        delete command.second;
    }

    return 0;
}