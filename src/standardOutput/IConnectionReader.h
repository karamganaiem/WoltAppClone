#ifndef I_CONNECTION_READER_H
#define I_CONNECTION_READER_H

#include <string>

/**
 * Interface for reading incoming connection data.
 * Replaces std::istream to allow reading from TCP sockets.
 */
class IConnectionReader {
public:
    virtual ~IConnectionReader() = default;

    /**
     * Reads incoming data until a newline ('\n') is detected.
     */
    virtual std::string readLine() = 0;
};

#endif // I_CONNECTION_READER_H