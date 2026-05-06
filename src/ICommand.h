#ifndef ICOMMAND_H
#define ICOMMAND_H

#include <vector>
#include <string>

using namespace std;

class ICommand {
public:
    virtual void execute(const vector<string> &result) = 0;
};

#endif