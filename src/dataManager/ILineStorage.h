/**
 * @interface ILineStorage
 * @brief Abstract interface for low-level line-based storage operations.
 *
 * Allows DataManager to work with any storage implementation
 * without depending directly on FileStorage.
 */
#ifndef ILATESTORAGE_H
#define ILATESTORAGE_H

#include <string>
#include <vector>

class ILineStorage {
public:
    virtual ~ILineStorage() = default;

    virtual void appendLine(
        const std::string& userId,
        const std::vector<std::string>& productIds
    ) = 0;

    virtual std::vector<std::string> readAllLines() const = 0;
    virtual void clear() = 0;
};

#endif