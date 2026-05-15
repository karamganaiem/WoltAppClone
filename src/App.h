#ifndef APP_H
#define APP_H

#include <string>
#include <vector>
#include <map>
#include <iostream>
#include <memory>

#include "dataManager/DataManager.h"
#include "commands/ICommand.h"
#include "ParseCommand.h"
#include "standardOutput/IOutput.h"
#include "standardOutput/IConnectionReader.h" 

using namespace std;

/**
 * Main application class.
 *
 * Responsible for:
 * - Reading user input
 * - Parsing commands
 * - Executing the correct command
 */
class App {

public:

    /**
     * Constructor
     *
     * reader      - connection reader abstraction
     * out         - output abstraction
     * commands    - registered commands map
     * dataManager - shared data manager
     */
    App(IConnectionReader& reader,
        IOutput& out,
        map<string, unique_ptr<ICommand>>& commands,
        DataManager& dataManager);

    /**
     * Starts the main command loop.
     *
     * Continuously reads commands from input
     * and executes matching commands.
     */
    void run();

private:

    // Handles application data operations
    DataManager& dataManager;

    IConnectionReader& reader;

    // Output abstraction used for printing
    IOutput& out;

    // Maps command names to command objects
    map<string, unique_ptr<ICommand>>& commands;

    // Responsible for parsing and validating commands
    ParseCommand parser;
};

#endif