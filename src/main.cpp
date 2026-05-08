#include <iostream>
#include <map>
#include <memory>

#include "App.h"
#include "commands/AddCommand.h"
#include "commands/HelpCommand.h"
#include "dataManager/DataManager.h"
#include "commands/RecommendCommand.h"
#include "standardOutput/ConsoleOutput.h"

using namespace std;

/**
 * Registers all available commands in the system.
 *
 * This function acts as a simple dependency wiring layer
 * between the application and concrete command implementations.
 */
void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager,
    IOutput& output) {

    // Register "add" command
    commands["add"] =
        make_unique<AddCommand>(dataManager);

    // Register "recommend" command
    commands["recommend"] =
        make_unique<RecommendCommand>(dataManager);

    // Register "help" command (uses output abstraction)
    commands["help"] =
        make_unique<HelpCommand>(output);
}

/**
 * Entry point of the application.
 *
 * Responsible for:
 * - Creating shared dependencies
 * - Registering commands
 * - Starting the application loop
 */
int main() {

    // Map of command name → command implementation
    map<string, unique_ptr<ICommand>> commands;

    // Data layer responsible for persistence and access
    DataManager dataManager("data/DataBase.txt");

    // Concrete output implementation (console)
    ConsoleOutput consoleOut;

    // Register all commands with their dependencies
    registerCommands(commands, dataManager, consoleOut);

    // Create application instance with dependencies injected
    App app(cin, consoleOut, commands, dataManager);

    // Run main loop
    app.run();

    return 0;
}