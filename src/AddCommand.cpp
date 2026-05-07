#include "AddCommand.h"

using namespace std;

void AddCommand::execute(const vector<string>& result) {

    string userID = result[1];

    vector<string> productsId;

    for (size_t i = 2; i < result.size(); ++i) {
        productsId.push_back(result[i]);
    }

    dataManager.saveUserProducts(userID, productsId);
}