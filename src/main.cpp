#include <iostream>
#include <map>
#include <memory>

#include "App.h"
#include "AddCommand.h"
#include "HelpCommand.h"
#include "DataManager.h"
#include "RecommendCommand.h"
#include "ConsoleOutput.h"

using namespace std;

void registerCommands(
    map<string, unique_ptr<ICommand>>& commands,
    DataManager& dataManager,
    IOutput& output) {

    commands["add"] =
        make_unique<AddCommand>(dataManager);

    commands["recommend"] =
        make_unique<RecommendCommand>(dataManager);

    commands["help"] =
        make_unique<HelpCommand>(output);
}

int main() {

    map<string, unique_ptr<ICommand>> commands;

    DataManager dataManager("data/DataBase.txt");

    ConsoleOutput consoleOut;

    registerCommands(commands, dataManager, consoleOut);

    App app(cin, consoleOut, commands, dataManager);

    app.run();

    return 0;
}