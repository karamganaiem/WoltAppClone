#include "ConsoleOutput.h"
#include <iostream>

void ConsoleOutput::write(const std::string& text) {
    std::cout << text;
}