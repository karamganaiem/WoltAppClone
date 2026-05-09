#include <iostream>
#include <fstream>

#include "App.h"

using namespace std;

/**
 * Constructor
 *
 * Initializes the application with:
 * - input stream
 * - output object
 * - command registry
 * - shared data manager
 */
App::App(istream& input,
         IOutput& output,
         map<string, unique_ptr<ICommand>>& commands,
         DataManager& dataManager)
    : in(input),
      out(output),
      commands(commands),
      dataManager(dataManager) {}

/**
 * Main application loop.
 *
 * Continuously:
 * 1. Reads a command from input
 * 2. Parses and validates the command
 * 3. Finds the matching command object
 * 4. Executes the command
 */
void App::run() {

    string command;

    // Read commands until EOF
    while (getline(in, command)) {

        // Split the command into tokens
        vector<string> result =
            parser.splitCommand(command);

        // Ignore invalid or empty input
        if (result.empty()) {
            continue;
        }

        // Search for the command in the registry
        auto it = commands.find(result[0]);

        // Execute the command if it exists
        if (it != commands.end()) {

            try {

                it->second->execute(result);

            } catch (const exception& e) {

                // Ignore runtime errors from commands
            }
        }
    }
}