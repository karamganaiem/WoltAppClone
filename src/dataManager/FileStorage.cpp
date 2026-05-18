#include "FileStorage.h"
#include <fstream>

using namespace std;

// Initialize the storage with the target file path
FileStorage::FileStorage(const string& path) : filePath(path) {}

// Appends a user and their associated products to the end of the file
void FileStorage::appendLine(const string& userId, const vector<string>& productIds) {
    ofstream outputFile(filePath, ios::app); // Open in append mode
    if (!outputFile.is_open()) return;       // Silently exit if file cannot be opened

    outputFile << userId;
    
    // Write each product ID separated by a space
    for (const string& productId : productIds) {
        outputFile << " " << productId;
    }
    
    outputFile << "\n";
    outputFile.close();
}

// Reads the entire file into a list of strings, one string per line
vector<string> FileStorage::readAllLines() const {
    vector<string> lines;
    ifstream inputFile(filePath);
    
    if (!inputFile.is_open()) return lines; // Return empty list if file cannot be opened

    string line;
    
    // Read the file line by line until the end is reached
    while (getline(inputFile, line)) {
        lines.push_back(line);
    }
    
    inputFile.close();
    return lines;
}

void FileStorage::clear() {

    ofstream file(filePath, ios::trunc);

    file.close();
}