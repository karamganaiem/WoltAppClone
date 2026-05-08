#ifndef IOUTPUT_H
#define IOUTPUT_H

#include <string>

/**
 * Interface for output abstraction.
 *
 * Allows the system to write output
 * without depending on std::cout directly.
 */
class IOutput {

public:

    /**
     * Virtual destructor for safe polymorphic deletion.
     */
    virtual ~IOutput() = default;

    /**
     * Writes a string to the output destination.
     *
     * text - message to be written
     */
    virtual void write(const std::string& text) = 0;
};

#endif