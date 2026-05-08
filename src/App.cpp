#include <iostream>
#include <fstream>
#include "App.h"

using namespace std;

App::App(istream& input,
         IOutput& output,
         map<string, unique_ptr<ICommand>>& commands,
         DataManager& dataManager)
    : in(input),
      out(output),
      commands(commands),
      dataManager(dataManager) {}

// Main loop that reads and processes commands
void App::run() {

    string command;

    while (getline(in, command)) {

        // Split the command into words
        vector<string> result = parser.splitCommand(command);
        // Ignore empty input
        if (result.empty()) {
            continue;
        }

        // Check whether command exists
        auto it = commands.find(result[0]);

        if (it != commands.end()) {
            try {
                it->second->execute(result);
            } catch (const exception& e) {
                // Ignore invalid commands
            }
        }
    }
}