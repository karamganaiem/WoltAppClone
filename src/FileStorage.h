#ifndef FILESTORAGE_H
#define FILESTORAGE_H

#include <string>
#include <vector>

class FileStorage {
private:
    std::string filePath;

public:
    explicit FileStorage(const std::string& path);
    void appendLine(const std::string& userId, const std::vector<std::string>& productIds);
    std::vector<std::string> readAllLines() const;
};

#endif