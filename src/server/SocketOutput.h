#ifndef SOCKET_OUTPUT_H
#define SOCKET_OUTPUT_H

#include "standardOutput/IOutput.h"
#include <string>

class SocketOutput : public IOutput {
private:
    int clientSocket;

public:
    explicit SocketOutput(int socket);

    void write(const std::string& text) override;
}; 

#endif