#ifndef IOUTPUT_H
#define IOUTPUT_H

class IOutput {
public:
    virtual ~IOutput() = default;
    virtual void write(const std::string& text) = 0;
};

#endif