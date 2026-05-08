#include "ConsoleOutput.h"
#include <iostream>

/**
 * Writes text to the standard console output.
 *
 * This is the concrete implementation of IOutput
 * for CLI applications using std::cout.
 */
void ConsoleOutput::write(const std::string& text) {

    std::cout << text;
}