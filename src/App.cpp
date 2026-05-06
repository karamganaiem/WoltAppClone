#include <iostream>
#include <fstream>
#include "App.h"

using namespace std;

App::App(istream& input, ostream& output, 
         map<string, ICommand*>& commands, 
         DataManager& dataManager, 
         RecommendationEngine& recommender)
    : in(input), out(output), commands(commands), 
      dataManager(dataManager), recommender(RecommendationEngine) {}

// run methode wich is loop to read and process commands from the input stream

void App::run() {
    // command is the string that we want to save the command 
    string command;
    //read commands from the input stream
    while (getline(in, command)) {
        // Split the command into its components
        vector<string> result = splitCommand(command);

        // Check if the command exists and not empty string 
        if (commands.find(result[0]) != commands.end()) {
            try {
                 // Execute the command if it exists
                commands[result[0]]->execute(result);
            } catch (const std::exception& e) {
                // do nothing
            }
        }
        // If the command does not exist then ignore 
    }
}