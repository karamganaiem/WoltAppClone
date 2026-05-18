/**
 * @class FileStorage
 * @brief Concrete file-based implementation of ILineStorage.
 */
#ifndef FILESTORAGE_H
#define FILESTORAGE_H

#include <string>
#include <vector>
#include "ILineStorage.h"

/**
 * @class FileStorage
 * @brief Handles raw read and write operations to a persistent text file.
 */
class FileStorage : public ILineStorage{
private:
    std::string filePath; // Path to the underlying data file

public:
    /**
     * @brief Initializes the storage with the target file path.
     * 
     * @param path The path to the underlying data file.
     */
    explicit FileStorage(const std::string& path);
    
    /**
     * @brief Appends a user and their new products as a single line in the file.
     * 
     * @param userId The unique string ID of the user.
     * @param productIds A list of string IDs representing the products to append.
     */
    void appendLine(const std::string& userId, const std::vector<std::string>& productIds) override;
    
    /**
     * @brief Reads and returns all lines from the file to be parsed into memory.
     * 
     * @return std::vector<std::string> A list containing all lines read from the file.
     */
    std::vector<std::string> readAllLines() const override;

    void clear() override;
};

#endif