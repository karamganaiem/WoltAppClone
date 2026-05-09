#ifndef CONSOLE_OUTPUT_H
#define CONSOLE_OUTPUT_H

#include <string>
#include "standardOutput/IOutput.h"

/**
 * Concrete implementation of IOutput
 * that writes output to the console (std::cout).
 */
class ConsoleOutput : public IOutput {

public:

    /**
     * Writes the given text to the standard output (console).
     *
     * text - string to print
     */
    void write(const std::string& text) override;
};

#endif