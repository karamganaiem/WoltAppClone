#include "FileStorage.h"
#include <fstream>

using namespace std;

FileStorage::FileStorage(const string& path) : filePath(path) {}

void FileStorage::appendLine(const string& userId, const vector<string>& productIds) {
    ofstream outputFile(filePath, ios::app);
    if (!outputFile.is_open()) return;

    outputFile << userId;
    for (const string& productId : productIds) {
        outputFile << " " << productId;
    }
    outputFile << "\n";
    outputFile.close();
}

vector<string> FileStorage::readAllLines() const {
    vector<string> lines;
    ifstream inputFile(filePath);
    if (!inputFile.is_open()) return lines;

    string line;
    while (getline(inputFile, line)) {
        lines.push_back(line);
    }
    inputFile.close();
    return lines;
}