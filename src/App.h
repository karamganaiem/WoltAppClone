#ifndef CLI_H
#define CLI_H

#include <string>
#include <vector>
#include <map>
#include <iostream>
#include <gtest/gtest.h>
#include "DataManager.h"   
#include "RecommendationEngine.h"   
#include "ICommand.h"
#include "ParseCommand.h"


using namespace std;

class App {
public:
    // Constructor: Initializes CLI with input/output streams and dependencies
    CLI(istream& input, ostream& output, 
        map<string, ICommand*>& commands, 
        DataManager& dataManager, 
        RecommendationEngine& recommender);
    // Process all commands from input stream
    void run();  

private:
    DataManager& dataManager;  // Reference to data management module
    RecommendationEngine& recommender;  // Reference to recommendation engine
    istream& in; // Input stream for reading commands
    ostream& out; // Output stream for writing responses
    map<string, ICommand*> commands;  //map that contain the commands
};

#endif