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
App::App(IConnectionReader& reader,
         IOutput& output,
         map<string, unique_ptr<ICommand>>& commands,
         DataManager& dataManager)
    : reader(reader),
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
    std::string command;
    try {
        while (true) {
            command = reader.readLine();

            if (command == "exit") {
                out.write("Goodbye!");
                break;
            }

            std::vector<std::string> result = parser.splitCommand(command);
            if (result.empty()) continue;

            auto it = commands.find(result[0]);
            if (it != commands.end()) {
                try {
                    // 1. Run logic & get the response string
                    std::string response = it->second->execute(result);
                    
                    // 2. Send that response to the client
                    out.write(response);
                } catch (const std::exception& e) {
                    out.write("Error: " + std::string(e.what()));
                }
            } else {
                out.write("Unknown command: " + result[0]);
            }
        }
    } catch (const std::exception& e) {
        // This handles the "Student B" requirement for graceful disconnect
        std::cout << "Connection ended: " << e.what() << std::endl;
    }
}