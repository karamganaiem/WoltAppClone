#ifndef CONSOLE_OUTPUT_H
#define CONSOLE_OUTPUT_H

#include <string>
#include "IOutput.h"

class ConsoleOutput : public IOutput {
public:
    void write(const std::string& text) override;
};

#endif
