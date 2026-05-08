#ifndef APP_H
#define APP_H

#include <string>
#include <vector>
#include <map>
#include <iostream>
#include <memory>

#include "DataManager.h"
#include "ICommand.h"
#include "ParseCommand.h"
#include "IOutput.h"

using namespace std;

class App {

public:

    // Constructor
    App(istream& input,
        IOutput& out,
        map<string, unique_ptr<ICommand>>& commands,
        DataManager& dataManager);

    // Run CLI loop
    void run();

private:

    DataManager& dataManager;

    istream& in;

    IOutput& out;

    map<string, unique_ptr<ICommand>>& commands;

    ParseCommand parser;
};

#endif