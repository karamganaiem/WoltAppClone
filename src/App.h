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

using namespace std;

class App {

public:

    // Constructor
    App(istream& input,
        ostream& output,
        map<string, unique_ptr<ICommand>>& commands,
        DataManager& dataManager);

    // Run CLI loop
    void run();

private:

    DataManager& dataManager;

    istream& in;

    ostream& out;

    map<string, unique_ptr<ICommand>>& commands;

    ParseCommand parser;
};

#endif